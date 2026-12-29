"""
Mehfil Shared Backend REST API + Optional SPA Static Server
Pure Python 3.10 stdlib (ThreadingHTTPServer + sqlite3 WAL + ACID transactions).
Run: python3 server/app.py (default port 8787; serves API at /api/* and dist/ at /*)
"""
import csv
import datetime
import io
import json
import mimetypes
import os
import secrets
import sys
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from db import get_conn, init_schema, hash_password, verify_password, now_iso, log_audit, add_notification
from seed import seed_all
from engine import (
    compute_ranking_score,
    group_canonical_packages,
    check_compatibility,
    run_ai_planner,
    compute_group_contributions,
    calculate_booking_pricing,
    compute_refund_amount,
)

DIST_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "dist")
ENV = os.environ.get("MEHFIL_ENV", "development")
DEMO_MODE = ENV != "production"
HOLD_TTL_MINUTES = int(os.environ.get("MEHFIL_HOLD_TTL_MIN", "15"))

# Valid booking states
BOOKING_STATES = [
    "DRAFT", "ENQUIRY", "AVAILABILITY_CHECK", "QUOTATION_SENT", "CUSTOMER_APPROVED",
    "INVENTORY_HELD", "PAYMENT_PENDING", "PARTIALLY_PAID", "CONFIRMED", "IN_PROGRESS",
    "COMPLETED", "CANCELLED", "REFUND_PENDING", "REFUNDED", "DISPUTED"
]

def jload(val, default):
    if val is None or val == "":
        return default
    if isinstance(val, (dict, list)):
        return val
    try:
        return json.loads(val)
    except Exception:
        return default

def row_to_dict(row):
    return dict(row) if row is not None else None

def sanitize_package_for_public(p: dict, vendor: dict = None, organiser: dict = None) -> dict:
    """CRITICAL: Strips confidential supplier_purchase_cost from customer/public responses."""
    out = {
        "id": p["id"],
        "slug": p["slug"],
        "canonical_property_id": p["canonical_property_id"],
        "title": p["title"],
        "tagline": p["tagline"],
        "description": p["description"],
        "vertical": p["vertical"],
        "category": p["category"],
        "occasion": p["occasion"],
        "vendor_id": p["vendor_id"],
        "vendor_name": vendor["business_name"] if vendor else "Verified Mehfil Partner",
        "vendor_avatar": vendor["avatar"] if vendor else "",
        "vendor_verified": bool(vendor["verified_badge"]) if vendor else False,
        "vendor_rating": vendor["rating"] if vendor else p["rating"],
        "vendor_response_mins": vendor["response_time_mins"] if vendor else 35,
        "organiser_id": p["organiser_id"],
        "organiser_name": organiser["company_name"] if organiser else (vendor["business_name"] if vendor else "Mehfil Curated"),
        "is_organiser_package": bool(p["is_organiser_package"]),
        "selling_price": p["selling_price"],
        "per_person_price": p["per_person_price"],
        "duration_days": p["duration_days"],
        "duration_nights": p["duration_nights"],
        "duration_hours": p["duration_hours"],
        "guest_min": p["guest_min"],
        "guest_max": p["guest_max"],
        "destination_id": p["destination_id"],
        "city": p["city"],
        "location_label": p["location_label"],
        "cover_image": p["cover_image"],
        "gallery": jload(p["gallery_json"], []),
        "video_preview_url": p.get("video_preview_url", ""),
        "moods": jload(p["moods_json"], []),
        "concept_slug": p.get("concept_slug", ""),
        "inclusions": jload(p["inclusions_json"], []),
        "exclusions": jload(p["exclusions_json"], []),
        "itinerary": jload(p["itinerary_json"], []),
        "food_menu": jload(p["food_menu_json"], []),
        "room_config": jload(p["room_config_json"], {}),
        "upgrades": jload(p["upgrades_json"], []),
        "faqs": jload(p["faqs_json"], []),
        "cancellation_policy": p["cancellation_policy"],
        "cancellation_flexibility": p["cancellation_flexibility"],
        "security_deposit": p["security_deposit"],
        "instant_confirmation": bool(p["instant_confirmation"]),
        "customizable": bool(p["customizable"]),
        "has_pool": bool(p["has_pool"]),
        "has_dj": bool(p["has_dj"]),
        "has_photography": bool(p["has_photography"]),
        "has_transport": bool(p["has_transport"]),
        "food_prefs": jload(p["food_prefs_json"], []),
        "accessibility": jload(p["accessibility_json"], []),
        "house_rules": jload(p["house_rules_json"], []),
        "music_restriction": p["music_restriction"],
        "alcohol_policy": p["alcohol_policy"],
        "rating": p["rating"],
        "review_count": p["review_count"],
        "bookings_count": p["bookings_count"],
        "sponsored": bool(p["sponsored"]),
        "availability_status": p["availability_status"],
        "specs": jload(p["specs_json"], {}),
        "is_demo": bool(p["is_demo"]),
        "status": p["status"],
        "created_at": p["created_at"],
    }
    return out

def expire_stale_holds(conn):
    now = now_iso()
    stale = conn.execute(
        "SELECT id, resource_type, resource_id, event_date, slot_label, quantity FROM inventory_holds WHERE status='active' AND expires_at <= ?",
        (now,),
    ).fetchall()
    for h in stale:
        conn.execute("UPDATE inventory_holds SET status='expired' WHERE id=?", (h["id"],))
        conn.execute(
            "UPDATE availability_slots SET hold_count = MAX(0, hold_count - ?) WHERE resource_type=? AND resource_id=? AND event_date=? AND slot_label=?",
            (h["quantity"], h["resource_type"], h["resource_id"], h["event_date"], h["slot_label"]),
        )

def get_booking_detail(conn, booking_row):
    b = dict(booking_row)
    b["timeline"] = jload(b.get("timeline_json"), [])
    b["custom_snapshot"] = jload(b.get("custom_snapshot_json"), {})
    b.pop("timeline_json", None)
    b.pop("custom_snapshot_json", None)
    b["vendor_orders"] = [dict(r) for r in conn.execute("SELECT * FROM booking_vendor_orders WHERE booking_id=?", (b["id"],)).fetchall()]
    b["payments"] = [dict(r) for r in conn.execute("SELECT * FROM payments WHERE booking_id=? ORDER BY created_at DESC", (b["id"],)).fetchall()]
    b["refunds"] = [dict(r) for r in conn.execute("SELECT * FROM refunds WHERE booking_id=? ORDER BY created_at DESC", (b["id"],)).fetchall()]
    b["checklist"] = [dict(r) for r in conn.execute("SELECT * FROM coordinator_checklists WHERE booking_id=? ORDER BY item_key", (b["id"],)).fetchall()]
    b["incidents"] = [dict(r) for r in conn.execute("SELECT * FROM incidents WHERE booking_id=? ORDER BY created_at DESC", (b["id"],)).fetchall()]
    b["memories"] = [dict(r) for r in conn.execute("SELECT * FROM event_memories_media WHERE booking_id=? ORDER BY created_at", (b["id"],)).fetchall()]
    b["revisions"] = [dict(r) for r in conn.execute("SELECT * FROM memories_revisions WHERE booking_id=? ORDER BY created_at DESC", (b["id"],)).fetchall()]
    return b

class MehfilHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, format, *args):
        # Quiet clean logging
        pass

    def _send_json(self, code: int, data):
        body = json.dumps(data, default=str).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Idempotency-Key")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _send_csv(self, filename: str, headers: list, rows: list):
        buf = io.StringIO()
        writer = csv.writer(buf)
        writer.writerow(headers)
        for r in rows:
            writer.writerow(r)
        body = buf.getvalue().encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/csv; charset=utf-8")
        self.send_header("Content-Disposition", f'attachment; filename="{filename}"')
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self):
        length = int(self.headers.get("Content-Length") or 0)
        if length == 0:
            return {}
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def _get_auth(self, conn):
        auth = self.headers.get("Authorization") or ""
        token = auth.replace("Bearer ", "").strip() if auth.startswith("Bearer ") else None
        if not token:
            return None
        row = conn.execute(
            """SELECT u.id, u.name, u.email, u.phone, u.role, u.avatar, u.city, s.expires_at
               FROM sessions s JOIN users u ON s.user_id = u.id WHERE s.token=?""",
            (token,),
        ).fetchone()
        if not row:
            return None
        if row["expires_at"] <= now_iso():
            conn.execute("DELETE FROM sessions WHERE token=?", (token,))
            return None
        return dict(row)

    def _require_role(self, conn, allowed_roles):
        u = self._get_auth(conn)
        if not u:
            self._send_json(401, {"error": "Authentication required"})
            return None
        if allowed_roles and u["role"] not in allowed_roles:
            self._send_json(403, {"error": f"Role '{u['role']}' not permitted. Requires {allowed_roles}."})
            return None
        return u

    def _create_session(self, conn, user_row):
        token = secrets.token_hex(24)
        exp = (datetime.datetime.utcnow() + datetime.timedelta(days=7)).replace(microsecond=0).isoformat() + "Z"
        conn.execute(
            "INSERT INTO sessions (token, user_id, role, created_at, expires_at) VALUES (?,?,?,?,?)",
            (token, user_row["id"], user_row["role"], now_iso(), exp),
        )
        return token

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Idempotency-Key")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        qs = urllib.parse.parse_qs(parsed.query)
        def q(k, default=None): return qs[k][0] if k in qs and qs[k] else default

        if not path.startswith("/api/"):
            return self._serve_static(path)

        conn = get_conn()
        try:
            expire_stale_holds(conn)
            user = self._get_auth(conn)

            # Health & Meta
            if path == "/api/health":
                counts = {t: conn.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0] for t in [
                    "destinations", "properties", "vendors", "organisers", "coordinators",
                    "packages", "services", "reels", "groups", "bookings", "reviews"
                ]}
                return self._send_json(200, {"status": "ok", "brand": "Mehfil", "demo_mode": DEMO_MODE, "env": ENV, "counts": counts})

            if path == "/api/auth/me":
                if not user:
                    return self._send_json(200, {"user": None, "demo_mode": DEMO_MODE})
                return self._send_json(200, {"user": user, "demo_mode": DEMO_MODE})

            if path == "/api/categories":
                rows = conn.execute("SELECT * FROM categories ORDER BY sort_order").fetchall()
                return self._send_json(200, {"categories": [dict(r) for r in rows]})

            if path == "/api/feature-flags":
                rows = conn.execute("SELECT * FROM feature_flags").fetchall()
                return self._send_json(200, {"flags": [dict(r) for r in rows]})

            # Destinations
            if path == "/api/destinations":
                rows = conn.execute("SELECT * FROM destinations ORDER BY is_international ASC, name ASC").fetchall()
                out = []
                for r in rows:
                    d = dict(r)
                    d["popular_for"] = jload(d.pop("popular_for_json"), [])
                    d["suggested_itineraries"] = jload(d.pop("suggested_itineraries_json"), [])
                    d["packages_count"] = conn.execute("SELECT COUNT(*) FROM packages WHERE LOWER(city)=LOWER(?) AND status='published'", (d["name"],)).fetchone()[0]
                    d["properties_count"] = conn.execute("SELECT COUNT(*) FROM properties WHERE LOWER(city)=LOWER(?)", (d["name"],)).fetchone()[0]
                    out.append(d)
                return self._send_json(200, {"destinations": out})

            if path.startswith("/api/destinations/"):
                ident = urllib.parse.unquote(path.split("/api/destinations/")[1])
                r = conn.execute("SELECT * FROM destinations WHERE id=? OR slug=? OR LOWER(name)=LOWER(?)", (ident, ident, ident)).fetchone()
                if not r:
                    return self._send_json(404, {"error": "Destination not found"})
                d = dict(r)
                d["popular_for"] = jload(d.pop("popular_for_json"), [])
                d["suggested_itineraries"] = jload(d.pop("suggested_itineraries_json"), [])
                vendors = {v["id"]: dict(v) for v in conn.execute("SELECT * FROM vendors").fetchall()}
                pkgs = [sanitize_package_for_public(dict(p), vendors.get(p["vendor_id"])) for p in conn.execute("SELECT * FROM packages WHERE LOWER(city)=LOWER(?) AND status='published'", (d["name"],)).fetchall()]
                props = [dict(pr) for pr in conn.execute("SELECT * FROM properties WHERE LOWER(city)=LOWER(?)", (d["name"],)).fetchall()]
                for pr in props:
                    pr["amenities"] = jload(pr.pop("amenities_json"), [])
                    pr["house_rules"] = jload(pr.pop("house_rules_json"), [])
                    pr["gallery"] = jload(pr.pop("gallery_json"), [])
                local_vendors = [v for v in vendors.values() if v["city"].lower() == d["name"].lower()][:12]
                return self._send_json(200, {"destination": d, "packages": pkgs, "properties": props, "vendors": local_vendors})

            # Packages (Canonical deduplication + Fair Ranking + Rich Filtering!)
            if path == "/api/packages":
                rows = conn.execute("SELECT * FROM packages WHERE status='published'").fetchall()
                vendors = {v["id"]: dict(v) for v in conn.execute("SELECT * FROM vendors").fetchall()}
                organisers = {o["id"]: dict(o) for o in conn.execute("SELECT * FROM organisers").fetchall()}
                w_row = conn.execute("SELECT weights_json FROM ranking_config WHERE id='default'").fetchone()
                weights = jload(w_row["weights_json"], {}) if w_row else {}

                vertical = q("vertical")
                category = q("category")
                city = q("city")
                mood = q("mood")
                concept = q("concept")
                search = (q("q") or "").strip().lower()
                max_pp = q("max_pp")
                max_total = q("max_total")
                guests = q("guests")
                has_pool = q("has_pool")
                has_dj = q("has_dj")
                has_photo = q("has_photo")
                has_transport = q("has_transport")
                instant_only = q("instant")
                custom_only = q("customizable")
                flex_only = q("flex")
                food_pref = q("food")
                min_rating = q("min_rating")
                sort_by = q("sort") or "recommended"
                dedupe = (q("dedupe") or "true").lower() != "false"
                page = max(1, int(q("page") or 1))
                page_size = min(100, max(1, int(q("page_size") or 12)))

                ctx = {
                    "city": city or "all",
                    "occasion": category or vertical or "all",
                    "guests": guests,
                    "budget_per_person": int(max_pp) if max_pp else 25000,
                }

                filtered = []
                for r in rows:
                    p = dict(r)
                    v = vendors.get(p["vendor_id"])
                    o = organisers.get(p["organiser_id"])
                    if vertical and vertical != "all" and p["vertical"] != vertical:
                        continue
                    if category and category != "all" and p["category"] != category and category.lower() not in (p["occasion"] or "").lower():
                        continue
                    if city and city != "all" and city.lower() not in (p["city"] or "").lower():
                        continue
                    moods = jload(p["moods_json"], [])
                    if mood and mood != "all" and mood not in moods:
                        continue
                    if concept and concept != "all" and p.get("concept_slug") != concept:
                        continue
                    if search:
                        hay = f"{p['title']} {p['city']} {p['occasion']} {p['category']} {p['tagline']} {' '.join(moods)}".lower()
                        if search not in hay:
                            continue
                    if max_pp and p["per_person_price"] > int(max_pp):
                        continue
                    if max_total and p["selling_price"] > int(max_total):
                        continue
                    if guests:
                        g = int(guests)
                        if g > p["guest_max"] + 2:
                            continue
                    if has_pool == "1" and not p["has_pool"]:
                        continue
                    if has_dj == "1" and not p["has_dj"]:
                        continue
                    if has_photo == "1" and not p["has_photography"]:
                        continue
                    if has_transport == "1" and not p["has_transport"]:
                        continue
                    if instant_only == "1" and not p["instant_confirmation"]:
                        continue
                    if custom_only == "1" and not p["customizable"]:
                        continue
                    if flex_only and flex_only != "all" and p["cancellation_flexibility"].lower() != flex_only.lower():
                        continue
                    if food_pref and food_pref != "all":
                        fprefs = [f.lower() for f in jload(p["food_prefs_json"], [])]
                        if food_pref.lower() not in fprefs:
                            continue
                    if min_rating and float(p["rating"]) < float(min_rating):
                        continue

                    score, breakdown = compute_ranking_score(p, v, weights, ctx)
                    pub = sanitize_package_for_public(p, v, o)
                    pub["ranking_score"] = score
                    pub["ranking_breakdown"] = breakdown
                    filtered.append(pub)

                raw_total = len(filtered)
                items = group_canonical_packages(filtered) if dedupe else sorted(filtered, key=lambda x: x["ranking_score"], reverse=True)

                if sort_by == "price_low":
                    items.sort(key=lambda x: x["selling_price"])
                elif sort_by == "price_high":
                    items.sort(key=lambda x: x["selling_price"], reverse=True)
                elif sort_by == "rating":
                    items.sort(key=lambda x: (x["rating"], x["review_count"]), reverse=True)
                elif sort_by == "popular":
                    items.sort(key=lambda x: x["bookings_count"], reverse=True)
                elif sort_by == "recent":
                    items.sort(key=lambda x: x["created_at"], reverse=True)
                elif sort_by == "best_value":
                    items.sort(key=lambda x: (x["rating"] * 20) - (x["per_person_price"] / 1500.0), reverse=True)
                else:
                    items.sort(key=lambda x: x["ranking_score"], reverse=True)

                total = len(items)
                start = (page - 1) * page_size
                paged = items[start:start + page_size]

                return self._send_json(200, {
                    "items": paged,
                    "total": total,
                    "raw_listings_count": raw_total,
                    "deduplicated": dedupe,
                    "page": page,
                    "page_size": page_size,
                    "ranking_weights": weights,
                })

            if path.startswith("/api/packages/"):
                pid = urllib.parse.unquote(path.split("/api/packages/")[1])
                r = conn.execute("SELECT * FROM packages WHERE id=? OR slug=?", (pid, pid)).fetchone()
                if not r:
                    return self._send_json(404, {"error": "Package not found"})
                p = dict(r)
                vendors = {v["id"]: dict(v) for v in conn.execute("SELECT * FROM vendors").fetchall()}
                organisers = {o["id"]: dict(o) for o in conn.execute("SELECT * FROM organisers").fetchall()}
                pub = sanitize_package_for_public(p, vendors.get(p["vendor_id"]), organisers.get(p["organiser_id"]))
                # Attach competing offers if canonical_property_id exists
                offers = []
                if p["canonical_property_id"]:
                    sibs = conn.execute("SELECT * FROM packages WHERE canonical_property_id=? AND status='published'", (p["canonical_property_id"],)).fetchall()
                    w_row = conn.execute("SELECT weights_json FROM ranking_config WHERE id='default'").fetchone()
                    weights = jload(w_row["weights_json"], {}) if w_row else {}
                    sib_pubs = []
                    for s in sibs:
                        sd = dict(s)
                        sc, bd = compute_ranking_score(sd, vendors.get(sd["vendor_id"]), weights, {"city": sd["city"], "guests": sd["guest_max"]})
                        sp = sanitize_package_for_public(sd, vendors.get(sd["vendor_id"]), organisers.get(sd["organiser_id"]))
                        sp["ranking_score"] = sc
                        sp["ranking_breakdown"] = bd
                        sib_pubs.append(sp)
                    grouped = group_canonical_packages(sib_pubs)
                    if grouped:
                        offers = grouped[0].get("offers", [])
                pub["offers"] = offers
                # Property details if linked
                prop = None
                if p["canonical_property_id"]:
                    pr = conn.execute("SELECT * FROM properties WHERE id=?", (p["canonical_property_id"],)).fetchone()
                    if pr:
                        prop = dict(pr)
                        prop["amenities"] = jload(prop.pop("amenities_json"), [])
                        prop["house_rules"] = jload(prop.pop("house_rules_json"), [])
                        prop["gallery"] = jload(prop.pop("gallery_json"), [])
                revs = [dict(rv) for rv in conn.execute("SELECT * FROM reviews WHERE target_id=? OR target_type='package' ORDER BY created_at DESC LIMIT 8", (p["id"],)).fetchall()]
                similar = [sanitize_package_for_public(dict(sm), vendors.get(sm["vendor_id"])) for sm in conn.execute("SELECT * FROM packages WHERE vertical=? AND id!=? AND (canonical_property_id IS NULL OR canonical_property_id!=?) LIMIT 4", (p["vertical"], p["id"], p["canonical_property_id"] or "")).fetchall()]
                slots = [dict(sl) for sl in conn.execute("SELECT * FROM availability_slots WHERE resource_id=? ORDER BY event_date", (p["id"],)).fetchall()]
                return self._send_json(200, {"package": pub, "property": prop, "offers": offers, "reviews": revs, "similar": similar, "slots": slots})

            # Services & Properties (for Build Your Own & Stays & Directory)
            if path == "/api/services":
                cat = q("category")
                city = q("city")
                sql = "SELECT s.*, v.business_name as vendor_name, v.rating as vendor_rating, v.verified_badge FROM services s LEFT JOIN vendors v ON s.vendor_id = v.id WHERE s.status='active'"
                args = []
                if cat and cat != "all":
                    sql += " AND s.category=?"
                    args.append(cat)
                if city and city != "all":
                    sql += " AND LOWER(s.city)=LOWER(?)"
                    args.append(city)
                rows = conn.execute(sql, args).fetchall()
                out = []
                for r in rows:
                    s = dict(r)
                    s["gallery"] = jload(s.pop("gallery_json"), [])
                    s["food_prefs"] = jload(s.pop("food_prefs_json"), [])
                    s["music_genres"] = jload(s.pop("music_genres_json"), [])
                    s["equipment"] = jload(s.pop("equipment_json"), [])
                    s["specs"] = jload(s.pop("specs_json"), {})
                    s["available_slots"] = jload(s.pop("available_slots_json"), [])
                    out.append(s)
                return self._send_json(200, {"services": out})

            if path == "/api/properties":
                city = q("city")
                sql = "SELECT * FROM properties"
                args = []
                if city and city != "all":
                    sql += " WHERE LOWER(city)=LOWER(?)"
                    args.append(city)
                rows = conn.execute(sql, args).fetchall()
                out = []
                for r in rows:
                    pr = dict(r)
                    pr["amenities"] = jload(pr.pop("amenities_json"), [])
                    pr["house_rules"] = jload(pr.pop("house_rules_json"), [])
                    pr["gallery"] = jload(pr.pop("gallery_json"), [])
                    out.append(pr)
                return self._send_json(200, {"properties": out})

            if path == "/api/vendors":
                cat = q("category")
                sql = "SELECT * FROM vendors"
                args = []
                if cat and cat != "all":
                    sql += " WHERE category=?"
                    args.append(cat)
                sql += " ORDER BY rating DESC"
                rows = conn.execute(sql, args).fetchall()
                out = []
                for r in rows:
                    v = dict(r)
                    v["onboarding_details"] = jload(v.pop("onboarding_details_json"), {})
                    v["portfolio"] = jload(v.pop("portfolio_json"), [])
                    out.append(v)
                return self._send_json(200, {"vendors": out})

            if path == "/api/organisers":
                rows = conn.execute("SELECT * FROM organisers ORDER BY rating DESC").fetchall()
                out = []
                for r in rows:
                    o = dict(r)
                    o["portfolio"] = jload(o.pop("portfolio_json"), [])
                    out.append(o)
                return self._send_json(200, {"organisers": out})

            # Wishlist & Recently Viewed
            if path == "/api/wishlist":
                uid = user["id"] if user else "usr-customer"
                rows = conn.execute("SELECT item_id FROM wishlists WHERE user_id=? AND item_type='package' ORDER BY created_at DESC", (uid,)).fetchall()
                return self._send_json(200, {"ids": [r["item_id"] for r in rows]})

            if path == "/api/recently-viewed":
                uid = user["id"] if user else "usr-customer"
                rows = conn.execute("SELECT item_id FROM recently_viewed WHERE user_id=? ORDER BY viewed_at DESC LIMIT 8", (uid,)).fetchall()
                ids = []
                for r in rows:
                    if r["item_id"] not in ids:
                        ids.append(r["item_id"])
                return self._send_json(200, {"ids": ids})

            # Custom Plans (saved drafts)
            if path == "/api/custom-plans":
                uid = user["id"] if user else "usr-customer"
                rows = conn.execute("SELECT * FROM custom_plans WHERE user_id=? ORDER BY updated_at DESC", (uid,)).fetchall()
                out = []
                for r in rows:
                    cp = dict(r)
                    cp["draft"] = jload(cp.pop("draft_json"), {})
                    cp["compatibility"] = jload(cp.pop("compatibility_json"), {})
                    out.append(cp)
                return self._send_json(200, {"plans": out})

            # Reels (Watch & Book)
            if path == "/api/reels":
                cat = q("category")
                sql = "SELECT r.*, v.business_name as vendor_name, v.avatar as vendor_avatar FROM reels r LEFT JOIN vendors v ON r.vendor_id = v.id WHERE r.moderation_status='approved'"
                args = []
                if cat and cat != "all":
                    sql += " AND r.category=?"
                    args.append(cat)
                rows = conn.execute(sql, args).fetchall()
                uid = user["id"] if user else "usr-customer"
                saved_ids = {x["reel_id"] for x in conn.execute("SELECT reel_id FROM saved_reels WHERE user_id=?", (uid,)).fetchall()}
                follow_ids = {x["vendor_id"] for x in conn.execute("SELECT vendor_id FROM vendor_follows WHERE user_id=?", (uid,)).fetchall()}
                out = []
                for r in rows:
                    rd = dict(r)
                    rd["saved"] = rd["id"] in saved_ids
                    rd["following"] = rd.get("vendor_id") in follow_ids
                    out.append(rd)
                return self._send_json(200, {"reels": out})

            # Mehfil Circle Groups (with backend SURPRISE MODE privacy enforcement!)
            if path == "/api/groups":
                rows = conn.execute("SELECT * FROM groups ORDER BY created_at DESC").fetchall()
                out = []
                for r in rows:
                    g = dict(r)
                    g["hidden_from"] = jload(g.pop("hidden_from_member_ids_json"), [])
                    g["member_count"] = conn.execute("SELECT COUNT(*) FROM group_members WHERE group_id=?", (g["id"],)).fetchone()[0]
                    out.append(g)
                return self._send_json(200, {"groups": out})

            if path.startswith("/api/groups/"):
                gid = urllib.parse.unquote(path.split("/api/groups/")[1])
                r = conn.execute("SELECT * FROM groups WHERE id=? OR invite_code=?", (gid, gid)).fetchone()
                if not r:
                    return self._send_json(404, {"error": "Group not found"})
                g = dict(r)
                hidden_from = jload(g.pop("hidden_from_member_ids_json"), [])
                members = [dict(m) for m in conn.execute("SELECT * FROM group_members WHERE group_id=? ORDER BY joined_at", (g["id"],)).fetchall()]
                # Determine if current viewer should have Surprise Mode redacted!
                as_member = q("as_member")
                is_guest_of_honour_view = False
                if as_member and as_member in hidden_from and g["surprise_mode"]:
                    is_guest_of_honour_view = True
                elif user and g["surprise_mode"]:
                    for m in members:
                        if m.get("user_id") == user["id"] and (m["id"] in hidden_from or m["role"] == "guest_of_honour"):
                            is_guest_of_honour_view = True

                items = [dict(i) for i in conn.execute("SELECT * FROM group_items WHERE group_id=? ORDER BY created_at DESC", (g["id"],)).fetchall()]
                polls = []
                for p in conn.execute("SELECT * FROM group_polls WHERE group_id=? ORDER BY created_at DESC", (g["id"],)).fetchall():
                    pd = dict(p)
                    if is_guest_of_honour_view and pd["hidden_in_surprise"]:
                        continue
                    opts = jload(pd.pop("options_json"), [])
                    votes = [dict(v) for v in conn.execute("SELECT member_id, option_id FROM group_votes WHERE poll_id=?", (pd["id"],)).fetchall()]
                    for o in opts:
                        o["votes"] = sum(1 for v in votes if v["option_id"] == o["id"])
                    pd["options"] = opts
                    pd["total_votes"] = len(votes)
                    polls.append(pd)
                anns = [dict(a) for a in conn.execute("SELECT * FROM group_announcements WHERE group_id=? ORDER BY created_at DESC", (g["id"],)).fetchall()]
                if is_guest_of_honour_view:
                    items = [i for i in items if not i["hidden_in_surprise"]]
                    anns = [a for a in anns if not a["hidden_in_surprise"]]

                contribs = compute_group_contributions(g["target_total_amount"], members, g["sponsorship_mode"])
                return self._send_json(200, {
                    "group": g,
                    "members": contribs["shares"],
                    "contributions": contribs,
                    "items": items,
                    "polls": polls,
                    "announcements": anns,
                    "surprise_redacted": is_guest_of_honour_view,
                })

            # Quotations
            if path == "/api/quotations":
                rows = conn.execute("SELECT * FROM quotations ORDER BY created_at DESC").fetchall()
                out = []
                for r in rows:
                    qt = dict(r)
                    qt["required_services"] = jload(qt.pop("required_services_json"), [])
                    resps = []
                    for qr in conn.execute("SELECT * FROM quotation_responses WHERE quotation_id=? ORDER BY version DESC, created_at DESC", (qt["id"],)).fetchall():
                        qrd = dict(qr)
                        qrd["breakdown"] = jload(qrd.pop("breakdown_json"), [])
                        qrd["alternatives"] = jload(qrd.pop("alternatives_json"), [])
                        resps.append(qrd)
                    qt["responses"] = resps
                    out.append(qt)
                return self._send_json(200, {"quotations": out})

            # Bookings (role-scoped!)
            if path == "/api/bookings":
                if not user:
                    # In demo browse, return customer seed bookings safely with supplier costs stripped
                    rows = conn.execute("SELECT * FROM bookings WHERE customer_id='usr-customer' ORDER BY created_at DESC").fetchall()
                elif user["role"] == "admin":
                    rows = conn.execute("SELECT * FROM bookings ORDER BY created_at DESC").fetchall()
                elif user["role"] == "coordinator":
                    crd = conn.execute("SELECT id FROM coordinators WHERE user_id=?", (user["id"],)).fetchone()
                    cid = crd["id"] if crd else "crd-1"
                    rows = conn.execute("SELECT * FROM bookings WHERE coordinator_id=? ORDER BY event_date ASC", (cid,)).fetchall()
                elif user["role"] == "organiser":
                    org = conn.execute("SELECT id FROM organisers WHERE user_id=?", (user["id"],)).fetchone()
                    oid = org["id"] if org else "org-1"
                    rows = conn.execute("SELECT * FROM bookings WHERE organiser_id=? ORDER BY created_at DESC", (oid,)).fetchall()
                elif user["role"] == "partner":
                    vnd = conn.execute("SELECT id FROM vendors WHERE user_id=?", (user["id"],)).fetchone()
                    vid = vnd["id"] if vnd else "vnd-prop-1"
                    rows = conn.execute("SELECT DISTINCT b.* FROM bookings b LEFT JOIN booking_vendor_orders vo ON b.id=vo.booking_id WHERE vo.vendor_id=? ORDER BY b.created_at DESC", (vid,)).fetchall()
                else:
                    rows = conn.execute("SELECT * FROM bookings WHERE customer_id=? ORDER BY created_at DESC", (user["id"],)).fetchall()

                out = []
                for r in rows:
                    bd = get_booking_detail(conn, r)
                    # Strip supplier costs for non-admin/organiser roles
                    if not user or user["role"] not in ("admin", "organiser"):
                        bd.pop("supplier_cost_total", None)
                        for vo in bd["vendor_orders"]:
                            vo.pop("supplier_rate", None)
                    out.append(bd)
                return self._send_json(200, {"bookings": out})

            # Notifications
            if path == "/api/notifications":
                uid = user["id"] if user else "usr-customer"
                role = user["role"] if user else "customer"
                rows = conn.execute(
                    "SELECT * FROM notifications WHERE user_id=? OR role=? ORDER BY created_at DESC LIMIT 30",
                    (uid, role),
                ).fetchall()
                out = []
                for r in rows:
                    nd = dict(r)
                    nd["preview_payload"] = jload(nd.pop("preview_payload_json"), {})
                    out.append(nd)
                return self._send_json(200, {"notifications": out})

            # Organiser Portal Data (RBAC protected — supplier rates NEVER leaked!)
            if path == "/api/organiser/overview":
                u = self._require_role(conn, ["organiser", "admin"])
                if not u: return
                org = conn.execute("SELECT * FROM organisers WHERE user_id=?", (u["id"],)).fetchone()
                oid = org["id"] if org else "org-1"
                suppliers = [dict(s) for s in conn.execute("SELECT * FROM organiser_private_suppliers WHERE organiser_id=?", (oid,)).fetchall()]
                leads = [dict(l) for l in conn.execute("SELECT * FROM leads WHERE organiser_id=? ORDER BY created_at DESC", (oid,)).fetchall()]
                expenses = [dict(e) for e in conn.execute("SELECT * FROM organiser_expenses WHERE organiser_id=? ORDER BY expense_date DESC", (oid,)).fetchall()]
                bks = [get_booking_detail(conn, b) for b in conn.execute("SELECT * FROM bookings WHERE organiser_id=? ORDER BY created_at DESC", (oid,)).fetchall()]
                pkgs = [dict(p) for p in conn.execute("SELECT id, title, city, selling_price, supplier_purchase_cost, status, bookings_count FROM packages WHERE organiser_id=?", (oid,)).fetchall()]
                coords = [dict(c) for c in conn.execute("SELECT * FROM coordinators WHERE organiser_id=?", (oid,)).fetchall()]
                revenue = sum(b["subtotal"] + b["addons_total"] for b in bks if b["status"] not in ("CANCELLED", "REFUNDED"))
                sup_cost = sum(b["supplier_cost_total"] for b in bks if b["status"] not in ("CANCELLED", "REFUNDED"))
                exp_total = sum(e["amount"] for e in expenses)
                return self._send_json(200, {
                    "organiser": dict(org) if org else None,
                    "private_suppliers": suppliers,
                    "leads": leads,
                    "expenses": expenses,
                    "bookings": bks,
                    "packages": pkgs,
                    "coordinators": coords,
                    "profitability": {
                        "gross_revenue": revenue,
                        "supplier_cost": sup_cost,
                        "operating_expenses": exp_total,
                        "gross_margin": revenue - sup_cost,
                        "net_profit": revenue - sup_cost - exp_total,
                    },
                })

            # Partner / Vendor Portal Data
            if path == "/api/partner/overview":
                u = self._require_role(conn, ["partner", "admin"])
                if not u: return
                vnd = conn.execute("SELECT * FROM vendors WHERE user_id=?", (u["id"],)).fetchone()
                vid = vnd["id"] if vnd else "vnd-prop-1"
                svcs = [dict(s) for s in conn.execute("SELECT * FROM services WHERE vendor_id=?", (vid,)).fetchall()]
                orders = [dict(o) for o in conn.execute(
                    "SELECT vo.*, b.booking_code, b.event_date, b.city, b.guests_count, b.status as booking_status, b.customer_name FROM booking_vendor_orders vo JOIN bookings b ON vo.booking_id=b.id WHERE vo.vendor_id=? ORDER BY b.event_date",
                    (vid,),
                ).fetchall()]
                settlements = [dict(s) for s in conn.execute("SELECT * FROM settlements WHERE vendor_id=? ORDER BY created_at DESC", (vid,)).fetchall()]
                revs = [dict(rv) for rv in conn.execute("SELECT * FROM reviews ORDER BY created_at DESC LIMIT 8").fetchall()]
                vd = dict(vnd) if vnd else None
                if vd:
                    vd["onboarding_details"] = jload(vd.pop("onboarding_details_json"), {})
                    vd["portfolio"] = jload(vd.pop("portfolio_json"), [])
                return self._send_json(200, {"vendor": vd, "services": svcs, "orders": orders, "settlements": settlements, "reviews": revs})

            # Admin Console Data & Analytics Export
            if path == "/api/admin/overview":
                u = self._require_role(conn, ["admin"])
                if not u: return
                bks = [dict(b) for b in conn.execute("SELECT * FROM bookings").fetchall()]
                # Accurate Revenue Engine separation!
                active_bks = [b for b in bks if b["status"] not in ("CANCELLED", "REFUNDED")]
                cancelled_bks = [b for b in bks if b["status"] in ("CANCELLED", "REFUNDED")]
                gbv = sum(b["subtotal"] + b["addons_total"] + b["extra_guest_charges"] for b in active_bks)
                platform_rev = sum(b["platform_commission"] + b["planning_fee"] + b["convenience_fee"] for b in active_bks)
                deposits_held = sum(b["security_deposit"] for b in active_bks)
                taxes_collected = sum(b["gst_tax"] for b in active_bks)
                discounts_given = sum(b["discount"] for b in active_bks)
                refunds_total = sum(b["refund_amount"] for b in bks)
                supplier_total = sum(b["supplier_cost_total"] for b in active_bks)
                contribution_margin = platform_rev - round(gbv * 0.02)  # est 2% payment processing cost

                w_row = conn.execute("SELECT weights_json FROM ranking_config WHERE id='default'").fetchone()
                ai_row = conn.execute("SELECT * FROM ai_config WHERE id='default'").fetchone()
                return self._send_json(200, {
                    "metrics": {
                        "total_bookings": len(bks),
                        "active_bookings": len(active_bks),
                        "cancelled_bookings": len(cancelled_bks),
                        "gross_booking_value": gbv,
                        "platform_revenue": platform_rev,
                        "deposits_held_not_revenue": deposits_held,
                        "gst_collected": taxes_collected,
                        "discounts_given": discounts_given,
                        "refunds_processed": refunds_total,
                        "supplier_payable": supplier_total,
                        "contribution_margin": contribution_margin,
                        "avg_booking_value": round(gbv / max(1, len(active_bks))),
                        "users_count": conn.execute("SELECT COUNT(*) FROM users").fetchone()[0],
                        "vendors_count": conn.execute("SELECT COUNT(*) FROM vendors").fetchone()[0],
                        "pending_vendors": conn.execute("SELECT COUNT(*) FROM vendors WHERE verification_status='pending'").fetchone()[0],
                        "organisers_count": conn.execute("SELECT COUNT(*) FROM organisers").fetchone()[0],
                        "coordinators_count": conn.execute("SELECT COUNT(*) FROM coordinators").fetchone()[0],
                        "properties_count": conn.execute("SELECT COUNT(*) FROM properties").fetchone()[0],
                        "packages_count": conn.execute("SELECT COUNT(*) FROM packages").fetchone()[0],
                        "destinations_count": conn.execute("SELECT COUNT(*) FROM destinations").fetchone()[0],
                        "note": "Demo metrics computed live from SQLite database. Refundable deposits & cancelled bookings are strictly excluded from revenue.",
                    },
                    "ranking_weights": jload(w_row["weights_json"], {}) if w_row else {},
                    "commission_rules": [dict(r) for r in conn.execute("SELECT * FROM commission_rules").fetchall()],
                    "coupons": [dict(r) for r in conn.execute("SELECT * FROM coupons").fetchall()],
                    "tickets": [dict(r) for r in conn.execute("SELECT * FROM tickets_disputes ORDER BY created_at DESC").fetchall()],
                    "categories": [dict(r) for r in conn.execute("SELECT * FROM categories ORDER BY sort_order").fetchall()],
                    "feature_flags": [dict(r) for r in conn.execute("SELECT * FROM feature_flags").fetchall()],
                    "ai_config": dict(ai_row) if ai_row else {},
                    "audit_logs": [dict(r) for r in conn.execute("SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 40").fetchall()],
                    "pending_vendors": [dict(v) for v in conn.execute("SELECT id,business_name,owner_name,category,city,verification_status,commission_pct,rating FROM vendors ORDER BY CASE WHEN verification_status='pending' THEN 0 ELSE 1 END, business_name LIMIT 40").fetchall()],
                })

            if path == "/api/admin/export/bookings.csv":
                u = self._require_role(conn, ["admin"])
                if not u: return
                rows = conn.execute("SELECT booking_code,customer_name,title,city,event_date,guests_count,status,subtotal,gst_tax,security_deposit,platform_commission,total_payable,amount_paid FROM bookings ORDER BY created_at DESC").fetchall()
                return self._send_csv(
                    "mehfil_bookings_export.csv",
                    ["Code", "Customer", "Experience", "City", "Date", "Guests", "Status", "Subtotal", "GST", "RefundableDeposit", "Commission", "TotalPayable", "AmountPaid"],
                    [list(r) for r in rows],
                )

            if path == "/api/reviews":
                tid = q("target_id")
                if tid:
                    rows = conn.execute("SELECT * FROM reviews WHERE target_id=? ORDER BY created_at DESC", (tid,)).fetchall()
                else:
                    rows = conn.execute("SELECT * FROM reviews ORDER BY created_at DESC LIMIT 20").fetchall()
                return self._send_json(200, {"reviews": [dict(r) for r in rows]})

            if path == "/api/memories/shared":
                tok = q("token")
                r = conn.execute("SELECT id, title, city, event_date, memories_status, memories_share_expires_at FROM bookings WHERE memories_share_token=?", (tok,)).fetchone()
                if not r:
                    return self._send_json(404, {"error": "Invalid or expired private link"})
                if r["memories_share_expires_at"] and r["memories_share_expires_at"] <= now_iso():
                    return self._send_json(410, {"error": "This private Mehfil Memories link has expired"})
                media = [dict(m) for m in conn.execute("SELECT * FROM event_memories_media WHERE booking_id=?", (r["id"],)).fetchall()]
                return self._send_json(200, {"booking": dict(r), "media": media})

            return self._send_json(404, {"error": f"Unknown API route: {path}"})
        finally:
            conn.close()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        conn = get_conn()
        try:
            expire_stale_holds(conn)
            body = self._read_json()
            user = self._get_auth(conn)
            ts = now_iso()

            # AUTH — Register, Login, Logout & Demo Switcher
            if path == "/api/auth/login":
                email = (body.get("email") or "").strip().lower()
                pw = body.get("password") or ""
                r = conn.execute("SELECT * FROM users WHERE LOWER(email)=?", (email,)).fetchone()
                if not r or not verify_password(pw, r["password_hash"]):
                    return self._send_json(401, {"error": "Invalid email or password"})
                token = self._create_session(conn, r)
                u_out = {k: r[k] for k in ("id", "name", "email", "phone", "role", "avatar", "city", "is_demo")}
                log_audit(conn, r["id"], r["role"], "LOGIN", "user", r["id"])
                return self._send_json(200, {"token": token, "user": u_out})

            if path == "/api/auth/register":
                name = (body.get("name") or "").strip()
                email = (body.get("email") or "").strip().lower()
                pw = body.get("password") or ""
                role = body.get("role") or "customer"
                if role == "admin" and not DEMO_MODE:
                    return self._send_json(403, {"error": "Admin self-registration disabled"})
                if not name or not email or len(pw) < 6:
                    return self._send_json(400, {"error": "Name, valid email and 6+ char password required"})
                if conn.execute("SELECT 1 FROM users WHERE LOWER(email)=?", (email,)).fetchone():
                    return self._send_json(409, {"error": "Account already exists"})
                uid = f"usr-{secrets.token_hex(5)}"
                conn.execute(
                    "INSERT INTO users (id,name,email,phone,password_hash,role,city,is_demo,created_at) VALUES (?,?,?,?,?,?,?,0,?)",
                    (uid, name, email, body.get("phone", ""), hash_password(pw), role, body.get("city", "Ahmedabad"), ts),
                )
                r = conn.execute("SELECT * FROM users WHERE id=?", (uid,)).fetchone()
                token = self._create_session(conn, r)
                return self._send_json(201, {"token": token, "user": {k: r[k] for k in ("id", "name", "email", "phone", "role", "avatar", "city")}})

            if path == "/api/auth/demo-switch":
                if not DEMO_MODE:
                    return self._send_json(403, {"error": "Demo role switcher is disabled in production"})
                role = body.get("role") or "customer"
                r = conn.execute("SELECT * FROM users WHERE role=? AND is_demo=1 LIMIT 1", (role,)).fetchone()
                if not r:
                    return self._send_json(404, {"error": f"No demo user for role '{role}'"})
                token = self._create_session(conn, r)
                u_out = {k: r[k] for k in ("id", "name", "email", "phone", "role", "avatar", "city", "is_demo")}
                return self._send_json(200, {"token": token, "user": u_out})

            if path == "/api/auth/logout":
                auth = self.headers.get("Authorization") or ""
                if auth.startswith("Bearer "):
                    conn.execute("DELETE FROM sessions WHERE token=?", (auth[7:].strip(),))
                return self._send_json(200, {"ok": True})

            # AI / Rule-Based Planner
            if path == "/api/ai-planner":
                res = run_ai_planner(conn, body.get("message", ""), body.get("state"))
                return self._send_json(200, res)

            # Intelligent Compatibility Engine
            if path == "/api/compatibility/check":
                res = check_compatibility(conn, body)
                return self._send_json(200, res)

            # Pricing Preview (Server-side deterministic!)
            if path == "/api/pricing/calculate":
                res = calculate_booking_pricing(
                    conn,
                    body.get("base_subtotal", 0),
                    body.get("addons_total", 0),
                    body.get("extra_guest_charges", 0),
                    body.get("category", "party"),
                    body.get("security_deposit", 0),
                    body.get("coupon_code"),
                    body.get("vendor_id"),
                )
                return self._send_json(200, res)

            # Wishlist & Recently Viewed
            if path == "/api/wishlist/toggle":
                uid = user["id"] if user else "usr-customer"
                iid = body.get("item_id")
                itype = body.get("item_type", "package")
                exists = conn.execute("SELECT 1 FROM wishlists WHERE user_id=? AND item_type=? AND item_id=?", (uid, itype, iid)).fetchone()
                if exists:
                    conn.execute("DELETE FROM wishlists WHERE user_id=? AND item_type=? AND item_id=?", (uid, itype, iid))
                    return self._send_json(200, {"saved": False})
                conn.execute("INSERT INTO wishlists (user_id,item_type,item_id,created_at) VALUES (?,?,?,?)", (uid, itype, iid, ts))
                return self._send_json(200, {"saved": True})

            if path == "/api/recently-viewed":
                uid = user["id"] if user else "usr-customer"
                iid = body.get("item_id")
                if iid:
                    conn.execute("DELETE FROM recently_viewed WHERE user_id=? AND item_id=?", (uid, iid))
                    conn.execute("INSERT INTO recently_viewed (id,user_id,item_type,item_id,viewed_at) VALUES (?,?,?,?,?)", (f"rv-{secrets.token_hex(5)}", uid, "package", iid, ts))
                return self._send_json(200, {"ok": True})

            # Save Custom Build Plan
            if path == "/api/custom-plans":
                uid = user["id"] if user else "usr-customer"
                pid = body.get("id") or f"plan-{secrets.token_hex(5)}"
                draft = body.get("draft") or {}
                compat = check_compatibility(conn, {
                    "guests_count": draft.get("guestsCount", 2),
                    "city": draft.get("city", ""),
                    "event_date": draft.get("eventDate", ""),
                    "duration_nights": draft.get("durationNights", 1),
                    "budget": draft.get("budget", 0),
                    "property_id": draft.get("propertyId"),
                    "service_ids": [s["id"] for s in (draft.get("selectedServices") or []) if s.get("id")],
                    "estimated_total": body.get("total_price", 0),
                    "alcohol_requested": draft.get("alcoholRequested", False),
                })
                conn.execute(
                    "INSERT OR REPLACE INTO custom_plans (id,user_id,title,draft_json,total_price,per_person_price,compatibility_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)",
                    (pid, uid, body.get("title", "My Custom Mehfil Plan"), json.dumps(draft), int(body.get("total_price", 0)), int(body.get("per_person_price", 0)), json.dumps(compat), ts, ts),
                )
                return self._send_json(201, {"id": pid, "compatibility": compat})

            # Upload Studio Inspiration (Honest keyword/palette matching disclosure!)
            if path == "/api/studios/inspiration":
                uid = user["id"] if user else "usr-customer"
                label = (body.get("label") or "").lower()
                url = (body.get("reference_url") or "").lower()
                comb = f"{label} {url}"
                concept_map = [
                    ("royal", "royal-rajasthan"), ("palace", "royal-rajasthan"), ("udaipur", "royal-rajasthan"),
                    ("bollywood", "bollywood-romance"), ("beach", "beach-romance"), ("goa", "beach-romance"),
                    ("vintage", "vintage-love"), ("mountain", "mountain-romance"), ("manali", "mountain-romance"),
                    ("gujarati", "traditional-gujarati"), ("south", "south-indian-traditional"),
                    ("desert", "desert-romance"), ("europe", "european-aesthetic"), ("minimal", "minimal-aesthetic"),
                    ("bali", "international-destination"),
                ]
                matched = "luxury-editorial"
                for kw, slug in concept_map:
                    if kw in comb:
                        matched = slug
                        break
                iid = f"insp-{secrets.token_hex(5)}"
                conn.execute(
                    "INSERT INTO studio_inspirations (id,user_id,reference_label,reference_url,image_preview_data,preferred_city,preferred_budget,matched_concept_slug,created_at) VALUES (?,?,?,?,?,?,?,?,?)",
                    (iid, uid, body.get("label", "Custom Reference"), body.get("reference_url", ""), (body.get("image_preview_data") or "")[:200000], body.get("city", "Udaipur"), int(body.get("budget") or 45000), matched, ts),
                )
                vendors = {v["id"]: dict(v) for v in conn.execute("SELECT * FROM vendors").fetchall()}
                recs = [sanitize_package_for_public(dict(p), vendors.get(p["vendor_id"])) for p in conn.execute("SELECT * FROM packages WHERE vertical='studios' AND concept_slug=? LIMIT 4", (matched,)).fetchall()]
                return self._send_json(201, {
                    "id": iid,
                    "matched_concept_slug": matched,
                    "disclosure": "Matching uses keyword & metadata tagging (no third-party computer-vision AI model connected yet). Your uploaded reference stays private to your account.",
                    "suggestions": recs,
                })

            # Temporary Atomic Inventory Hold (prevents race condition double-booking — TEST 16!)
            if path == "/api/holds":
                rtype = body.get("resource_type", "package")
                rid = body.get("resource_id")
                edate = body.get("event_date")
                slot_lbl = body.get("slot_label", "Full Day")
                qty = max(1, int(body.get("quantity") or 1))
                uid = user["id"] if user else (body.get("client_id") or "usr-customer")
                if not rid or not edate:
                    return self._send_json(400, {"error": "resource_id and event_date required"})
                conn.execute("BEGIN IMMEDIATE;")
                try:
                    slot = conn.execute(
                        "SELECT * FROM availability_slots WHERE resource_type=? AND resource_id=? AND event_date=? AND slot_label=?",
                        (rtype, rid, edate, slot_lbl),
                    ).fetchone()
                    if not slot:
                        # Auto-create default 1-capacity slot for canonical property/package date
                        sid = f"slot-{secrets.token_hex(5)}"
                        conn.execute(
                            "INSERT INTO availability_slots (id,resource_type,resource_id,event_date,slot_label,capacity,booked_count,hold_count,status) VALUES (?,?,?,?,?,1,0,0,'open')",
                            (sid, rtype, rid, edate, slot_lbl),
                        )
                        slot = conn.execute("SELECT * FROM availability_slots WHERE id=?", (sid,)).fetchone()
                    available = slot["capacity"] - slot["booked_count"] - slot["hold_count"]
                    if available < qty:
                        conn.execute("ROLLBACK;")
                        return self._send_json(409, {"error": "Slot already reserved or temporarily held by another customer", "available": max(0, available)})
                    token = f"hold-{secrets.token_hex(8)}"
                    exp = (datetime.datetime.utcnow() + datetime.timedelta(minutes=HOLD_TTL_MINUTES)).replace(microsecond=0).isoformat() + "Z"
                    conn.execute(
                        "INSERT INTO inventory_holds (id,token,resource_type,resource_id,event_date,slot_label,user_id,quantity,expires_at,status,created_at) VALUES (?,?,?,?,?,?,?,?,?,'active',?)",
                        (f"ih-{secrets.token_hex(5)}", token, rtype, rid, edate, slot_lbl, uid, qty, exp, ts),
                    )
                    conn.execute("UPDATE availability_slots SET hold_count = hold_count + ? WHERE id=?", (qty, slot["id"]))
                    conn.execute("COMMIT;")
                    return self._send_json(201, {"hold_token": token, "expires_at": exp, "remaining_after_hold": available - qty})
                except Exception:
                    conn.execute("ROLLBACK;")
                    raise

            # Create Booking (Idempotent + Atomic Slot Consumption + Compatibility Gate + Server-side Pricing!)
            if path == "/api/bookings":
                idem = self.headers.get("X-Idempotency-Key") or body.get("idempotency_key") or f"idem-{secrets.token_hex(8)}"
                existing = conn.execute("SELECT * FROM bookings WHERE idempotency_key=?", (idem,)).fetchone()
                if existing:
                    return self._send_json(200, {"booking": get_booking_detail(conn, existing), "idempotent_replay": True})

                pkg_id = body.get("package_id")
                pkg = conn.execute("SELECT * FROM packages WHERE id=?", (pkg_id,)).fetchone() if pkg_id else None
                guests = max(1, int(body.get("guests_count") or (pkg["guest_min"] if pkg else 2)))
                edate = body.get("event_date") or (datetime.date.today() + datetime.timedelta(days=14)).isoformat()
                slot_lbl = body.get("slot_label") or "Full Day"
                city = body.get("city") or (pkg["city"] if pkg else "Goa")
                category = body.get("category") or (pkg["vertical"] if pkg else "party")

                # Enforce compatibility gate (cannot confirm incompatible bookings!)
                compat = check_compatibility(conn, {
                    "guests_count": guests,
                    "city": city,
                    "event_date": edate,
                    "property_id": body.get("property_id") or (pkg["canonical_property_id"] if pkg else None),
                    "service_ids": body.get("service_ids") or [],
                    "alcohol_requested": bool(body.get("alcohol_requested")),
                    "duration_nights": int(body.get("duration_nights") or (pkg["duration_nights"] if pkg else 1)),
                })
                if not compat["can_confirm"] and not body.get("save_as_enquiry"):
                    return self._send_json(422, {"error": "Booking blocked by compatibility engine", "compatibility": compat})

                # Server-side price computation (NEVER trust client totals!)
                base_sub = int(pkg["selling_price"]) if pkg else int(body.get("base_subtotal") or 0)
                if not pkg and body.get("service_ids"):
                    ph = ",".join("?" for _ in body["service_ids"])
                    srows = conn.execute(f"SELECT price, pricing_unit FROM services WHERE id IN ({ph})", body["service_ids"]).fetchall()
                    base_sub = sum(int(sr["price"]) * (guests if sr["pricing_unit"] == "per person" else 1) for sr in srows)
                addons_total = sum(int(a.get("price") or 0) for a in (body.get("addons") or []))
                extra_g = max(0, guests - int(pkg["guest_max"])) if pkg else 0
                extra_charge = extra_g * 2000
                sec_dep = int(pkg["security_deposit"]) if pkg else (10000 if category in ("party","stays","signature") else 0)
                pricing = calculate_booking_pricing(
                    conn, base_sub, addons_total, extra_charge, category, sec_dep, body.get("coupon_code"), pkg["vendor_id"] if pkg else None
                )

                sup_cost = int(pkg["supplier_purchase_cost"]) if pkg else round(base_sub * 0.78)
                uid = user["id"] if user else "usr-customer"
                bid = f"bk-{secrets.token_hex(6)}"
                bcode = f"MHF-{secrets.randbelow(899999) + 100000}"
                hold_token = body.get("hold_token")
                pay_now = int(body.get("pay_amount") or 0)
                pay_status = "UNPAID"
                bk_status = "ENQUIRY" if body.get("save_as_enquiry") else "PAYMENT_PENDING"

                conn.execute("BEGIN IMMEDIATE;")
                try:
                    if hold_token:
                        h = conn.execute("SELECT * FROM inventory_holds WHERE token=? AND status='active'", (hold_token,)).fetchone()
                        if not h:
                            conn.execute("ROLLBACK;")
                            return self._send_json(409, {"error": "Hold expired or invalid — please re-check availability"})
                        conn.execute("UPDATE inventory_holds SET status='converted' WHERE id=?", (h["id"],))
                        conn.execute(
                            "UPDATE availability_slots SET hold_count=MAX(0,hold_count-?), booked_count=booked_count+? WHERE resource_type=? AND resource_id=? AND event_date=? AND slot_label=?",
                            (h["quantity"], h["quantity"], h["resource_type"], h["resource_id"], h["event_date"], h["slot_label"]),
                        )

                    if pay_now > 0:
                        if pay_now >= pricing["total_payable"]:
                            pay_status = "PAID"
                            bk_status = "CONFIRMED"
                        else:
                            pay_status = "PARTIALLY_PAID"
                            bk_status = "PARTIALLY_PAID"

                    tl = [
                        {"status": bk_status, "at": ts, "note": f"Created via Mehfil ({body.get('source_type','package')}) • Demo sandbox mode"},
                    ]
                    conn.execute(
                        """INSERT INTO bookings
                        (id,booking_code,customer_id,customer_name,customer_email,customer_phone,package_id,organiser_id,coordinator_id,source_type,title,occasion,destination,city,event_date,end_date,slot_label,guests_count,status,subtotal,extra_guest_charges,addons_total,planning_fee,convenience_fee,platform_commission,supplier_cost_total,discount,gst_tax,security_deposit,total_payable,amount_paid,refund_amount,payment_status,idempotency_key,hold_token,special_requests,cancellation_policy,custom_snapshot_json,timeline_json,cover_image,is_demo,created_at,updated_at)
                        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,?,?)""",
                        (
                            bid, bcode, uid, body.get("customer_name") or (user["name"] if user else "Guest"),
                            body.get("customer_email") or (user["email"] if user else ""),
                            body.get("customer_phone") or (user["phone"] if user else ""),
                            pkg_id, pkg["organiser_id"] if pkg else "org-1", "crd-1",
                            body.get("source_type", "package"),
                            body.get("title") or (pkg["title"] if pkg else "Custom Mehfil Celebration"),
                            body.get("occasion") or (pkg["occasion"] if pkg else "Celebration"),
                            city, city, edate, body.get("end_date") or edate, slot_lbl, guests, bk_status,
                            pricing["subtotal"], pricing["extra_guest_charges"], pricing["addons_total"],
                            pricing["planning_fee"], pricing["convenience_fee"], pricing["platform_commission"],
                            sup_cost, pricing["discount"], pricing["gst_tax"], pricing["security_deposit"],
                            pricing["total_payable"], pay_now, 0, pay_status, idem, hold_token,
                            body.get("special_requests", ""),
                            pkg["cancellation_policy"] if pkg else "Moderate (50% refund ≥7 days prior)",
                            json.dumps(body.get("custom_snapshot") or {}),
                            json.dumps(tl),
                            pkg["cover_image"] if pkg else body.get("cover_image", ""),
                            ts, ts,
                        ),
                    )
                    # Parent booking -> Child vendor service order(s)
                    conn.execute(
                        "INSERT INTO booking_vendor_orders (id,booking_id,vendor_id,property_id,provider_name,role_label,amount,supplier_rate,status,arrival_status,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                        (f"vo-{secrets.token_hex(5)}", bid, pkg["vendor_id"] if pkg else None, pkg["canonical_property_id"] if pkg else body.get("property_id"), body.get("vendor_name", "Mehfil Partner"), "Primary Experience", pricing["subtotal"], sup_cost, "CONFIRMED" if bk_status in ("CONFIRMED","PARTIALLY_PAID") else "PENDING", "SCHEDULED", ts),
                    )
                    if pay_now > 0:
                        conn.execute(
                            "INSERT INTO payments (id,booking_id,user_id,amount,payment_type,method,status,idempotency_key,sandbox_ref,note,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                            (f"pay-{secrets.token_hex(5)}", bid, uid, pay_now, "FULL" if pay_now >= pricing["total_payable"] else "ADVANCE", body.get("payment_method", "UPI_SANDBOX"), "SANDBOX_AUTHORIZED", f"pay-{idem}", f"SBX-{bcode}", "Sandbox authorization only — no real money charged", ts),
                        )
                    add_notification(conn, uid, "customer", "BOOKING_CONFIRMATION", f"Booking {bcode} — {bk_status}", f"Your request for {city} on {edate} is recorded. (Sandbox demo)", "in_app", {"booking_id": bid})
                    log_audit(conn, uid, user["role"] if user else "customer", "BOOKING_CREATED", "booking", bid, {"code": bcode, "total": pricing["total_payable"], "status": bk_status})
                    conn.execute("COMMIT;")
                    brow = conn.execute("SELECT * FROM bookings WHERE id=?", (bid,)).fetchone()
                    return self._send_json(201, {"booking": get_booking_detail(conn, brow), "pricing": pricing, "sandbox_notice": "Development sandbox mode: no real payment was processed."})
                except Exception:
                    conn.execute("ROLLBACK;")
                    raise

            # Booking Actions: Cancel + Partial/Full Refund, Status Update, Memories Revisions
            if path.startswith("/api/bookings/") and path.endswith("/cancel"):
                bid = path.split("/api/bookings/")[1].replace("/cancel", "")
                b = conn.execute("SELECT * FROM bookings WHERE id=?", (bid,)).fetchone()
                if not b:
                    return self._send_json(404, {"error": "Booking not found"})
                try:
                    days_b = max(0, (datetime.date.fromisoformat(b["event_date"]) - datetime.date.today()).days)
                except Exception:
                    days_b = 10
                refund_amt, note = compute_refund_amount(dict(b), days_b)
                new_status = "REFUND_PENDING" if refund_amt > 0 else "CANCELLED"
                tl = jload(b["timeline_json"], [])
                tl.append({"status": new_status, "at": ts, "note": f"Cancelled: {body.get('reason','Customer request')}. {note} Refund ₹{refund_amt:,}"})
                conn.execute("UPDATE bookings SET status=?, cancellation_reason=?, refund_amount=?, timeline_json=?, updated_at=? WHERE id=?", (new_status, body.get("reason", "Customer request"), refund_amt, json.dumps(tl), ts, bid))
                if refund_amt > 0:
                    conn.execute("INSERT INTO refunds (id,booking_id,amount,reason,status,processed_by,created_at) VALUES (?,?,?,?,'PENDING',?,?)", (f"ref-{secrets.token_hex(5)}", bid, refund_amt, note, user["id"] if user else "system", ts))
                add_notification(conn, b["customer_id"], "customer", "CANCELLATION", f"Booking {b['booking_code']} Cancelled", f"{note} Estimated refund: ₹{refund_amt:,}.", "in_app")
                return self._send_json(200, {"status": new_status, "refund_amount": refund_amt, "policy_note": note})

            if path.startswith("/api/bookings/") and path.endswith("/status"):
                bid = path.split("/api/bookings/")[1].replace("/status", "")
                new_st = body.get("status")
                if new_st not in BOOKING_STATES:
                    return self._send_json(400, {"error": "Invalid booking status"})
                b = conn.execute("SELECT * FROM bookings WHERE id=?", (bid,)).fetchone()
                if not b:
                    return self._send_json(404, {"error": "Booking not found"})
                tl = jload(b["timeline_json"], [])
                tl.append({"status": new_st, "at": ts, "note": body.get("note", f"Updated to {new_st}")})
                conn.execute("UPDATE bookings SET status=?, timeline_json=?, updated_at=? WHERE id=?", (new_st, json.dumps(tl), ts, bid))
                if new_st == "COMPLETED" and b["package_id"]:
                    conn.execute("INSERT OR IGNORE INTO settlements (id,booking_id,vendor_id,gross_amount,commission_amount,net_payable,status,created_at) VALUES (?,?,?,?,?,?,?,?)",
                                 (f"set-{secrets.token_hex(5)}", bid, "vnd-ph-1", b["subtotal"], b["platform_commission"], max(0, b["subtotal"] - b["platform_commission"]), "PENDING", ts))
                return self._send_json(200, {"booking": get_booking_detail(conn, conn.execute("SELECT * FROM bookings WHERE id=?", (bid,)).fetchone())})

            if path.startswith("/api/bookings/") and path.endswith("/memories/select"):
                bid = path.split("/api/bookings/")[1].replace("/memories/select", "")
                mid = body.get("media_id")
                sel = 1 if body.get("selected") else 0
                conn.execute("UPDATE event_memories_media SET selected_by_customer=?, status=? WHERE id=? AND booking_id=?", (sel, "Shortlisted" if sel else "Proof Uploaded", mid, bid))
                return self._send_json(200, {"ok": True})

            if path.startswith("/api/bookings/") and path.endswith("/memories/revision"):
                bid = path.split("/api/bookings/")[1].replace("/memories/revision", "")
                rid = f"mrev-{secrets.token_hex(5)}"
                conn.execute("INSERT INTO memories_revisions (id,booking_id,media_id,request_note,status,created_at) VALUES (?,?,?,?,'OPEN',?)", (rid, bid, body.get("media_id"), body.get("note", "Adjust warmth and crop"), ts))
                conn.execute("UPDATE bookings SET memories_status='Revision Requested', updated_at=? WHERE id=?", (ts, bid))
                add_notification(conn, "usr-customer", "customer", "PHOTOGRAPHY_DELIVERY", "Revision Request Sent", "Photographer notified of your editing request.", "in_app")
                return self._send_json(201, {"id": rid})

            if path.startswith("/api/bookings/") and path.endswith("/memories/deliver"):
                bid = path.split("/api/bookings/")[1].replace("/memories/deliver", "")
                conn.execute("UPDATE event_memories_media SET status='Edited Final' WHERE booking_id=? AND selected_by_customer=1", (bid,))
                conn.execute("UPDATE memories_revisions SET status='RESOLVED' WHERE booking_id=?", (bid,))
                exp = (datetime.datetime.utcnow() + datetime.timedelta(days=30)).replace(microsecond=0).isoformat() + "Z"
                tok = f"mem-{secrets.token_hex(8)}"
                conn.execute("UPDATE bookings SET memories_status='Final Files Delivered', memories_share_token=?, memories_share_expires_at=?, updated_at=? WHERE id=?", (tok, exp, ts, bid))
                return self._send_json(200, {"share_token": tok, "expires_at": exp})

            # Quotations (Request + Organiser Response up to 5 + Accept)
            if path == "/api/quotations":
                qid = f"qt-{secrets.token_hex(5)}"
                uid = user["id"] if user else "usr-customer"
                conn.execute(
                    "INSERT INTO quotations (id,customer_id,customer_name,occasion,destination,event_date,guest_count,budget_total,budget_per_person,required_services_json,special_requirements,reference_image_url,status,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,'OPEN',?)",
                    (qid, uid, body.get("customer_name", user["name"] if user else "Guest"), body.get("occasion", "Bachelor Party"), body.get("destination", "Goa"), body.get("event_date", ""), int(body.get("guest_count") or 10), int(body.get("budget_total") or 0), int(body.get("budget_per_person") or 0), json.dumps(body.get("required_services") or []), body.get("special_requirements", ""), body.get("reference_image_url", ""), ts),
                )
                add_notification(conn, "usr-organiser", "organiser", "NEW_ENQUIRY", f"New Quotation Request — {body.get('destination','Goa')}", f"{body.get('guest_count',10)} guests • {body.get('occasion','Celebration')}", "in_app")
                return self._send_json(201, {"id": qid})

            if path.startswith("/api/quotations/") and path.endswith("/respond"):
                qid = path.split("/api/quotations/")[1].replace("/respond", "")
                cnt = conn.execute("SELECT COUNT(DISTINCT organiser_id) FROM quotation_responses WHERE quotation_id=?", (qid,)).fetchone()[0]
                org_id = body.get("organiser_id") or "org-1"
                already = conn.execute("SELECT MAX(version) FROM quotation_responses WHERE quotation_id=? AND organiser_id=?", (qid, org_id)).fetchone()[0]
                if not already and cnt >= 5:
                    return self._send_json(409, {"error": "Maximum of 5 competing organiser quotations reached for this enquiry"})
                ver = (already or 0) + 1
                total = int(body.get("total_price") or 0)
                qt = conn.execute("SELECT guest_count FROM quotations WHERE id=?", (qid,)).fetchone()
                guests = max(1, qt["guest_count"]) if qt else 10
                qrid = f"qr-{secrets.token_hex(5)}"
                conn.execute(
                    "INSERT INTO quotation_responses (id,quotation_id,organiser_id,provider_name,version,total_price,per_person_price,breakdown_json,alternatives_json,notes,valid_until,status,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,'SUBMITTED',?)",
                    (qrid, qid, org_id, body.get("provider_name", "Velvet Affairs Collective"), ver, total, round(total / guests), json.dumps(body.get("breakdown") or []), json.dumps(body.get("alternatives") or []), body.get("notes", ""), body.get("valid_until") or (datetime.date.today() + datetime.timedelta(days=7)).isoformat(), ts),
                )
                conn.execute("UPDATE quotations SET status='QUOTED' WHERE id=?", (qid,))
                return self._send_json(201, {"id": qrid, "version": ver})

            if path.startswith("/api/quotations/") and path.endswith("/accept"):
                qid = path.split("/api/quotations/")[1].replace("/accept", "")
                qrid = body.get("response_id")
                conn.execute("UPDATE quotation_responses SET status='DECLINED' WHERE quotation_id=? AND id!=?", (qid, qrid))
                conn.execute("UPDATE quotation_responses SET status='ACCEPTED' WHERE id=?", (qrid,))
                conn.execute("UPDATE quotations SET status='ACCEPTED' WHERE id=?", (qid,))
                return self._send_json(200, {"ok": True})

            # Mehfil Circle Groups
            if path == "/api/groups":
                uid = user["id"] if user else "usr-customer"
                gid = f"grp-{secrets.token_hex(4)}"
                code = f"MHF-{secrets.token_hex(3).upper()}"
                conn.execute(
                    "INSERT INTO groups (id,owner_id,name,occasion,destination,event_date,invite_code,surprise_mode,hidden_from_member_ids_json,target_total_amount,sponsorship_mode,description,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)",
                    (gid, uid, body.get("name", "My Celebration Group"), body.get("occasion", "Bachelor Party"), body.get("destination", "Goa"), body.get("event_date", ""), code, 1 if body.get("surprise_mode") else 0, "[]", int(body.get("target_total_amount") or 80000), body.get("sponsorship_mode", "equal"), body.get("description", ""), ts),
                )
                conn.execute("INSERT INTO group_members (id,group_id,user_id,name,email,role,rsvp_status,budget_pref,share_mode,custom_share_amount,amount_paid,joined_at) VALUES (?,?,?,?,?,'owner','GOING',?, 'equal',0,0,?)", (f"gm-{secrets.token_hex(4)}", gid, uid, user["name"] if user else "Group Owner", user["email"] if user else "", int(body.get("budget_pref") or 12000), ts))
                return self._send_json(201, {"id": gid, "invite_code": code})

            if path.startswith("/api/groups/") and path.endswith("/members"):
                gid = path.split("/api/groups/")[1].replace("/members", "")
                mid = f"gm-{secrets.token_hex(4)}"
                conn.execute("INSERT INTO group_members (id,group_id,name,email,role,rsvp_status,budget_pref,share_mode,custom_share_amount,amount_paid,joined_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                             (mid, gid, body.get("name", "Friend"), body.get("email", ""), body.get("role", "member"), "GOING", int(body.get("budget_pref") or 12000), body.get("share_mode", "equal"), int(body.get("custom_share_amount") or 0), 0, ts))
                return self._send_json(201, {"id": mid})

            if path.startswith("/api/groups/") and path.endswith("/items"):
                gid = path.split("/api/groups/")[1].replace("/items", "")
                iid = f"gi-{secrets.token_hex(4)}"
                conn.execute("INSERT INTO group_items (id,group_id,item_type,item_id,title,image,price,hidden_in_surprise,added_by,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
                             (iid, gid, body.get("item_type", "package"), body.get("item_id", ""), body.get("title", "Saved Idea"), body.get("image", ""), int(body.get("price") or 0), 1 if body.get("hidden_in_surprise") else 0, user["name"] if user else "Member", ts))
                return self._send_json(201, {"id": iid})

            if path.startswith("/api/groups/") and path.endswith("/vote"):
                poll_id = body.get("poll_id")
                mid = body.get("member_id") or "gm-aarav"
                opt_id = body.get("option_id")
                conn.execute("INSERT OR REPLACE INTO group_votes (poll_id,member_id,option_id,created_at) VALUES (?,?,?,?)", (poll_id, mid, opt_id, ts))
                return self._send_json(200, {"ok": True})

            if path.startswith("/api/groups/") and path.endswith("/sponsorship"):
                gid = path.split("/api/groups/")[1].replace("/sponsorship", "")
                mode = body.get("sponsorship_mode", "equal")
                target = body.get("target_total_amount")
                if target is not None:
                    conn.execute("UPDATE groups SET sponsorship_mode=?, target_total_amount=? WHERE id=?", (mode, int(target), gid))
                else:
                    conn.execute("UPDATE groups SET sponsorship_mode=? WHERE id=?", (mode, gid))
                return self._send_json(200, {"ok": True})

            if path.startswith("/api/groups/") and path.endswith("/record-contribution"):
                mid = body.get("member_id")
                amt = int(body.get("amount") or 0)
                conn.execute("UPDATE group_members SET amount_paid = amount_paid + ? WHERE id=?", (amt, mid))
                return self._send_json(200, {"ok": True})

            # Reels Save / Follow / Like
            if path.startswith("/api/reels/") and path.endswith("/toggle-save"):
                rid = path.split("/api/reels/")[1].replace("/toggle-save", "")
                uid = user["id"] if user else "usr-customer"
                ex = conn.execute("SELECT 1 FROM saved_reels WHERE user_id=? AND reel_id=?", (uid, rid)).fetchone()
                if ex:
                    conn.execute("DELETE FROM saved_reels WHERE user_id=? AND reel_id=?", (uid, rid))
                    conn.execute("UPDATE reels SET saves_count=MAX(0,saves_count-1) WHERE id=?", (rid,))
                    return self._send_json(200, {"saved": False})
                conn.execute("INSERT INTO saved_reels VALUES (?,?,?)", (uid, rid, ts))
                conn.execute("UPDATE reels SET saves_count=saves_count+1 WHERE id=?", (rid,))
                return self._send_json(200, {"saved": True})

            if path.startswith("/api/vendors/") and path.endswith("/follow"):
                vid = path.split("/api/vendors/")[1].replace("/follow", "")
                uid = user["id"] if user else "usr-customer"
                ex = conn.execute("SELECT 1 FROM vendor_follows WHERE user_id=? AND vendor_id=?", (uid, vid)).fetchone()
                if ex:
                    conn.execute("DELETE FROM vendor_follows WHERE user_id=? AND vendor_id=?", (uid, vid))
                    return self._send_json(200, {"following": False})
                conn.execute("INSERT INTO vendor_follows VALUES (?,?,?)", (uid, vid, ts))
                return self._send_json(200, {"following": True})

            # Partner Registration & Service Publishing (TEST 11!)
            if path == "/api/partner/register":
                vid = f"vnd-new-{secrets.token_hex(4)}"
                conn.execute(
                    "INSERT INTO vendors (id,user_id,business_name,owner_name,category,city,state,phone,email,avatar,cover_image,bio,tagline,verification_status,verified_badge,rating,review_count,onboarding_details_json,is_demo,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,'pending',0,4.8,0,?,1,?)",
                    (vid, user["id"] if user else None, body.get("business_name", "New Partner"), body.get("owner_name", "Partner Owner"), body.get("category", "photographer"), body.get("city", "Goa"), body.get("state", ""), body.get("phone", ""), body.get("email", ""), "", "", body.get("bio", ""), f"{body.get('category','').title()} in {body.get('city','')}", json.dumps(body.get("onboarding_details") or {}), ts),
                )
                add_notification(conn, "usr-admin", "admin", "VENDOR_VERIFICATION", f"New Vendor Application: {body.get('business_name')}", f"Category: {body.get('category')} • City: {body.get('city')}", "in_app")
                return self._send_json(201, {"vendor_id": vid, "verification_status": "pending"})

            if path == "/api/partner/services":
                u = self._require_role(conn, ["partner", "admin", "organiser"])
                if not u: return
                vnd = conn.execute("SELECT id FROM vendors WHERE user_id=?", (u["id"],)).fetchone()
                vid = body.get("vendor_id") or (vnd["id"] if vnd else "vnd-prop-1")
                sid = f"svc-{secrets.token_hex(5)}"
                conn.execute(
                    "INSERT INTO services (id,vendor_id,category,name,city,description,price,pricing_unit,min_guests,max_guests,duration_hours,requires_loud_music,image,status,is_demo,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,'active',1,?)",
                    (sid, vid, body.get("category", "accommodation"), body.get("name", "New Service"), body.get("city", "Goa"), body.get("description", ""), int(body.get("price") or 10000), body.get("pricing_unit", "per event"), int(body.get("min_guests") or 1), int(body.get("max_guests") or 20), float(body.get("duration_hours") or 4), 1 if body.get("requires_loud_music") else 0, body.get("image") or "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80", ts),
                )
                return self._send_json(201, {"service_id": sid})

            # Organiser Portal — Create Package / Private Supplier / Lead / Expense (TEST 12!)
            if path == "/api/organiser/suppliers":
                u = self._require_role(conn, ["organiser", "admin"])
                if not u: return
                org = conn.execute("SELECT id FROM organisers WHERE user_id=?", (u["id"],)).fetchone()
                oid = org["id"] if org else "org-1"
                sid = f"ps-{secrets.token_hex(4)}"
                conn.execute("INSERT INTO organiser_private_suppliers (id,organiser_id,name,category,city,contact,purchase_rate,unit,notes,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
                             (sid, oid, body.get("name"), body.get("category", "Service"), body.get("city", "Goa"), body.get("contact", ""), int(body.get("purchase_rate") or 0), body.get("unit", "per event"), body.get("notes", ""), ts))
                return self._send_json(201, {"id": sid})

            if path == "/api/organiser/packages":
                u = self._require_role(conn, ["organiser", "admin"])
                if not u: return
                org = conn.execute("SELECT id FROM organisers WHERE user_id=?", (u["id"],)).fetchone()
                oid = org["id"] if org else "org-1"
                pid = f"pkg-org-{secrets.token_hex(4)}"
                items = body.get("items") or []
                sup_cost = sum(int(i.get("supplier_cost") or 0) for i in items) or int(body.get("supplier_purchase_cost") or 0)
                sell = int(body.get("selling_price") or int(sup_cost * 1.25))
                guests = max(1, int(body.get("guest_max") or 10))
                conn.execute(
                    """INSERT INTO packages (id,slug,title,tagline,description,vertical,category,occasion,organiser_id,is_organiser_package,supplier_purchase_cost,selling_price,per_person_price,duration_days,duration_nights,guest_min,guest_max,city,location_label,cover_image,inclusions_json,exclusions_json,moods_json,status,is_demo,created_at)
                       VALUES (?,?,?,?,?,?,?,?,?,1,?,?,?,?,?,?,?,?,?,?,?,?,?,'published',1,?)""",
                    (pid, pid, body.get("title", "Custom Organiser Package"), body.get("tagline", "Curated multi-vendor package"), body.get("description", ""), body.get("vertical", "party"), body.get("category", "bachelor"), body.get("occasion", "Bachelor Party"), oid, sup_cost, sell, round(sell / guests), int(body.get("duration_days") or 2), int(body.get("duration_nights") or 1), 2, guests, body.get("city", "Goa"), body.get("city", "Goa"), "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80", json.dumps([i.get("label", "Included service") for i in items] or ["Custom curated package"]), json.dumps(["Flights", "Regulated beverages"]), json.dumps(["party-hard"]), ts),
                )
                for it in items:
                    conn.execute("INSERT INTO package_items (id,package_id,service_id,item_type,label,quantity,supplier_cost,customer_price,included) VALUES (?,?,?,?,?,?,?,?,1)", (f"pi-{secrets.token_hex(4)}", pid, it.get("service_id"), it.get("item_type", "marketplace"), it.get("label", "Item"), 1, int(it.get("supplier_cost") or 0), int(it.get("customer_price") or 0)))
                margin = sell - sup_cost
                return self._send_json(201, {"package_id": pid, "supplier_purchase_cost": sup_cost, "selling_price": sell, "margin_amount": margin, "margin_pct": round(margin * 100.0 / max(1, sell), 1)})

            if path == "/api/organiser/leads":
                u = self._require_role(conn, ["organiser", "admin"])
                if not u: return
                lid = f"ld-{secrets.token_hex(4)}"
                conn.execute("INSERT INTO leads (id,organiser_id,customer_name,contact,occasion,destination,event_date,guests,budget,stage,notes,created_at) VALUES (?,?,?,?,?,?,?,?,?,'NEW',?,?)",
                             (lid, "org-1", body.get("customer_name", "New Lead"), body.get("contact", ""), body.get("occasion", "Bachelor Party"), body.get("destination", "Goa"), body.get("event_date", ""), int(body.get("guests") or 10), int(body.get("budget") or 100000), body.get("notes", ""), ts))
                return self._send_json(201, {"id": lid})

            if path == "/api/organiser/expenses":
                u = self._require_role(conn, ["organiser", "admin"])
                if not u: return
                eid = f"exp-{secrets.token_hex(4)}"
                conn.execute("INSERT INTO organiser_expenses (id,organiser_id,booking_id,label,category,amount,expense_date) VALUES (?,?,?,?,?,?,?)",
                             (eid, "org-1", body.get("booking_id"), body.get("label", "Expense"), body.get("category", "Ops"), int(body.get("amount") or 0), datetime.date.today().isoformat()))
                return self._send_json(201, {"id": eid})

            # Coordinator Portal — Checklist, Arrival, Incident, Complete (TEST 14!)
            if path == "/api/coordinator/checklist":
                u = self._require_role(conn, ["coordinator", "organiser", "admin"])
                if not u: return
                conn.execute("UPDATE coordinator_checklists SET status=?, note=?, proof_note=?, updated_at=? WHERE id=?",
                             (body.get("status", "DONE"), body.get("note", ""), body.get("proof_note", ""), ts, body.get("id")))
                return self._send_json(200, {"ok": True})

            if path == "/api/coordinator/vendor-arrival":
                u = self._require_role(conn, ["coordinator", "organiser", "admin"])
                if not u: return
                conn.execute("UPDATE booking_vendor_orders SET arrival_status=?, arrived_at=?, updated_at=? WHERE id=?",
                             (body.get("arrival_status", "ARRIVED"), ts, ts, body.get("order_id")))
                return self._send_json(200, {"ok": True})

            if path == "/api/coordinator/incident":
                u = self._require_role(conn, ["coordinator", "organiser", "admin"])
                if not u: return
                iid = f"inc-{secrets.token_hex(4)}"
                conn.execute("INSERT INTO incidents (id,booking_id,reported_by,severity,category,description,backup_requested,status,created_at) VALUES (?,?,?,?,?,?,?,'OPEN',?)",
                             (iid, body.get("booking_id"), u["name"], body.get("severity", "MEDIUM"), body.get("category", "Vendor Delay"), body.get("description", ""), 1 if body.get("backup_requested") else 0, ts))
                return self._send_json(201, {"id": iid})

            # Admin Actions (Verify Vendor, Ranking Weights summing to 100%, Commission Rules, Flags, Refund!) — TEST 13!
            if path.startswith("/api/admin/vendors/") and path.endswith("/approve"):
                u = self._require_role(conn, ["admin"])
                if not u: return
                vid = path.split("/api/admin/vendors/")[1].replace("/approve", "")
                st = body.get("status", "verified")
                comm = float(body.get("commission_pct") or 12.0)
                conn.execute("UPDATE vendors SET verification_status=?, verified_badge=?, commission_pct=? WHERE id=?", (st, 1 if st == "verified" else 0, comm, vid))
                log_audit(conn, u["id"], u["role"], "VENDOR_VERIFY", "vendor", vid, {"status": st, "commission_pct": comm})
                return self._send_json(200, {"ok": True, "vendor_id": vid, "status": st, "commission_pct": comm})

            if path == "/api/admin/ranking-weights":
                u = self._require_role(conn, ["admin"])
                if not u: return
                weights = body.get("weights") or {}
                total = sum(float(v) for v in weights.values())
                if abs(total - 100.0) > 0.01:
                    return self._send_json(400, {"error": f"Ranking weights must total exactly 100% (currently {total:.1f}%)"})
                conn.execute("UPDATE ranking_config SET weights_json=?, updated_by=?, updated_at=? WHERE id='default'", (json.dumps(weights), u["id"], ts))
                log_audit(conn, u["id"], u["role"], "RANKING_WEIGHTS_UPDATED", "ranking_config", "default", weights)
                return self._send_json(200, {"ok": True, "weights": weights})

            if path == "/api/admin/commission-rules":
                u = self._require_role(conn, ["admin"])
                if not u: return
                conn.execute("UPDATE commission_rules SET pct_commission=?, planning_fee=?, convenience_fee=?, updated_at=? WHERE id=?",
                             (float(body.get("pct_commission") or 12), int(body.get("planning_fee") or 499), int(body.get("convenience_fee") or 299), ts, body.get("id")))
                log_audit(conn, u["id"], u["role"], "COMMISSION_RULE_UPDATED", "commission_rules", body.get("id"), body)
                return self._send_json(200, {"ok": True})

            if path == "/api/admin/feature-flags":
                u = self._require_role(conn, ["admin"])
                if not u: return
                conn.execute("UPDATE feature_flags SET enabled=?, updated_at=? WHERE key=?", (1 if body.get("enabled") else 0, ts, body.get("key")))
                return self._send_json(200, {"ok": True})

            if path == "/api/admin/categories/toggle":
                u = self._require_role(conn, ["admin"])
                if not u: return
                conn.execute("UPDATE categories SET active=? WHERE id=?", (1 if body.get("active") else 0, body.get("id")))
                return self._send_json(200, {"ok": True})

            if path == "/api/admin/coupons":
                u = self._require_role(conn, ["admin"])
                if not u: return
                cid = f"cpn-{secrets.token_hex(4)}"
                conn.execute("INSERT INTO coupons (id,code,discount_type,value,min_booking,max_discount,active,uses_count) VALUES (?,?,?,?,?,?,1,0)",
                             (cid, body.get("code", "NEW").upper(), body.get("discount_type", "fixed"), float(body.get("value") or 1000), int(body.get("min_booking") or 10000), int(body.get("max_discount") or 5000)))
                return self._send_json(201, {"id": cid})

            if path == "/api/admin/refunds/process":
                u = self._require_role(conn, ["admin"])
                if not u: return
                rid = body.get("refund_id")
                rf = conn.execute("SELECT * FROM refunds WHERE id=?", (rid,)).fetchone()
                if rf:
                    conn.execute("UPDATE refunds SET status='REFUNDED', processed_by=? WHERE id=?", (u["id"], rid))
                    conn.execute("UPDATE bookings SET status='REFUNDED', payment_status='REFUNDED', updated_at=? WHERE id=?", (ts, rf["booking_id"]))
                return self._send_json(200, {"ok": True})

            if path == "/api/reviews":
                rid = f"rev-{secrets.token_hex(5)}"
                conn.execute("INSERT INTO reviews (id,target_type,target_id,booking_id,user_id,user_name,city,rating,comment,verified_booking,is_demo,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,1,?)",
                             (rid, body.get("target_type", "package"), body.get("target_id", ""), body.get("booking_id"), user["id"] if user else None, body.get("user_name", user["name"] if user else "Guest"), body.get("city", "Ahmedabad"), float(body.get("rating") or 5), body.get("comment", ""), 1 if body.get("booking_id") else 0, ts))
                return self._send_json(201, {"id": rid})

            if path == "/api/tickets":
                tid = f"tkt-{secrets.token_hex(4)}"
                conn.execute("INSERT INTO tickets_disputes (id,user_id,booking_id,type,subject,description,status,created_at) VALUES (?,?,?,?,?,?,'OPEN',?)",
                             (tid, user["id"] if user else "usr-customer", body.get("booking_id"), body.get("type", "SUPPORT"), body.get("subject", "Support Request"), body.get("description", ""), ts))
                return self._send_json(201, {"id": tid})

            if path == "/api/notifications/mark-read":
                nid = body.get("id")
                if nid:
                    conn.execute("UPDATE notifications SET is_read=1 WHERE id=?", (nid,))
                elif user:
                    conn.execute("UPDATE notifications SET is_read=1 WHERE user_id=?", (user["id"],))
                return self._send_json(200, {"ok": True})

            return self._send_json(404, {"error": f"Unknown API route: {path}"})
        except Exception as e:
            return self._send_json(500, {"error": str(e)})
        finally:
            conn.close()

    def _serve_static(self, path: str):
        if not os.path.isdir(DIST_DIR):
            return self._send_json(503, {"error": "Frontend dist/ not built yet. Run npm run build."})
        rel = path.lstrip("/")
        if not rel or rel == "/":
            rel = "index.html"
        target = os.path.normpath(os.path.join(DIST_DIR, rel))
        if not target.startswith(DIST_DIR):
            return self._send_json(403, {"error": "Forbidden"})
        if not os.path.isfile(target):
            target = os.path.join(DIST_DIR, "index.html")
        ctype, _ = mimetypes.guess_type(target)
        with open(target, "rb") as f:
            data = f.read()
        self.send_response(200)
        self.send_header("Content-Type", ctype or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache" if target.endswith(".html") else "public, max-age=3600")
        self.end_headers()
        self.wfile.write(data)

def run():
    init_schema()
    seed_all(force=False)
    port = int(os.environ.get("PORT", "8787"))
    server = ThreadingHTTPServer(("0.0.0.0", port), MehfilHandler)
    print(f"Mehfil API & App Server running at http://127.0.0.1:{port} (env={ENV}, demo_mode={DEMO_MODE})", flush=True)
    server.serve_forever()

if __name__ == "__main__":
    run()
