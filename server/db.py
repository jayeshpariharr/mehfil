"""
Mehfil Relational Database Schema & Core Helpers (SQLite + WAL + Foreign Keys)
"""
import sqlite3
import os
import json
import hashlib
import secrets
import datetime

DB_PATH = os.environ.get(
    "MEHFIL_DB_PATH",
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "mehfil.db"),
)

def get_conn():
    conn = sqlite3.connect(DB_PATH, timeout=20.0, isolation_level=None)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL;")
    conn.execute("PRAGMA foreign_keys=ON;")
    conn.execute("PRAGMA busy_timeout=10000;")
    return conn

def now_iso():
    return datetime.datetime.utcnow().replace(microsecond=0).isoformat() + "Z"

def hash_password(password: str, salt: str = None) -> str:
    if not salt:
        salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 120000)
    return f"{salt}${dk.hex()}"

def verify_password(password: str, stored: str) -> bool:
    try:
        salt, hex_hash = stored.split("$", 1)
        check = hash_password(password, salt).split("$", 1)[1]
        return secrets.compare_digest(check, hex_hash)
    except Exception:
        return False

def init_schema(conn=None):
    close_after = False
    if conn is None:
        conn = get_conn()
        close_after = True

    conn.executescript("""
    CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT DEFAULT '',
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('customer','partner','organiser','coordinator','business','admin')),
        avatar TEXT DEFAULT '',
        city TEXT DEFAULT 'Ahmedabad',
        is_demo INTEGER DEFAULT 1,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
        token TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        role TEXT NOT NULL,
        created_at TEXT NOT NULL,
        expires_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS roles_permissions (
        role TEXT NOT NULL,
        permission TEXT NOT NULL,
        allowed INTEGER NOT NULL DEFAULT 1,
        PRIMARY KEY (role, permission)
    );

    CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        parent_vertical TEXT NOT NULL,
        description TEXT DEFAULT '',
        icon TEXT DEFAULT 'Sparkles',
        active INTEGER DEFAULT 1,
        launch_priority INTEGER DEFAULT 1,
        sort_order INTEGER DEFAULT 0,
        config_json TEXT DEFAULT '{}'
    );

    CREATE TABLE IF NOT EXISTS destinations (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        state_or_country TEXT NOT NULL,
        region TEXT NOT NULL,
        is_international INTEGER DEFAULT 0,
        tagline TEXT DEFAULT '',
        description TEXT DEFAULT '',
        hero_image TEXT DEFAULT '',
        status TEXT NOT NULL DEFAULT 'Active',
        seasonality TEXT DEFAULT '',
        travel_options TEXT DEFAULT '',
        local_restrictions TEXT DEFAULT '',
        policies TEXT DEFAULT '',
        popular_for_json TEXT DEFAULT '[]',
        suggested_itineraries_json TEXT DEFAULT '[]',
        avg_budget_per_person INTEGER DEFAULT 12000,
        starting_price INTEGER DEFAULT 4999
    );

    CREATE TABLE IF NOT EXISTS vendors (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        business_name TEXT NOT NULL,
        owner_name TEXT NOT NULL,
        category TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT DEFAULT '',
        phone TEXT DEFAULT '',
        email TEXT DEFAULT '',
        avatar TEXT DEFAULT '',
        cover_image TEXT DEFAULT '',
        bio TEXT DEFAULT '',
        tagline TEXT DEFAULT '',
        verification_status TEXT NOT NULL DEFAULT 'pending',
        verified_badge INTEGER DEFAULT 0,
        rating REAL DEFAULT 4.6,
        review_count INTEGER DEFAULT 0,
        completed_bookings INTEGER DEFAULT 0,
        cancellation_rate REAL DEFAULT 1.5,
        response_time_mins INTEGER DEFAULT 35,
        experience_years INTEGER DEFAULT 4,
        service_radius_km INTEGER DEFAULT 60,
        commission_pct REAL DEFAULT 12.0,
        sponsored INTEGER DEFAULT 0,
        onboarding_details_json TEXT DEFAULT '{}',
        portfolio_json TEXT DEFAULT '[]',
        is_demo INTEGER DEFAULT 1,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS organisers (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        company_name TEXT NOT NULL,
        owner_name TEXT NOT NULL,
        city TEXT NOT NULL,
        email TEXT DEFAULT '',
        phone TEXT DEFAULT '',
        verified INTEGER DEFAULT 1,
        commission_pct REAL DEFAULT 10.0,
        portfolio_json TEXT DEFAULT '[]',
        bio TEXT DEFAULT '',
        rating REAL DEFAULT 4.8,
        completed_events INTEGER DEFAULT 0,
        is_demo INTEGER DEFAULT 1,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS organiser_private_suppliers (
        id TEXT PRIMARY KEY,
        organiser_id TEXT NOT NULL REFERENCES organisers(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        city TEXT NOT NULL,
        contact TEXT DEFAULT '',
        purchase_rate INTEGER NOT NULL,
        unit TEXT DEFAULT 'per event',
        notes TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS coordinators (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        organiser_id TEXT,
        name TEXT NOT NULL,
        phone TEXT DEFAULT '',
        email TEXT DEFAULT '',
        city TEXT NOT NULL,
        active INTEGER DEFAULT 1,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS properties (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        property_type TEXT NOT NULL,
        destination_id TEXT,
        city TEXT NOT NULL,
        address TEXT DEFAULT '',
        lat REAL DEFAULT 0,
        lng REAL DEFAULT 0,
        bedrooms INTEGER DEFAULT 3,
        bathrooms INTEGER DEFAULT 3,
        beds INTEGER DEFAULT 6,
        max_guests INTEGER DEFAULT 12,
        has_pool INTEGER DEFAULT 0,
        parking INTEGER DEFAULT 1,
        noise_curfew_time TEXT DEFAULT '22:00',
        loud_music_allowed INTEGER DEFAULT 1,
        event_permissions TEXT DEFAULT 'Private gatherings permitted',
        amenities_json TEXT DEFAULT '[]',
        house_rules_json TEXT DEFAULT '[]',
        security_deposit INTEGER DEFAULT 10000,
        weekday_price INTEGER DEFAULT 18000,
        weekend_price INTEGER DEFAULT 28000,
        check_in TEXT DEFAULT '14:00',
        check_out TEXT DEFAULT '11:00',
        cover_image TEXT DEFAULT '',
        gallery_json TEXT DEFAULT '[]',
        rating REAL DEFAULT 4.7,
        review_count INTEGER DEFAULT 0,
        owner_vendor_id TEXT,
        is_demo INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS services (
        id TEXT PRIMARY KEY,
        vendor_id TEXT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
        category TEXT NOT NULL,
        name TEXT NOT NULL,
        city TEXT NOT NULL,
        destination_id TEXT,
        description TEXT DEFAULT '',
        price INTEGER NOT NULL,
        pricing_unit TEXT DEFAULT 'per event',
        min_guests INTEGER DEFAULT 1,
        max_guests INTEGER DEFAULT 50,
        duration_hours REAL DEFAULT 4,
        setup_hours REAL DEFAULT 1,
        teardown_hours REAL DEFAULT 1,
        food_prefs_json TEXT DEFAULT '[]',
        music_genres_json TEXT DEFAULT '[]',
        equipment_json TEXT DEFAULT '[]',
        travel_charge_per_km INTEGER DEFAULT 0,
        included_km INTEGER DEFAULT 20,
        requires_loud_music INTEGER DEFAULT 0,
        weather_dependent INTEGER DEFAULT 0,
        image TEXT DEFAULT '',
        gallery_json TEXT DEFAULT '[]',
        specs_json TEXT DEFAULT '{}',
        available_slots_json TEXT DEFAULT '["Morning","Afternoon","Evening","Full Day"]',
        status TEXT DEFAULT 'active',
        is_demo INTEGER DEFAULT 1,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS packages (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE,
        canonical_property_id TEXT,
        title TEXT NOT NULL,
        tagline TEXT DEFAULT '',
        description TEXT DEFAULT '',
        vertical TEXT NOT NULL,
        category TEXT NOT NULL,
        occasion TEXT NOT NULL,
        vendor_id TEXT,
        organiser_id TEXT,
        is_organiser_package INTEGER DEFAULT 0,
        supplier_purchase_cost INTEGER DEFAULT 0,
        selling_price INTEGER NOT NULL,
        per_person_price INTEGER NOT NULL,
        duration_days INTEGER DEFAULT 1,
        duration_nights INTEGER DEFAULT 0,
        duration_hours REAL DEFAULT 6,
        guest_min INTEGER DEFAULT 2,
        guest_max INTEGER DEFAULT 12,
        destination_id TEXT,
        city TEXT NOT NULL,
        location_label TEXT DEFAULT '',
        cover_image TEXT DEFAULT '',
        gallery_json TEXT DEFAULT '[]',
        video_preview_url TEXT DEFAULT '',
        moods_json TEXT DEFAULT '[]',
        concept_slug TEXT DEFAULT '',
        inclusions_json TEXT DEFAULT '[]',
        exclusions_json TEXT DEFAULT '[]',
        itinerary_json TEXT DEFAULT '[]',
        food_menu_json TEXT DEFAULT '[]',
        room_config_json TEXT DEFAULT '{}',
        upgrades_json TEXT DEFAULT '[]',
        faqs_json TEXT DEFAULT '[]',
        cancellation_policy TEXT DEFAULT 'Moderate',
        cancellation_flexibility TEXT DEFAULT 'Moderate',
        security_deposit INTEGER DEFAULT 0,
        instant_confirmation INTEGER DEFAULT 0,
        customizable INTEGER DEFAULT 1,
        has_pool INTEGER DEFAULT 0,
        has_dj INTEGER DEFAULT 0,
        has_photography INTEGER DEFAULT 0,
        has_transport INTEGER DEFAULT 0,
        food_prefs_json TEXT DEFAULT '[]',
        accessibility_json TEXT DEFAULT '[]',
        house_rules_json TEXT DEFAULT '[]',
        music_restriction TEXT DEFAULT '',
        alcohol_policy TEXT DEFAULT '',
        rating REAL DEFAULT 4.7,
        review_count INTEGER DEFAULT 0,
        bookings_count INTEGER DEFAULT 0,
        sponsored INTEGER DEFAULT 0,
        availability_status TEXT DEFAULT 'Available',
        specs_json TEXT DEFAULT '{}',
        is_demo INTEGER DEFAULT 1,
        status TEXT DEFAULT 'published',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS package_items (
        id TEXT PRIMARY KEY,
        package_id TEXT NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
        service_id TEXT,
        property_id TEXT,
        item_type TEXT NOT NULL,
        label TEXT NOT NULL,
        quantity INTEGER DEFAULT 1,
        supplier_cost INTEGER DEFAULT 0,
        customer_price INTEGER DEFAULT 0,
        included INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS availability_slots (
        id TEXT PRIMARY KEY,
        resource_type TEXT NOT NULL,
        resource_id TEXT NOT NULL,
        event_date TEXT NOT NULL,
        slot_label TEXT NOT NULL DEFAULT 'Full Day',
        capacity INTEGER NOT NULL DEFAULT 1,
        booked_count INTEGER NOT NULL DEFAULT 0,
        hold_count INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'open',
        UNIQUE(resource_type, resource_id, event_date, slot_label)
    );

    CREATE TABLE IF NOT EXISTS inventory_holds (
        id TEXT PRIMARY KEY,
        token TEXT UNIQUE NOT NULL,
        resource_type TEXT NOT NULL,
        resource_id TEXT NOT NULL,
        event_date TEXT NOT NULL,
        slot_label TEXT NOT NULL,
        user_id TEXT,
        quantity INTEGER DEFAULT 1,
        expires_at TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'active',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pricing_rules (
        id TEXT PRIMARY KEY,
        rule_type TEXT NOT NULL,
        target_id TEXT DEFAULT '*',
        label TEXT NOT NULL,
        weekday_multiplier REAL DEFAULT 1.0,
        weekend_multiplier REAL DEFAULT 1.2,
        peak_multiplier REAL DEFAULT 1.35,
        min_guests INTEGER DEFAULT 2,
        extra_guest_price INTEGER DEFAULT 1500,
        active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS ranking_config (
        id TEXT PRIMARY KEY,
        weights_json TEXT NOT NULL,
        updated_by TEXT,
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS commission_rules (
        id TEXT PRIMARY KEY,
        category TEXT NOT NULL,
        vendor_id TEXT,
        pct_commission REAL NOT NULL DEFAULT 12.0,
        fixed_commission INTEGER NOT NULL DEFAULT 0,
        planning_fee INTEGER NOT NULL DEFAULT 499,
        convenience_fee INTEGER NOT NULL DEFAULT 299,
        gst_pct REAL NOT NULL DEFAULT 18.0,
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS wishlists (
        user_id TEXT NOT NULL,
        item_type TEXT NOT NULL DEFAULT 'package',
        item_id TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (user_id, item_type, item_id)
    );

    CREATE TABLE IF NOT EXISTS recently_viewed (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        item_type TEXT NOT NULL DEFAULT 'package',
        item_id TEXT NOT NULL,
        viewed_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS custom_plans (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        title TEXT NOT NULL,
        draft_json TEXT NOT NULL,
        total_price INTEGER DEFAULT 0,
        per_person_price INTEGER DEFAULT 0,
        compatibility_json TEXT DEFAULT '{}',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS quotations (
        id TEXT PRIMARY KEY,
        customer_id TEXT NOT NULL,
        customer_name TEXT DEFAULT '',
        occasion TEXT NOT NULL,
        destination TEXT NOT NULL,
        event_date TEXT NOT NULL,
        guest_count INTEGER NOT NULL,
        budget_total INTEGER DEFAULT 0,
        budget_per_person INTEGER DEFAULT 0,
        required_services_json TEXT DEFAULT '[]',
        special_requirements TEXT DEFAULT '',
        reference_image_url TEXT DEFAULT '',
        status TEXT NOT NULL DEFAULT 'OPEN',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS quotation_responses (
        id TEXT PRIMARY KEY,
        quotation_id TEXT NOT NULL REFERENCES quotations(id) ON DELETE CASCADE,
        organiser_id TEXT,
        vendor_id TEXT,
        provider_name TEXT NOT NULL,
        version INTEGER NOT NULL DEFAULT 1,
        total_price INTEGER NOT NULL,
        per_person_price INTEGER NOT NULL,
        breakdown_json TEXT DEFAULT '[]',
        alternatives_json TEXT DEFAULT '[]',
        notes TEXT DEFAULT '',
        valid_until TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'SUBMITTED',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY,
        booking_code TEXT UNIQUE NOT NULL,
        customer_id TEXT NOT NULL,
        customer_name TEXT DEFAULT '',
        customer_email TEXT DEFAULT '',
        customer_phone TEXT DEFAULT '',
        package_id TEXT,
        organiser_id TEXT,
        coordinator_id TEXT,
        source_type TEXT NOT NULL DEFAULT 'package',
        title TEXT NOT NULL,
        occasion TEXT DEFAULT '',
        destination TEXT DEFAULT '',
        city TEXT DEFAULT '',
        event_date TEXT NOT NULL,
        end_date TEXT DEFAULT '',
        slot_label TEXT DEFAULT 'Full Day',
        guests_count INTEGER DEFAULT 2,
        status TEXT NOT NULL DEFAULT 'ENQUIRY',
        subtotal INTEGER DEFAULT 0,
        extra_guest_charges INTEGER DEFAULT 0,
        addons_total INTEGER DEFAULT 0,
        planning_fee INTEGER DEFAULT 0,
        convenience_fee INTEGER DEFAULT 0,
        platform_commission INTEGER DEFAULT 0,
        supplier_cost_total INTEGER DEFAULT 0,
        discount INTEGER DEFAULT 0,
        gst_tax INTEGER DEFAULT 0,
        security_deposit INTEGER DEFAULT 0,
        total_payable INTEGER DEFAULT 0,
        amount_paid INTEGER DEFAULT 0,
        refund_amount INTEGER DEFAULT 0,
        payment_status TEXT DEFAULT 'UNPAID',
        idempotency_key TEXT UNIQUE,
        hold_token TEXT,
        special_requests TEXT DEFAULT '',
        cancellation_policy TEXT DEFAULT 'Moderate',
        cancellation_reason TEXT DEFAULT '',
        custom_snapshot_json TEXT DEFAULT '{}',
        timeline_json TEXT DEFAULT '[]',
        memories_status TEXT DEFAULT 'Pending Shoot',
        memories_share_token TEXT,
        memories_share_expires_at TEXT,
        cover_image TEXT DEFAULT '',
        is_demo INTEGER DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS booking_vendor_orders (
        id TEXT PRIMARY KEY,
        booking_id TEXT NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        vendor_id TEXT,
        service_id TEXT,
        property_id TEXT,
        provider_name TEXT DEFAULT '',
        role_label TEXT NOT NULL,
        amount INTEGER DEFAULT 0,
        supplier_rate INTEGER DEFAULT 0,
        status TEXT DEFAULT 'PENDING',
        arrival_status TEXT DEFAULT 'SCHEDULED',
        arrived_at TEXT,
        proof_url TEXT DEFAULT '',
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS payments (
        id TEXT PRIMARY KEY,
        booking_id TEXT NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        user_id TEXT,
        group_member_id TEXT,
        amount INTEGER NOT NULL,
        payment_type TEXT NOT NULL DEFAULT 'ADVANCE',
        method TEXT NOT NULL DEFAULT 'UPI_SANDBOX',
        status TEXT NOT NULL DEFAULT 'SANDBOX_AUTHORIZED',
        idempotency_key TEXT UNIQUE,
        sandbox_ref TEXT DEFAULT '',
        note TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS refunds (
        id TEXT PRIMARY KEY,
        booking_id TEXT NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        payment_id TEXT,
        amount INTEGER NOT NULL,
        reason TEXT DEFAULT '',
        status TEXT NOT NULL DEFAULT 'PENDING',
        processed_by TEXT,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settlements (
        id TEXT PRIMARY KEY,
        booking_id TEXT NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        vendor_id TEXT,
        gross_amount INTEGER DEFAULT 0,
        commission_amount INTEGER DEFAULT 0,
        net_payable INTEGER DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'PENDING',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS groups (
        id TEXT PRIMARY KEY,
        owner_id TEXT NOT NULL,
        name TEXT NOT NULL,
        occasion TEXT NOT NULL,
        destination TEXT NOT NULL,
        event_date TEXT NOT NULL,
        invite_code TEXT UNIQUE NOT NULL,
        surprise_mode INTEGER DEFAULT 0,
        hidden_from_member_ids_json TEXT DEFAULT '[]',
        target_package_id TEXT,
        target_total_amount INTEGER DEFAULT 0,
        sponsorship_mode TEXT DEFAULT 'equal',
        description TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS group_members (
        id TEXT PRIMARY KEY,
        group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
        user_id TEXT,
        name TEXT NOT NULL,
        email TEXT DEFAULT '',
        role TEXT NOT NULL DEFAULT 'member',
        rsvp_status TEXT DEFAULT 'GOING',
        budget_pref INTEGER DEFAULT 12000,
        share_mode TEXT DEFAULT 'equal',
        custom_share_amount INTEGER DEFAULT 0,
        amount_paid INTEGER DEFAULT 0,
        joined_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS group_items (
        id TEXT PRIMARY KEY,
        group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
        item_type TEXT NOT NULL DEFAULT 'package',
        item_id TEXT NOT NULL,
        title TEXT NOT NULL,
        image TEXT DEFAULT '',
        price INTEGER DEFAULT 0,
        hidden_in_surprise INTEGER DEFAULT 0,
        added_by TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS group_polls (
        id TEXT PRIMARY KEY,
        group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
        question TEXT NOT NULL,
        poll_type TEXT DEFAULT 'activity',
        options_json TEXT NOT NULL,
        hidden_in_surprise INTEGER DEFAULT 0,
        created_by TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS group_votes (
        poll_id TEXT NOT NULL REFERENCES group_polls(id) ON DELETE CASCADE,
        member_id TEXT NOT NULL,
        option_id TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (poll_id, member_id)
    );

    CREATE TABLE IF NOT EXISTS group_announcements (
        id TEXT PRIMARY KEY,
        group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
        author_name TEXT NOT NULL,
        message TEXT NOT NULL,
        hidden_in_surprise INTEGER DEFAULT 0,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reels (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        caption TEXT DEFAULT '',
        category TEXT NOT NULL,
        video_url TEXT DEFAULT '',
        poster_image TEXT NOT NULL,
        vendor_id TEXT,
        package_id TEXT,
        property_id TEXT,
        location TEXT NOT NULL,
        price_label TEXT DEFAULT '',
        likes_count INTEGER DEFAULT 0,
        saves_count INTEGER DEFAULT 0,
        moderation_status TEXT DEFAULT 'approved',
        consent_verified INTEGER DEFAULT 1,
        is_demo INTEGER DEFAULT 1,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS vendor_follows (
        user_id TEXT NOT NULL,
        vendor_id TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (user_id, vendor_id)
    );

    CREATE TABLE IF NOT EXISTS saved_reels (
        user_id TEXT NOT NULL,
        reel_id TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (user_id, reel_id)
    );

    CREATE TABLE IF NOT EXISTS reviews (
        id TEXT PRIMARY KEY,
        target_type TEXT NOT NULL,
        target_id TEXT NOT NULL,
        booking_id TEXT,
        user_id TEXT,
        user_name TEXT NOT NULL,
        user_avatar TEXT DEFAULT '',
        city TEXT DEFAULT '',
        rating REAL NOT NULL,
        comment TEXT NOT NULL,
        photos_json TEXT DEFAULT '[]',
        verified_booking INTEGER DEFAULT 0,
        vendor_response TEXT DEFAULT '',
        is_demo INTEGER DEFAULT 1,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS coordinator_checklists (
        id TEXT PRIMARY KEY,
        booking_id TEXT NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        coordinator_id TEXT,
        item_key TEXT NOT NULL,
        label TEXT NOT NULL,
        category TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'PENDING',
        note TEXT DEFAULT '',
        proof_note TEXT DEFAULT '',
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS incidents (
        id TEXT PRIMARY KEY,
        booking_id TEXT NOT NULL,
        reported_by TEXT NOT NULL,
        severity TEXT NOT NULL DEFAULT 'MEDIUM',
        category TEXT NOT NULL,
        description TEXT NOT NULL,
        backup_requested INTEGER DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'OPEN',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS event_memories_media (
        id TEXT PRIMARY KEY,
        booking_id TEXT NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        url TEXT NOT NULL,
        selected_by_customer INTEGER DEFAULT 0,
        status TEXT DEFAULT 'Proof Uploaded',
        kind TEXT DEFAULT 'photo',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS memories_revisions (
        id TEXT PRIMARY KEY,
        booking_id TEXT NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        media_id TEXT,
        request_note TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'OPEN',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notifications (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        role TEXT DEFAULT '',
        channel TEXT NOT NULL DEFAULT 'in_app',
        event_type TEXT NOT NULL,
        title TEXT NOT NULL,
        body TEXT NOT NULL,
        preview_payload_json TEXT DEFAULT '{}',
        is_read INTEGER DEFAULT 0,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS tickets_disputes (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        booking_id TEXT,
        type TEXT NOT NULL DEFAULT 'SUPPORT',
        subject TEXT NOT NULL,
        description TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'OPEN',
        resolution_note TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS coupons (
        id TEXT PRIMARY KEY,
        code TEXT UNIQUE NOT NULL,
        discount_type TEXT NOT NULL CHECK(discount_type IN ('percent','fixed')),
        value REAL NOT NULL,
        min_booking INTEGER DEFAULT 5000,
        max_discount INTEGER DEFAULT 10000,
        active INTEGER DEFAULT 1,
        uses_count INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS leads (
        id TEXT PRIMARY KEY,
        organiser_id TEXT NOT NULL,
        customer_name TEXT NOT NULL,
        contact TEXT DEFAULT '',
        occasion TEXT NOT NULL,
        destination TEXT NOT NULL,
        event_date TEXT DEFAULT '',
        guests INTEGER DEFAULT 8,
        budget INTEGER DEFAULT 100000,
        stage TEXT NOT NULL DEFAULT 'NEW',
        notes TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS organiser_expenses (
        id TEXT PRIMARY KEY,
        organiser_id TEXT NOT NULL,
        booking_id TEXT,
        label TEXT NOT NULL,
        category TEXT NOT NULL,
        amount INTEGER NOT NULL,
        expense_date TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS feature_flags (
        key TEXT PRIMARY KEY,
        enabled INTEGER NOT NULL DEFAULT 1,
        label TEXT NOT NULL,
        description TEXT DEFAULT '',
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ai_config (
        id TEXT PRIMARY KEY,
        provider TEXT DEFAULT 'rule_based_local',
        fallback_mode INTEGER DEFAULT 1,
        system_tone TEXT DEFAULT 'Warm, practical, transparent Indian celebration planner',
        languages_json TEXT DEFAULT '["en","hi","hinglish","gu-ready"]',
        max_recommendations INTEGER DEFAULT 4,
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
        id TEXT PRIMARY KEY,
        actor_id TEXT,
        actor_role TEXT,
        action TEXT NOT NULL,
        entity_type TEXT NOT NULL,
        entity_id TEXT,
        details_json TEXT DEFAULT '{}',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS studio_inspirations (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        reference_label TEXT NOT NULL,
        reference_url TEXT DEFAULT '',
        image_preview_data TEXT DEFAULT '',
        preferred_city TEXT DEFAULT 'Udaipur',
        preferred_budget INTEGER DEFAULT 50000,
        matched_concept_slug TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );
    """)

    if close_after:
        conn.close()

def log_audit(conn, actor_id, actor_role, action, entity_type, entity_id="", details=None):
    conn.execute(
        "INSERT INTO audit_logs (id, actor_id, actor_role, action, entity_type, entity_id, details_json, created_at) VALUES (?,?,?,?,?,?,?,?)",
        (
            f"aud-{secrets.token_hex(6)}",
            actor_id or "system",
            actor_role or "system",
            action,
            entity_type,
            str(entity_id),
            json.dumps(details or {}),
            now_iso(),
        ),
    )

def add_notification(conn, user_id, role, event_type, title, body, channel="in_app", preview_payload=None):
    conn.execute(
        "INSERT INTO notifications (id, user_id, role, channel, event_type, title, body, preview_payload_json, is_read, created_at) VALUES (?,?,?,?,?,?,?,?,0,?)",
        (
            f"ntf-{secrets.token_hex(6)}",
            user_id,
            role,
            channel,
            event_type,
            title,
            body,
            json.dumps(preview_payload or {}),
            now_iso(),
        ),
    )

if __name__ == "__main__":
    init_schema()
    print("Initialized Mehfil SQLite schema at:", DB_PATH)
