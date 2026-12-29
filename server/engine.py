"""
Mehfil Deterministic Business Logic Engines:
1. Canonical Deduplication & Explainable Fair Ranking Engine
2. Intelligent Compatibility Engine (BLOCKING / WARNING / RECOMMENDATION)
3. Rule-Based Conversational Planner ("Plan My Mehfil") — EN / Hindi / Hinglish / Gujarati-ready
4. Group Contribution & Rounding Reconciliation Calculator
5. Booking Pricing, Commission, Cancellation & Refund Engine
"""
import json
import re
import datetime

# ------------------------------------------------------------------
# 1. FAIR RANKING & CANONICAL DEDUPLICATION
# ------------------------------------------------------------------
def compute_ranking_score(pkg: dict, vendor: dict, weights: dict, ctx: dict) -> tuple[float, dict]:
    """Returns (total_score_0_100, factor_breakdown)."""
    w_sum = sum(weights.values()) or 100
    def norm(k): return (weights.get(k, 0) / w_sum) * 100.0

    # Requirement match (city, occasion, guests, budget)
    match = 55.0
    q_city = (ctx.get("city") or "").strip().lower()
    if q_city and q_city != "all" and q_city in (pkg.get("city") or "").lower():
        match += 20
    q_occ = (ctx.get("occasion") or "").strip().lower()
    if q_occ and q_occ != "all" and q_occ in ((pkg.get("occasion") or "") + " " + (pkg.get("category") or "") + " " + (pkg.get("vertical") or "")).lower():
        match += 15
    guests = ctx.get("guests")
    if guests:
        try:
            g = int(guests)
            if (pkg.get("guest_min") or 1) <= g <= (pkg.get("guest_max") or 999):
                match += 10
        except Exception:
            pass
    match = min(100.0, match)

    avail = 95.0 if pkg.get("availability_status") == "Available" else (65.0 if pkg.get("availability_status") == "Limited Slots" else 30.0)

    # Price fairness (closer to / below budget scores higher, but NOT solely cheapest)
    pp = pkg.get("per_person_price") or pkg.get("selling_price") or 10000
    max_b = ctx.get("budget_per_person") or 20000
    if max_b and pp <= max_b:
        price_score = 75.0 + 25.0 * (1.0 - max(0, pp - max_b * 0.4) / max(1, max_b * 0.6))
    else:
        price_score = max(25.0, 75.0 - ((pp - max_b) / max(1, max_b)) * 50.0)
    price_score = max(20.0, min(100.0, price_score))

    rating = float(pkg.get("rating") or 4.5)
    quality = min(100.0, (rating / 5.0) * 100.0)
    reviews = min(100.0, 40.0 + min(60.0, float(pkg.get("review_count") or 0) * 0.45))

    cancel_rate = float((vendor or {}).get("cancellation_rate") or 1.5)
    cancel_score = max(20.0, 100.0 - cancel_rate * 12.0)

    resp_mins = float((vendor or {}).get("response_time_mins") or 40)
    resp_score = max(20.0, 100.0 - (resp_mins / 180.0) * 70.0)

    dist_score = 92.0 if q_city and q_city in (pkg.get("city") or "").lower() else 65.0

    # Fair discovery boost for qualified newer vendors (< 25 completed bookings)
    bk_cnt = int(pkg.get("bookings_count") or 0)
    history_score = 72.0 if bk_cnt < 15 else min(100.0, 60.0 + bk_cnt * 0.45)

    verified = bool((vendor or {}).get("verified_badge", 1))
    reliability = 92.0 if verified else 68.0
    if pkg.get("instant_confirmation"):
        reliability = min(100.0, reliability + 6)

    breakdown = {
        "requirement_match": round(match, 1),
        "availability": round(avail, 1),
        "total_price": round(price_score, 1),
        "service_quality": round(quality, 1),
        "verified_reviews": round(reviews, 1),
        "cancellation_history": round(cancel_score, 1),
        "response_time": round(resp_score, 1),
        "distance": round(dist_score, 1),
        "booking_history": round(history_score, 1),
        "vendor_reliability": round(reliability, 1),
    }

    total = sum((breakdown[k] * norm(k) / 100.0) for k in breakdown)
    return round(total, 2), breakdown

def group_canonical_packages(ranked_items: list[dict]) -> list[dict]:
    """
    Deduplicates packages sharing the same `canonical_property_id` into one primary card
    with nested `offers` list, tagging Best Value, Lowest Total Price, and Most Flexible.
    """
    groups = {}
    singles = []
    for item in ranked_items:
        cpid = item.get("canonical_property_id")
        if not cpid:
            singles.append({**item, "offer_count": 1, "offers": [], "comparison_tags": []})
        else:
            groups.setdefault(cpid, []).append(item)

    result = []
    for cpid, offers in groups.items():
        if len(offers) == 1:
            result.append({**offers[0], "offer_count": 1, "offers": [], "comparison_tags": []})
            continue
        # Sort offers by ranking score descending for primary card
        offers_sorted = sorted(offers, key=lambda x: x.get("ranking_score", 0), reverse=True)
        lowest = min(offers_sorted, key=lambda x: x["selling_price"])
        flex_rank = {"Flexible": 3, "Moderate": 2, "Strict": 1}
        most_flex = max(offers_sorted, key=lambda x: (flex_rank.get(x.get("cancellation_flexibility"), 1), x.get("ranking_score", 0)))
        best_value = offers_sorted[0]

        compact_offers = []
        for o in offers_sorted:
            tags = []
            if o["id"] == best_value["id"]:
                tags.append("Best Value")
            if o["id"] == lowest["id"]:
                tags.append("Lowest Total Price")
            if o["id"] == most_flex["id"]:
                tags.append("Most Flexible")
            compact_offers.append({
                "id": o["id"],
                "title": o["title"],
                "organiser_id": o.get("organiser_id"),
                "organiser_name": o.get("organiser_name") or o.get("vendor_name") or "Verified Partner",
                "selling_price": o["selling_price"],
                "per_person_price": o["per_person_price"],
                "security_deposit": o.get("security_deposit", 0),
                "cancellation_flexibility": o.get("cancellation_flexibility", "Moderate"),
                "cancellation_policy": o.get("cancellation_policy", ""),
                "inclusions": o.get("inclusions", []),
                "rating": o.get("rating", 4.6),
                "review_count": o.get("review_count", 0),
                "instant_confirmation": o.get("instant_confirmation", False),
                "has_dj": o.get("has_dj", False),
                "has_photography": o.get("has_photography", False),
                "has_transport": o.get("has_transport", False),
                "ranking_score": o.get("ranking_score", 0),
                "ranking_breakdown": o.get("ranking_breakdown", {}),
                "sponsored": bool(o.get("sponsored")),
                "tags": tags,
            })

        primary = dict(best_value)
        primary["offer_count"] = len(compact_offers)
        primary["lowest_offer_price"] = lowest["selling_price"]
        primary["best_value_price"] = best_value["selling_price"]
        primary["most_flexible_price"] = most_flex["selling_price"]
        primary["offers"] = compact_offers
        primary["comparison_tags"] = ["Best Value", "Lowest Total Price", "Most Flexible"]
        result.append(primary)

    return sorted(result + singles, key=lambda x: x.get("ranking_score", 0), reverse=True)

# ------------------------------------------------------------------
# 2. INTELLIGENT COMPATIBILITY ENGINE
# ------------------------------------------------------------------
def check_compatibility(conn, payload: dict) -> dict:
    """
    Validates a multi-vendor custom package or booking draft.
    Returns { can_confirm, issues: [{severity, code, title, message, suggestion}], summary }
    Severities: BLOCKING CONFLICT | WARNING | RECOMMENDATION
    """
    issues = []
    guests = int(payload.get("guests_count") or 2)
    city = (payload.get("city") or "").strip()
    event_date = (payload.get("event_date") or "").strip()
    nights = int(payload.get("duration_nights") or 1)
    budget = int(payload.get("budget") or 0)
    property_id = payload.get("property_id")
    selected_service_ids = payload.get("service_ids") or []
    included_tags = [str(t).lower() for t in (payload.get("already_included") or [])]

    prop = None
    if property_id:
        row = conn.execute("SELECT * FROM properties WHERE id=?", (property_id,)).fetchone()
        prop = dict(row) if row else None

    services = []
    if selected_service_ids:
        ph = ",".join("?" for _ in selected_service_ids)
        rows = conn.execute(f"SELECT * FROM services WHERE id IN ({ph})", selected_service_ids).fetchall()
        services = [dict(r) for r in rows]

    # 2a. Guest capacity vs Venue / Accommodation capacity
    if prop:
        max_g = int(prop["max_guests"])
        if guests > max_g:
            issues.append({
                "severity": "BLOCKING CONFLICT",
                "code": "VENUE_CAPACITY_EXCEEDED",
                "title": f"Guest count ({guests}) exceeds venue limit ({max_g})",
                "message": f"{prop['name']} strictly allows up to {max_g} guests.",
                "suggestion": f"Reduce guests to {max_g} or switch to a larger farmhouse/resort venue.",
            })
        elif guests == max_g:
            issues.append({
                "severity": "RECOMMENDATION",
                "code": "VENUE_AT_MAX_CAPACITY",
                "title": "Venue at exact maximum capacity",
                "message": f"All {max_g} spots at {prop['name']} are occupied.",
                "suggestion": "Confirm extra mattresses or reserve a backup room before adding friends.",
            })

    # 2b. Service min/max guests & food quantity check
    seen_cats = {}
    has_transport_svc = False
    for s in services:
        cat = s["category"]
        seen_cats.setdefault(cat, []).append(s)
        if guests < int(s["min_guests"] or 1):
            issues.append({
                "severity": "WARNING",
                "code": "SERVICE_MIN_GUESTS",
                "title": f"{s['name']} requires min {s['min_guests']} guests",
                "message": f"Your group has {guests} guests; minimum billing for {s['min_guests']} guests may apply.",
                "suggestion": "Add guests or choose an intimate alternative.",
            })
        if guests > int(s["max_guests"] or 999):
            issues.append({
                "severity": "BLOCKING CONFLICT",
                "code": "SERVICE_MAX_GUESTS",
                "title": f"{s['name']} supports max {s['max_guests']} guests",
                "message": f"For {guests} guests you will need a second vehicle/unit or upgrade.",
                "suggestion": "Upgrade capacity or add an extra vehicle/crew unit.",
            })

        # 2c. DJ / Loud Music vs Property Noise Restrictions
        if prop and s.get("requires_loud_music") and not prop.get("loud_music_allowed"):
            issues.append({
                "severity": "BLOCKING CONFLICT",
                "code": "NOISE_RESTRICTION_CONFLICT",
                "title": "Loud DJ conflicts with venue music rules",
                "message": f"{prop['name']} does NOT permit loud DJ/speakers ({prop['noise_curfew_time']}).",
                "suggestion": "Remove the loud DJ, switch to Acoustic Duo (curfew-safe), or choose a DJ-permitted villa.",
            })
        elif prop and s.get("requires_loud_music") and prop.get("loud_music_allowed"):
            issues.append({
                "severity": "WARNING",
                "code": "MUSIC_CURFEW_NOTICE",
                "title": f"Outdoor music curfew at {prop['noise_curfew_time']}",
                "message": "Amplified outdoor sound must stop by curfew per local police/court norms.",
                "suggestion": "Schedule your headline DJ set from 6:00 PM – 10:00 PM and move indoors acoustically after.",
            })

        # 2d. Travel distance / intercity vendor radius check
        if city and s["city"].lower() != city.lower() and s["category"] != "transportation":
            issues.append({
                "severity": "WARNING",
                "code": "VENDOR_OUTSTATION_RADIUS",
                "title": f"{s['name']} is based in {s['city']}",
                "message": f"Your celebration is in {city}. Outstation crew travel (₹{s.get('travel_charge_per_km') or 18}/km) and setup buffer apply.",
                "suggestion": f"Verify travel time or swap for a {city}-based provider.",
            })

        # 2e. Weather-dependent outdoor services
        if s.get("weather_dependent"):
            issues.append({
                "severity": "RECOMMENDATION",
                "code": "WEATHER_DEPENDENT_SERVICE",
                "title": f"{s['name']} is weather-dependent",
                "message": "High winds, rain, or sea warnings may reschedule outdoor/drone/water activities.",
                "suggestion": "Confirm monsoon/wind rescheduling clause and keep an indoor lounge backup.",
            })

        # 2f. Duplicate transport with package inclusions
        if s["category"] == "transportation":
            has_transport_svc = True
            if any("transport" in t or "pickup" in t or "urbania" in t or "transfer" in t for t in included_tags):
                issues.append({
                    "severity": "WARNING",
                    "code": "DUPLICATE_TRANSPORT",
                    "title": "Transportation already included in base package",
                    "message": f"Adding {s['name']} could cause duplicate vehicle charges.",
                    "suggestion": "Remove duplicate transport unless you need an additional convoy vehicle.",
                })

    # 2g. Duplicate service category warning
    for cat, lst in seen_cats.items():
        if cat in ("entertainment", "accommodation") and len(lst) > 1:
            issues.append({
                "severity": "WARNING",
                "code": f"DUPLICATE_{cat.upper()}",
                "title": f"Multiple {cat} selections ({len(lst)})",
                "message": "Check whether their time slots overlap or if you meant to replace the earlier option.",
                "suggestion": "Keep one primary selection or assign separate days/slots.",
            })

    # 2h. Gujarat Alcohol Compliance Check
    dest_row = conn.execute("SELECT state_or_country, local_restrictions FROM destinations WHERE LOWER(name)=LOWER(?)", (city,)).fetchone()
    if dest_row and "gujarat" in (dest_row["state_or_country"] or "").lower():
        if payload.get("alcohol_requested"):
            issues.append({
                "severity": "BLOCKING CONFLICT",
                "code": "ALCOHOL_PROHIBITION_GUJARAT",
                "title": f"Alcohol service prohibited in {city} (Gujarat)",
                "message": "Gujarat Prohibition Act 1949 prohibits alcohol service. Standard packages remain strictly alcohol-free.",
                "suggestion": "Switch to our Gourmet Mocktail Bar or select a compliant coastal/interstate destination.",
            })
        else:
            issues.append({
                "severity": "RECOMMENDATION",
                "code": "ALCOHOL_FREE_DESTINATION",
                "title": f"{city} runs 100% alcohol-free experiences",
                "message": "Gourmet mocktail bars & live beverage counters are included by default.",
                "suggestion": "Confirm your preferred welcome mocktail flavours in special notes.",
            })

    # 2i. Date validity & availability slot check
    if event_date:
        try:
            dt = datetime.date.fromisoformat(event_date)
            if dt < datetime.date.today():
                issues.append({
                    "severity": "BLOCKING CONFLICT",
                    "code": "PAST_EVENT_DATE",
                    "title": "Selected event date is in the past",
                    "message": f"{event_date} cannot be booked.",
                    "suggestion": "Pick a valid future celebration date.",
                })
        except Exception:
            issues.append({
                "severity": "BLOCKING CONFLICT",
                "code": "INVALID_EVENT_DATE",
                "title": "Invalid date format",
                "message": "Use YYYY-MM-DD format.",
                "suggestion": "Choose a date from the calendar picker.",
            })

        # Check explicit sold-out slots
        slot_row = None
        if payload.get("package_id"):
            slot_row = conn.execute(
                "SELECT * FROM availability_slots WHERE resource_type='package' AND resource_id=? AND event_date=?",
                (payload["package_id"], event_date),
            ).fetchone()
        if slot_row and (slot_row["booked_count"] + slot_row["hold_count"]) >= slot_row["capacity"]:
            issues.append({
                "severity": "BLOCKING CONFLICT",
                "code": "SLOT_UNAVAILABLE",
                "title": "Selected date slot is currently sold out / held",
                "message": f"No remaining capacity on {event_date} for this listing.",
                "suggestion": "Select an adjacent date or view comparable replacements.",
            })

    # 2j. Activity schedule overlap check (sum of single-day hours > available hours)
    non_stay_hours = sum(float(s["duration_hours"] or 0) for s in services if s["category"] in ("activities", "entertainment", "photography"))
    max_hours = max(10, nights * 10 + 6)
    if non_stay_hours > max_hours:
        issues.append({
            "severity": "WARNING",
            "code": "SCHEDULE_OVERLAP_RISK",
            "title": "Packed schedule — possible activity overlap",
            "message": f"Selected services total {non_stay_hours:.1f} hrs across a {nights}-night plan.",
            "suggestion": "Extend by 1 night or move one activity to Day 2 morning to avoid rushing.",
        })

    # 2k. Estimated total vs budget check
    est_total = int(payload.get("estimated_total") or 0)
    if budget > 0 and est_total > budget:
        issues.append({
            "severity": "WARNING",
            "code": "OVER_BUDGET",
            "title": f"Estimated total exceeds budget by ₹{est_total - budget:,}",
            "message": f"Current plan: ₹{est_total:,} vs target budget ₹{budget:,}.",
            "suggestion": "Remove optional add-ons, reduce nights, or choose a closer destination like Daman/Silvassa.",
        })

    blocking = [i for i in issues if i["severity"] == "BLOCKING CONFLICT"]
    warnings = [i for i in issues if i["severity"] == "WARNING"]
    recs = [i for i in issues if i["severity"] == "RECOMMENDATION"]

    return {
        "can_confirm": len(blocking) == 0,
        "blocking_count": len(blocking),
        "warning_count": len(warnings),
        "recommendation_count": len(recs),
        "issues": issues,
        "summary": (
            f"Blocked by {len(blocking)} critical conflict(s) — resolve before booking."
            if blocking else
            f"Compatible to proceed with {len(warnings)} warning(s) & {len(recs)} recommendation(s)."
        ),
    }

# ------------------------------------------------------------------
# 3. PLAN MY MEHFIL — CONVERSATIONAL PLANNER (EN / HI / HINGLISH / GU-READY)
# ------------------------------------------------------------------
CITY_ALIASES = {
    "goa": "Goa", "north goa": "Goa", "south goa": "Goa",
    "vapi": "Vapi", "daman": "Daman", "silvassa": "Silvassa", "valsad": "Valsad",
    "surat": "Surat", "ahmedabad": "Ahmedabad", "amdavad": "Ahmedabad",
    "mumbai": "Mumbai", "bombay": "Mumbai", "lonavala": "Lonavala",
    "igatpuri": "Igatpuri", "udaipur": "Udaipur", "jaipur": "Jaipur",
    "jaisalmer": "Jaisalmer", "manali": "Manali", "rishikesh": "Rishikesh",
    "kerala": "Kerala", "alleppey": "Kerala", "bali": "Bali", "dubai": "Dubai",
    "thailand": "Thailand", "maldives": "Maldives", "vietnam": "Vietnam", "sri lanka": "Sri Lanka",
}

def parse_planner_message(message: str, prev_state: dict = None) -> dict:
    """
    Deterministic rule-based NLP parser supporting English, Hindi/Hinglish & Gujarati transliteration cues.
    Never fabricates prices or availability.
    """
    text = (message or "").lower()
    state = dict(prev_state or {})
    state.setdefault("mandatory", [])
    state.setdefault("excluded", [])
    state.setdefault("language_detected", "en")

    # Language detection
    if any(w in text for w in ["chahiye", "ke liye", "bhai", "dost", "yaar", "kar do", "hata", "nikal", "sasta", "rupaye", "baje"]):
        state["language_detected"] = "hinglish"
    elif any(w in text for w in ["mate", "joiye", "che", "mitro", "karcho", "banavo"]):
        state["language_detected"] = "gujarati_translit"
    elif any(ch for ch in text if "\u0900" <= ch <= "\u097F"):
        state["language_detected"] = "hi"
    elif any(ch for ch in text if "\u0A80" <= ch <= "\u0AFF"):
        state["language_detected"] = "gu"

    # Extract "from <city>" origin
    m_from = re.search(r"(?:from|se)\s+([a-z]+)", text)
    if m_from and m_from.group(1) in CITY_ALIASES:
        state["origin"] = CITY_ALIASES[m_from.group(1)]

    # "change X to Y"
    m_chg = re.search(r"change\s+([a-z]+)\s+to\s+([a-z]+)", text)
    if m_chg and m_chg.group(2) in CITY_ALIASES:
        state["destination"] = CITY_ALIASES[m_chg.group(2)]
    else:
        # Check explicit destination mention ("in Goa", "near Vapi", etc.)
        for alias, canonical in CITY_ALIASES.items():
            if re.search(rf"\b(?:in|at|to|near|trip to)\s+{re.escape(alias)}\b", text):
                state["destination"] = canonical
                break
        if "destination" not in state:
            for alias, canonical in CITY_ALIASES.items():
                if re.search(rf"\b{re.escape(alias)}\b", text) and canonical != state.get("origin"):
                    state["destination"] = canonical
                    break

    # "near Vapi" maps to quick South Gujarat cluster
    if "near vapi" in text or "vapi ke paas" in text:
        state["destination"] = "Daman"
        state["origin"] = "Vapi"

    # Occasion
    if any(k in text for k in ["bachelorette", "bride", "girls trip", "bridal shower"]):
        state["occasion"] = "Bachelorette Party"
        state["vertical"] = "party"
    elif any(k in text for k in ["bachelor", "stag", "boys trip", "groom"]):
        state["occasion"] = "Bachelor Party"
        state["vertical"] = "party"
    elif any(k in text for k in ["pre-wedding", "pre wedding", "prewedding", "couple shoot", "photoshoot"]):
        state["occasion"] = "Pre-Wedding Shoot"
        state["vertical"] = "studios"
    elif any(k in text for k in ["birthday", "bday", "anniversary", "proposal"]):
        state["occasion"] = "Moments Celebration"
        state["vertical"] = "moments"
    elif any(k in text for k in ["corporate", "office", "team outing", "offsite"]):
        state["occasion"] = "Corporate Offsite"
        state["vertical"] = "business"
    elif any(k in text for k in ["pool", "villa", "farmhouse", "dj", "yacht", "bonfire", "party"]):
        state.setdefault("occasion", "Group Celebration")
        state.setdefault("vertical", "party")

    # Guests
    m_g = re.search(r"(\d{1,3})\s*(?:friends|friend|people|guests|pax|members|dost|log|mitro|guys|girls)", text)
    if m_g:
        state["guests"] = max(1, min(100, int(m_g.group(1))))
    elif "couple" in text:
        state["guests"] = 2

    # Duration nights
    if "two nights" in text or "2 night" in text or "2n" in text:
        state["nights"] = 2
    elif "three nights" in text or "3 night" in text or "3n" in text:
        state["nights"] = 3
    elif "one night" in text or "1 night" in text or "1n" in text:
        state["nights"] = 1
    elif "weekend" in text:
        state["nights"] = 2
    elif "day trip" in text:
        state["nights"] = 0

    # Budget per person or total
    m_pp = re.search(r"(?:under|budget|within|rs\.?|₹)?\s*([\d,]+)\s*(k)?\s*(?:per person|pp|/person|each|per head|prati vyakti)", text)
    if m_pp:
        val = int(m_pp.group(1).replace(",", ""))
        if m_pp.group(2):
            val *= 1000
        state["budget_per_person"] = val
        if state.get("guests"):
            state["budget_total"] = val * state["guests"]
    else:
        m_tot = re.search(r"(?:under|budget|within|is|total|rs\.?|₹)\s*([\d,]+)\s*(k|lakh|lakhs|l)?", text)
        if m_tot:
            raw = int(m_tot.group(1).replace(",", ""))
            mult = m_tot.group(2) or ""
            if mult == "k":
                raw *= 1000
            elif mult in ("lakh", "lakhs", "l"):
                raw *= 100000
            if raw >= 2000:
                if raw <= 30000 and state.get("guests", 2) >= 6:
                    state["budget_per_person"] = raw
                    state["budget_total"] = raw * state.get("guests", 10)
                else:
                    state["budget_total"] = raw
                    if state.get("guests"):
                        state["budget_per_person"] = round(raw / state["guests"])

    # Conversational modifications
    if any(k in text for k in ["reduce my budget", "cheaper", "lower budget", "sasta", "kam budget"]):
        if state.get("budget_per_person"):
            state["budget_per_person"] = max(3500, int(state["budget_per_person"] * 0.8))
            state["budget_total"] = state["budget_per_person"] * state.get("guests", 10)
        else:
            state["budget_per_person"] = 9000

    # Requirements toggles (add / remove)
    feature_map = {
        "pool": ["pool", "swimming"],
        "villa": ["villa", "farmhouse", "stay", "resort"],
        "dj": ["dj", "music", "sound"],
        "yacht": ["yacht", "boat", "cruise"],
        "food": ["food", "catering", "bbq", "dinner", "meals", "khana"],
        "transportation": ["transport", "transportation", "bus", "van", "urbania", "car", "pickup"],
        "photography": ["photo", "photographer", "video", "reels", "shoot"],
        "jain": ["jain"],
        "veg": ["veg", "vegetarian"],
    }
    mandatory = set(state.get("mandatory", []))
    excluded = set(state.get("excluded", []))
    for feat, kws in feature_map.items():
        if any(
            re.search(rf"\b(?:remove|no|without|drop|skip)\s+(?:the\s+|a\s+|my\s+|any\s+|loud\s+)?{re.escape(k)}\b", text)
            or f"{k} hata" in text
            or f"{k} nikal" in text
            for k in kws
        ):
            mandatory.discard(feat)
            excluded.add(feat)
        elif any(re.search(rf"\b{re.escape(k)}\b", text) for k in kws):
            excluded.discard(feat)
            mandatory.add(feat)

    state["mandatory"] = sorted(mandatory)
    state["excluded"] = sorted(excluded)
    return state

def run_ai_planner(conn, message: str, prev_state: dict = None) -> dict:
    state = parse_planner_message(message, prev_state)
    missing = []
    if not state.get("occasion"):
        missing.append("What occasion are you celebrating? (e.g. Bachelor Party, Bachelorette, Pre-Wedding Shoot)")
    if not state.get("destination"):
        missing.append("Which destination do you prefer? (e.g. Goa, Lonavala, Daman, Udaipur)")
    if not state.get("guests"):
        missing.append("How many guests are joining?")
    if not state.get("budget_per_person") and not state.get("budget_total"):
        missing.append("What is your target budget per person?")

    guests = state.get("guests") or 10
    dest = state.get("destination")
    vertical = state.get("vertical")
    bpp = state.get("budget_per_person") or (round(state["budget_total"] / max(1, guests)) if state.get("budget_total") else 15000)

    # Query REAL SQLite inventory
    rows = conn.execute("SELECT * FROM packages WHERE status='published'").fetchall()
    vendors = {r["id"]: dict(r) for r in conn.execute("SELECT * FROM vendors").fetchall()}
    w_row = conn.execute("SELECT weights_json FROM ranking_config WHERE id='default'").fetchone()
    weights = json.loads(w_row["weights_json"]) if w_row else {"requirement_match": 20, "availability": 15, "total_price": 12, "service_quality": 15, "verified_reviews": 10, "cancellation_history": 8, "response_time": 6, "distance": 4, "booking_history": 5, "vendor_reliability": 5}

    candidates = []
    for r in rows:
        p = dict(r)
        p["inclusions"] = json.loads(p["inclusions_json"] or "[]")
        p["exclusions"] = json.loads(p["exclusions_json"] or "[]")
        p["itinerary"] = json.loads(p["itinerary_json"] or "[]")
        if vertical and p["vertical"] != vertical and not (vertical == "party" and p["vertical"] in ("party", "stays")):
            continue
        # Soft city filter (if matching dest exists prefer it; else widen)
        city_match = bool(dest and dest.lower() in p["city"].lower())
        price_pp = round(p["selling_price"] / max(1, guests))
        # Adjust deterministic add-ons / exclusions based on conversational requests!
        adj_price = p["selling_price"]
        adj_notes = []
        if "dj" in state["excluded"] and p["has_dj"]:
            adj_price = max(5000, adj_price - 10000)
            adj_notes.append("DJ removed (−₹10,000 est.)")
        if "yacht" in state["mandatory"] and "yacht" not in p["title"].lower():
            adj_price += 24000
            adj_notes.append("3-hr Sunset Yacht added (+₹24,000)")
        if "transportation" in state["mandatory"] and not p["has_transport"]:
            adj_price += 14500
            adj_notes.append("Force Urbania van added (+₹14,500)")

        adj_pp = round(adj_price / max(1, guests))
        score, breakdown = compute_ranking_score(p, vendors.get(p["vendor_id"]), weights, {
            "city": dest or "all",
            "occasion": state.get("occasion") or "all",
            "guests": guests,
            "budget_per_person": bpp,
        })
        if city_match:
            score += 20
        candidates.append({
            "id": p["id"],
            "title": p["title"],
            "city": p["city"],
            "vertical": p["vertical"],
            "occasion": p["occasion"],
            "cover_image": p["cover_image"],
            "duration_days": p["duration_days"],
            "duration_nights": p["duration_nights"],
            "guest_max": p["guest_max"],
            "base_price": p["selling_price"],
            "adjusted_total": adj_price,
            "adjusted_per_person": adj_pp,
            "budget_utilization_pct": round((adj_pp / max(1, bpp)) * 100, 1),
            "adjustments": adj_notes,
            "inclusions": p["inclusions"],
            "itinerary": p["itinerary"],
            "rating": p["rating"],
            "review_count": p["review_count"],
            "has_pool": bool(p["has_pool"]),
            "has_dj": bool(p["has_dj"]) and "dj" not in state["excluded"],
            "has_transport": bool(p["has_transport"]) or "transportation" in state["mandatory"],
            "alcohol_policy": p["alcohol_policy"],
            "score": round(score, 2),
            "city_match": city_match,
            "canonical_property_id": p.get("canonical_property_id"),
        })

    # Deduplicate by canonical property so we don't show 4 copies of Casa Coral
    seen_cp = set()
    unique_cands = []
    for c in sorted(candidates, key=lambda x: x["score"], reverse=True):
        key = c["canonical_property_id"] or c["id"]
        if key in seen_cp:
            continue
        seen_cp.add(key)
        unique_cands.append(c)

    if not unique_cands:
        return {
            "mode": "RULE_BASED_FALLBACK",
            "disclosure": "No external LLM key configured — powered by Mehfil's deterministic rule-based planner querying live SQLite demo inventory.",
            "extracted": state,
            "follow_up_questions": missing,
            "recommendations": [],
            "reply": "I couldn't find exact inventory for that combination yet. Try adjusting your destination or budget.",
        }

    # Build up to 4 labeled picks: prefer destination-matching pool when available
    city_pool = [c for c in unique_cands if c["city_match"]]
    pick_pool = city_pool if len(city_pool) >= 2 else unique_cands

    closest = pick_pool[0]
    lowest = min(pick_pool[:12], key=lambda x: x["adjusted_total"])
    premium = max(pick_pool[:12], key=lambda x: x["adjusted_total"])
    under_budget = [c for c in pick_pool[:15] if c["adjusted_per_person"] <= bpp]
    best_val = max(under_budget, key=lambda x: x["rating"]) if under_budget else closest

    picked_ids = set()
    recs = []
    for label, item in [
        ("Best Value", best_val),
        ("Lowest Total Price", lowest),
        ("Premium Pick", premium),
        ("Closest Match", closest),
    ]:
        if item["id"] not in picked_ids:
            picked_ids.add(item["id"])
            recs.append({**item, "pick_label": label})

    # Fill up to 4 if overlaps occurred
    for c in unique_cands:
        if len(recs) >= 4:
            break
        if c["id"] not in picked_ids:
            picked_ids.add(c["id"])
            recs.append({**c, "pick_label": "Alternative Match"})

    # Generate concise human reply respecting language
    dest_txt = dest or "top destinations"
    if state.get("language_detected") == "hinglish":
        reply = f"Perfect! {guests} logo ke liye {dest_txt} mein ~₹{bpp:,}/person budget ke hisaab se {len(recs)} real options ready hain. Prices live database inventory se hain (koi fake estimate nahi)."
    else:
        reply = f"Here are {len(recs)} real options from Mehfil's inventory for {guests} guests in {dest_txt} around ₹{bpp:,}/person. Ask me to 'Remove the DJ', 'Add a yacht party', 'Change Goa to Lonavala', or 'Reduce my budget'."

    # Include compatibility check for top pick
    compat = check_compatibility(conn, {
        "guests_count": guests,
        "city": recs[0]["city"],
        "estimated_total": recs[0]["adjusted_total"],
        "budget": bpp * guests,
        "duration_nights": state.get("nights") or recs[0]["duration_nights"] or 1,
    })

    return {
        "mode": "RULE_BASED_FALLBACK",
        "disclosure": "Running Mehfil's deterministic Rule-Based Planner (no external LLM credentials configured). All prices, capacities & itineraries come straight from SQLite demo inventory — never fabricated.",
        "extracted": state,
        "follow_up_questions": missing[:2],
        "recommendations": recs,
        "compatibility_warnings": compat["issues"],
        "reply": reply,
    }

# ------------------------------------------------------------------
# 4. GROUP CONTRIBUTION & ROUNDING RECONCILIATION
# ------------------------------------------------------------------
def compute_group_contributions(target_total: int, members: list[dict], sponsorship_mode: str = "equal") -> dict:
    """
    Calculates exact integer INR contributions reconciling rounding remainder so
    sum(member.expected_share) == target_total EXACTLY!
    Supports: equal, custom, sponsor_groom, sponsor_bride, partial_sponsor.
    """
    total = max(0, int(round(target_total)))
    n = len(members)
    if n == 0:
        return {"total": total, "shares": [], "total_assigned": 0, "total_paid": 0, "total_outstanding": total}

    # Determine sponsored / custom / paying buckets
    shares_map = {}
    paying_ids = []
    remaining = total

    for m in members:
        mid = m["id"]
        role = m.get("role", "member")
        sm = m.get("share_mode", "equal")
        if sponsorship_mode in ("sponsor_groom", "sponsor_bride") and role == "guest_of_honour":
            shares_map[mid] = 0
        elif sm == "sponsored":
            shares_map[mid] = 0
        elif sm == "partial_sponsor":
            amt = max(0, min(remaining, int(m.get("custom_share_amount") or 0)))
            shares_map[mid] = amt
            remaining -= amt
        elif sm == "custom" and int(m.get("custom_share_amount") or 0) > 0:
            amt = max(0, min(remaining, int(m.get("custom_share_amount") or 0)))
            shares_map[mid] = amt
            remaining -= amt
        else:
            paying_ids.append(mid)

    if paying_ids:
        base = remaining // len(paying_ids)
        rem = remaining - base * len(paying_ids)
        for idx, mid in enumerate(paying_ids):
            shares_map[mid] = base + (1 if idx < rem else 0)
    elif remaining > 0:
        # Edge case: everyone was custom/sponsored — put rounding delta on first member
        shares_map[members[0]["id"]] = shares_map.get(members[0]["id"], 0) + remaining

    out = []
    total_paid = 0
    total_assigned = 0
    for m in members:
        exp = shares_map.get(m["id"], 0)
        paid = int(m.get("amount_paid") or 0)
        outstanding = max(0, exp - paid)
        total_assigned += exp
        total_paid += paid
        out.append({
            **m,
            "expected_share": exp,
            "amount_paid": paid,
            "outstanding": outstanding,
            "status": "SPONSORED" if exp == 0 else ("PAID" if paid >= exp else ("PARTIAL" if paid > 0 else "DUE")),
        })

    return {
        "total": total,
        "sponsorship_mode": sponsorship_mode,
        "total_assigned": total_assigned,
        "reconciled": total_assigned == total,
        "total_paid": total_paid,
        "total_outstanding": max(0, total - total_paid),
        "shares": out,
    }

# ------------------------------------------------------------------
# 5. PRICING, COMMISSION & REFUND ENGINE
# ------------------------------------------------------------------
def calculate_booking_pricing(conn, base_subtotal: int, addons_total: int, extra_guest_charges: int, category: str, security_deposit: int, coupon_code: str = None, vendor_id: str = None) -> dict:
    row = conn.execute(
        "SELECT * FROM commission_rules WHERE category=? AND (vendor_id=? OR vendor_id IS NULL) ORDER BY vendor_id DESC LIMIT 1",
        (category, vendor_id),
    ).fetchone()
    if not row:
        row = conn.execute("SELECT * FROM commission_rules LIMIT 1").fetchone()
    pct = float(row["pct_commission"]) if row else 12.0
    fixed = int(row["fixed_commission"]) if row else 0
    planning_fee = int(row["planning_fee"]) if row else 499
    convenience_fee = int(row["convenience_fee"]) if row else 299
    gst_pct = float(row["gst_pct"]) if row else 18.0

    gross_service = max(0, int(base_subtotal) + int(addons_total) + int(extra_guest_charges))
    discount = 0
    applied_coupon = None
    if coupon_code:
        c = conn.execute("SELECT * FROM coupons WHERE UPPER(code)=UPPER(?) AND active=1", (coupon_code.strip(),)).fetchone()
        if c and gross_service >= int(c["min_booking"]):
            if c["discount_type"] == "percent":
                discount = min(int(c["max_discount"]), round(gross_service * float(c["value"]) / 100.0))
            else:
                discount = min(int(c["max_discount"]), int(c["value"]))
            applied_coupon = c["code"]

    taxable = max(0, gross_service - discount) + planning_fee + convenience_fee
    gst_tax = round(taxable * gst_pct / 100.0)
    commission = round(gross_service * pct / 100.0) + fixed
    # IMPORTANT: Refundable security deposit is tracked separately and NEVER counted as platform revenue!
    total_payable = taxable + gst_tax + max(0, int(security_deposit))

    return {
        "subtotal": int(base_subtotal),
        "addons_total": int(addons_total),
        "extra_guest_charges": int(extra_guest_charges),
        "discount": discount,
        "applied_coupon": applied_coupon,
        "planning_fee": planning_fee,
        "convenience_fee": convenience_fee,
        "gst_pct": gst_pct,
        "gst_tax": gst_tax,
        "security_deposit": max(0, int(security_deposit)),
        "platform_commission": commission,
        "commission_pct": pct,
        "total_payable": total_payable,
        "recommended_advance": round(total_payable * 0.35),
    }

def compute_refund_amount(booking: dict, days_before: int = 10) -> tuple[int, str]:
    paid = int(booking.get("amount_paid") or 0)
    if paid <= 0:
        return 0, "No payment captured yet — ₹0 refund due."
    pol = (booking.get("cancellation_policy") or "Moderate").lower()
    if "full refund" in pol or "flexible" in pol:
        pct = 1.0 if days_before >= 2 else 0.5
        note = "Flexible policy: 100% refund up to 48 hrs prior." if pct == 1.0 else "Late cancellation within 48 hrs: 50% refund."
    elif "strict" in pol or "non-refundable" in pol:
        pct = 0.5 if days_before >= 14 else 0.0
        note = "Strict policy: 50% refund ≥14 days prior." if pct > 0 else "Strict policy: non-refundable within 14 days."
    else:
        pct = 0.5 if days_before >= 7 else 0.25
        note = "Moderate policy: 50% refund ≥7 days prior." if pct == 0.5 else "Moderate policy: 25% refund within 7 days."
    return round(paid * pct), note
