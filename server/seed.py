"""
Mehfil Realistic Indian Marketplace Demo Seed Script
Idempotent: resets and seeds cleanly when called with --reset or when DB is empty.
ALL vendors, reviews, bookings, and transactions are clearly marked is_demo = 1.
"""
import json
import os
import sys
import random
import datetime

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from db import get_conn, init_schema, hash_password, now_iso, add_notification, log_audit

# Verified Unsplash photography from existing repo assets (no broken URLs)
IMG_PREWED = [
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
]

IMG_VILLAS = [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
]

IMG_PARTY = [
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
]

IMG_TRIPS = [
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
]

IMG_AVATARS = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=240&q=80",
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=240&q=80",
]

MOODS = [
    "party-hard", "luxury-escape", "chill-relax", "romantic", "adventure",
    "bollywood", "royal", "traditional", "beach-vibes", "mountain-escape",
    "budget-friendly", "something-different"
]

STUDIO_CONCEPTS = [
    ("royal-rajasthan", "Royal Rajasthan", "Udaipur"),
    ("bollywood-romance", "Bollywood Romance", "Mumbai"),
    ("beach-romance", "Beach Romance", "Goa"),
    ("vintage-love", "Vintage Love", "Jaipur"),
    ("mountain-romance", "Mountain Romance", "Manali"),
    ("traditional-gujarati", "Traditional Gujarati", "Ahmedabad"),
    ("south-indian-traditional", "South Indian Traditional", "Kerala"),
    ("luxury-editorial", "Luxury Editorial", "Mumbai"),
    ("european-aesthetic", "European Aesthetic", "Daman"),
    ("minimal-aesthetic", "Minimal Aesthetic", "Surat"),
    ("desert-romance", "Desert Romance", "Jaisalmer"),
    ("cinematic-storytelling", "Cinematic Storytelling", "Rishikesh"),
    ("international-destination", "International Destination", "Bali"),
]

DESTINATIONS = [
    # 16 Initial Domestic Locations
    ("dest-vapi", "vapi", "Vapi", "Gujarat", "South Gujarat", 0, "Gateway to Daman & Silvassa private farmhouse weekends", "Easy coastal and forest escapes within 30 minutes of Vapi. Ideal for budget-to-classic squad weekends and studio shoots.", "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80", "Active", "Oct – Mar (pleasant evenings)", "NH-48 rail/road hub; 25 min to Daman beach & 30 min to Silvassa resorts", "Gujarat Prohibition Act applies within Vapi limits; alcohol-free standard venues.", "Outdoor music curfew 10:00 PM per local norms.", ["Farmhouse Weekends", "Quick Daman Trips", "Couple Shoots"], 6500, 3999),
    ("dest-daman", "daman", "Daman", "Dadra & Nagar Haveli and Daman & Diu", "West Coast", 0, "Beachfront resorts, Portuguese fort backdrops & sunset pool parties", "Just 25 mins from Vapi and 2 hrs from Surat — Daman mixes heritage sea-fort shoots with lively coastal villa celebrations.", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", "Active", "Oct – Feb", "Direct highway from Vapi/Surat/Mumbai; Vapi railway station 12 km", "UT jurisdiction; licensed venue permits required separately for any bar enquiry.", "Beach drones require Coast Guard & district clearance.", ["Devka Beach", "Moti Daman Fort", "Pool Villa Parties"], 8900, 5499),
    ("dest-silvassa", "silvassa", "Silvassa", "Dadra & Nagar Haveli", "West Coast", 0, "Lush river-valley estates, bonfire lawns & forest resort escapes", "A serene green hideaway surrounded by Dudhani lake & tribal hills, loved by South Gujarat squads and nature shoots.", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", "Active", "Sep – Mar", "30 min from Vapi station; private Urbania vans available", "Licensed resort zones apply; forest areas require prior shoot permission.", "Eco-zone quiet hours after 10 PM near riverfront.", ["Dudhani Lake", "Garden Estates", "Bonfire Nights"], 7800, 4999),
    ("dest-valsad", "valsad", "Valsad", "Gujarat", "South Gujarat", 0, "Tithal beach sunsets, mango-orchard farmhouses & serene pre-wedding frames", "Coastal breeze and spacious private orchards make Valsad a top pick for affordable family-friendly celebrations and reels.", "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80", "Active", "Oct – Mar", "Western Railway mainline; 1 hr from Surat, 30 min from Vapi", "Strictly alcohol-free hospitality under Gujarat Prohibition Act.", "Beach lighting setups need panchayat permission.", ["Tithal Beach", "Orchard Villas", "Traditional Shoots"], 6200, 3499),
    ("dest-surat", "surat", "Surat", "Gujarat", "South Gujarat", 0, "Dumas sunset sands, Vesu luxury estates & couture pre-wedding studios", "Vibrant South Gujarat celebration capital known for grand private farmhouses, mocktail bars, and high-fashion editorial studios.", "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80", "Active", "Oct – Feb", "Surat Airport & Rail Hub; easy highway to Daman/Saputara", "Alcohol-free certified venues per Gujarat law.", "SMC fire & sound norms for private lawns.", ["Vesu Farmhouses", "Dumas Sands", "Couture Studios"], 8500, 4999),
    ("dest-ahmedabad", "ahmedabad", "Ahmedabad", "Gujarat", "Gujarat", 0, "Stepwell heritage, Sabarmati riverfront & Sanand private pool estates", "UNESCO heritage stepwells paired with sleek SG Highway & Sanand villas make Ahmedabad a powerhouse for Mehfil Studios and alcohol-free parties.", "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80", "Active", "Oct – Mar", "SVP International Airport & Sabarmati HSR Hub", "Strictly alcohol-free venues under Gujarat Prohibition Act 1949; gourmet mocktail lounges featured.", "ASI/Heritage monument permits mandatory at Adalaj & Sarkhej.", ["Adalaj Stepwell", "Sanand Pool Villas", "Traditional Gujarati"], 9200, 2999),
    ("dest-mumbai", "mumbai", "Mumbai", "Maharashtra", "Konkan", 0, "Yacht charters, Marine Drive golden hours, rooftop clubs & Bollywood shoots", "High-energy urban glam from Bandra studios and Juhu rooftops to private Arabian Sea yachts and nearby Alibaug escapes.", "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80", "Active", "Nov – Mar", "CSMIA Airport, Western/Central Rail, Ro-Ro Ferry to Alibaug", "Licensed venue/excise permit rules apply; dry days strictly observed.", "Maritime safety clearance required for all yacht parties.", ["Yacht Parties", "Bollywood Concepts", "Rooftop Nights"], 14500, 5999),
    ("dest-lonavala", "lonavala", "Lonavala", "Maharashtra", "Sahyadri", 0, "Misty infinity pool villas, bonfire decks & weekend squad getaways", "India's favorite hill-station villa escape between Mumbai and Pune with heated pools, valley views, and private chef nights.", "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80", "Active", "Jul – Feb (monsoon magic!)", "Mumbai-Pune Expressway (2 hrs from Mumbai, 1.5 hrs from Pune)", "Strict 10 PM outdoor loudspeaker cutoff in residential villa pockets.", "Independent licensed bar partner required for liquor service.", ["Infinity Pool Villas", "Valley Bonfires", "Weekend Trips"], 11500, 6999),
    ("dest-igatpuri", "igatpuri", "Igatpuri", "Maharashtra", "Sahyadri", 0, "Waterfall hill estates, mist lakes & serene wine-country adjacent retreats", "Quiet mountain lakes and expansive luxury estates ideal for intimate bachelorettes, camping nights, and mountain romance shoots.", "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", "Active", "Jul – Feb", "2.5 hrs drive from Mumbai via Samruddhi Expressway", "Forest & dam periphery safety rules; quiet hours 10 PM.", "Weather contingency recommended during peak July rains.", ["Lake Camping", "Hillside Villas", "Mist Shoots"], 9500, 5999),
    ("dest-goa", "goa", "Goa", "Goa", "West Coast", 0, "Cliffside pool villas, beach clubs, sundowners & private catamaran parties", "The undisputed capital of Indian bachelor & bachelorette weekends, golden-hour beach shoots, and multi-vendor villa buyouts.", "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80", "Active", "Nov – Mar (peak party season)", "GOX & GOI Airports; private Urbania/Innova airport transfers", "Goa Excise norms & Supreme Court 10 PM outdoor noise curfew strictly tracked.", "Beach/cliff drone zones require DGCA clearance.", ["North Goa Villas", "Yacht Sundowners", "Beach Romance"], 13900, 7499),
    ("dest-udaipur", "udaipur", "Udaipur", "Rajasthan", "Rajasthan", 0, "Lake palaces, heritage havelis & royal Rajasthani pre-wedding cinema", "Timeless white marble courtyards, shimmering Lake Pichola sunsets, and vintage royal cars for unforgettable Mehfil Studios shoots.", "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80", "Active", "Oct – Mar", "Maharana Pratap Airport (UDR); 4.5 hrs drive from Ahmedabad", "Palace Trust & boat-jetty photography permissions required in advance.", "Heritage drone restrictions enforced around City Palace.", ["Lake Pichola", "Royal Heritage", "Palace Buyouts"], 15500, 9999),
    ("dest-jaipur", "jaipur", "Jaipur", "Rajasthan", "Rajasthan", 0, "Pink City forts, grand stepwells, boutique havelis & regal celebrations", "Architectural drama at Amer, Patrika Gate, and luxury palace resorts blending heritage shoots with royal bachelorette soirées.", "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80", "Active", "Oct – Mar", "JAI Airport & direct highway from Delhi NCR / Ahmedabad", "ASI / Rajasthan Tourism passes required at public forts.", "Licensed venue permits required for evening entertainment.", ["Fort Shoots", "Royal Weddings", "Heritage Stays"], 12500, 7999),
    ("dest-jaisalmer", "jaisalmer", "Jaisalmer", "Rajasthan", "Rajasthan", 0, "Golden sand dunes, luxury desert camps & Sufi starlit celebrations", "Private dune dinners, camel safaris, folk performances, and dramatic golden-hour desert romance films.", "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80", "Active", "Nov – Feb", "JSA Airport (seasonal) or train/drive from Jodhpur", "Desert camp fire safety and wildlife corridor quiet guidelines.", "4x4 dune bashing via certified local operators only.", ["Sam Sand Dunes", "Luxury Camps", "Sufi Nights"], 11900, 8499),
    ("dest-manali", "manali", "Manali", "Himachal Pradesh", "North India", 0, "Snow-capped peaks, cedar chalets, bonfires & mountain road trips", "High-altitude adventure squad trips with Solang ziplining, cozy wood-fired chalets, and cinematic pine-forest couple shoots.", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", "Active", "Oct – Jun (snow: Dec–Feb)", "Bhuntar Airport (KUU) or Volvo/SUV convoy from Chandigarh", "NGT / Rohtang eco-permits and winter snow-chain requirements.", "High-altitude medical kit mandatory on group trips.", ["Snow Chalets", "Solang Adventure", "Mountain Shoots"], 11200, 6999),
    ("dest-rishikesh", "rishikesh", "Rishikesh", "Uttarakhand", "North India", 0, "River rafting expeditions, riverside glamping & serene sunset vows", "Adrenaline meets calm along the Ganga — ideal for adventure bachelor weekends, bonfire acoustic nights, and minimalist shoots.", "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", "Active", "Sep – May (rafting closed monsoon)", "DED Airport (35 min); direct highway from Delhi NCR", "Strictly vegetarian & alcohol-free riverfront belt per local regulations.", "Licensed rafting guides & certified life jackets mandatory.", ["River Rafting", "Riverside Camps", "Cinematic Reels"], 8900, 5499),
    ("dest-kerala", "kerala", "Kerala", "Kerala", "South India", 0, "Alleppey houseboats, Munnar tea estates & coastal wellness retreats", "Lush emerald backwaters, private luxury houseboats, traditional South Indian shoots, and serene bachelorette spa getaways.", "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80", "Active", "Oct – Mar", "COK & TRV International Airports; scenic transfers", "Waterway safety life-vest rules on all houseboats.", "Licensed resort permissions for evening music events.", ["Houseboats", "Munnar Hills", "Wellness Retreats"], 13500, 7999),
    # 6 Future International Destinations
    ("dest-bali", "bali", "Bali", "Indonesia", "International", 1, "Cliffside Uluwatu villas, Ubud jungles & iconic tropical shoots", "Future international hub — currently on curated request & custom concierge sourcing.", "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80", "Coming Soon", "Apr – Oct", "DPS Ngurah Rai Airport; visa-on-arrival check required", "International flights, visas & travel insurance quoted separately.", "Local Balinese temple dress code & drone permits apply.", ["Uluwatu Villas", "Ubud Rice Terraces", "Beach Clubs"], 42000, 34999),
    ("dest-dubai", "dubai", "Dubai", "UAE", "International", 1, "Marina superyachts, skyline penthouses & luxury desert safaris", "Ultra-luxury international celebration destination — available via custom concierge sourcing.", "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80", "Coming Soon", "Nov – Mar", "DXB International Airport; visa required", "UAE venue licensing, age limits (21+) & strict public conduct laws.", "Flights & visas excluded from base package quotes.", ["Marina Yachts", "Desert Safari", "Skyline Editorial"], 65000, 49999),
    ("dest-thailand", "thailand", "Thailand", "Thailand", "International", 1, "Bangkok rooftops, Phuket villas & Krabi island-hopping squads", "Classic international bachelor destination — currently on curated enquiry.", "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80", "On Request", "Nov – Apr", "BKK / HKT International Airports", "Passport/visa rules, marine park fees & licensed club terms apply.", "Flights & insurance quoted separately.", ["Phuket Villas", "Island Hopping", "Nightlife"], 38000, 29999),
    ("dest-maldives", "maldives", "Maldives", "Maldives", "International", 1, "Overwater sanctuaries, turquoise lagoons & private sandbank shoots", "Exclusive luxury escapes — available via Mehfil Signature concierge.", "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80", "On Request", "Nov – Apr", "MLE Airport + seaplane transfer", "Resort-island alcohol & drone permits managed per property.", "Seaplane baggage limits & flights quoted separately.", ["Overwater Villas", "Sandbank Shoots", "Yacht Cruising"], 85000, 69999),
    ("dest-vietnam", "vietnam", "Vietnam", "Vietnam", "International", 1, "Da Nang golden coast, Ha Long cruises & Hoi An lantern romance", "Trending budget-luxury international pick — opening soon for live bookings.", "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80", "Coming Soon", "Feb – Apr / Sep – Nov", "HAN / SGN / DAD Airports; e-Visa required", "Separate quotation for flights, visas & local guide insurance.", "Drone permits tightly controlled near heritage towns.", ["Ha Long Cruises", "Lantern Shoots", "Beach Resorts"], 36000, 27999),
    ("dest-srilanka", "srilanka", "Sri Lanka", "Sri Lanka", "International", 1, "Galle fort elegance, Mirissa surf villas & misty tea-country trains", "Scenic close-to-India celebration island — opening soon via concierge.", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", "Coming Soon", "Dec – Mar", "CMB Colombo Airport; ETA required", "Flights, ETA & insurance quoted separately.", "Coastal wildlife & train photography safety rules apply.", ["Galle Fort", "Surf Villas", "Tea Country"], 34000, 25999),
]

CATEGORIES = [
    ("cat-party", "party", "Mehfil Party", "party", "Bachelor, bachelorette, pool villa, farmhouse, beach & yacht celebrations", "PartyPopper", 1, 1, 1),
    ("cat-studios", "studios", "Mehfil Studios", "studios", "Pre-wedding shoots, films, concepts, studios, makeup & costume styling", "Camera", 1, 1, 2),
    ("cat-stays", "stays", "Mehfil Stays", "stays", "Private villas, farmhouses, resorts, boutique stays & heritage estates", "Home", 1, 2, 3),
    ("cat-experiences", "experiences", "Mehfil Experiences", "experiences", "Adventure, water sports, yacht charters, DJs, private chefs & transport", "Compass", 1, 2, 4),
    ("cat-signature", "signature", "Mehfil Signature", "signature", "Curated luxury celebrations, exclusive buyouts & dedicated concierge", "Crown", 1, 2, 5),
    ("cat-moments", "moments", "Mehfil Moments", "moments", "Birthdays, anniversaries, proposals, baby showers & engagements", "Sparkles", 1, 3, 6),
    ("cat-weddings", "weddings", "Mehfil Weddings", "weddings", "Haldi, Mehendi, Sangeet & destination wedding planning (Phase 2 config)", "Heart", 0, 4, 7),
    ("cat-business", "business", "Mehfil Business", "business", "Corporate offsites, team building, retreats & annual celebrations", "Building2", 1, 3, 8),
]

def reset_tables(conn):
    tables = [
        "studio_inspirations", "audit_logs", "ai_config", "feature_flags",
        "organiser_expenses", "leads", "coupons", "tickets_disputes", "notifications",
        "memories_revisions", "event_memories_media", "incidents", "coordinator_checklists",
        "reviews", "saved_reels", "vendor_follows", "reels", "group_announcements",
        "group_votes", "group_polls", "group_items", "group_members", "groups",
        "settlements", "refunds", "payments", "booking_vendor_orders", "bookings",
        "quotation_responses", "quotations", "custom_plans", "recently_viewed",
        "wishlists", "commission_rules", "ranking_config", "pricing_rules",
        "inventory_holds", "availability_slots", "package_items", "packages",
        "services", "properties", "coordinators", "organiser_private_suppliers",
        "organisers", "vendors", "destinations", "categories", "roles_permissions",
        "sessions", "users"
    ]
    conn.execute("PRAGMA foreign_keys=OFF;")
    for t in tables:
        conn.execute(f"DELETE FROM {t};")
    conn.execute("PRAGMA foreign_keys=ON;")

def seed_all(force=False):
    conn = get_conn()
    init_schema(conn)
    existing = conn.execute("SELECT COUNT(*) FROM destinations").fetchone()[0]
    if existing > 0 and not force:
        conn.close()
        return False

    rng = random.Random(2026)
    ts = now_iso()
    conn.execute("BEGIN;")
    try:
        if force:
            reset_tables(conn)

        # 1. Demo Users (RBAC)
        pw = hash_password("mehfil123")
        demo_users = [
            ("usr-customer", "Aarav Mehta", "aarav@demo.mehfil.local", "+91 98251 99882", pw, "customer", IMG_AVATARS[0], "Vapi"),
            ("usr-customer-2", "Rahul Sharma", "rahul@demo.mehfil.local", "+91 98251 44110", pw, "customer", IMG_AVATARS[2], "Vapi"),
            ("usr-customer-3", "Ananya Desai", "ananya@demo.mehfil.local", "+91 98250 77881", pw, "customer", IMG_AVATARS[1], "Ahmedabad"),
            ("usr-partner", "Kabir Patel (Partner)", "partner@demo.mehfil.local", "+91 98791 10203", pw, "partner", IMG_AVATARS[4], "Goa"),
            ("usr-organiser", "Riya Kapoor (Organiser)", "organiser@demo.mehfil.local", "+91 98201 55443", pw, "organiser", IMG_AVATARS[3], "Mumbai"),
            ("usr-coordinator", "Vikram Nair (Coordinator)", "coordinator@demo.mehfil.local", "+91 98450 22334", pw, "coordinator", IMG_AVATARS[6], "Goa"),
            ("usr-business", "Siddharth Jain (Corporate)", "business@demo.mehfil.local", "+91 98111 66778", pw, "business", IMG_AVATARS[8], "Mumbai"),
            ("usr-admin", "Mehfil Ops Admin", "admin@demo.mehfil.local", "+91 98250 00001", pw, "admin", IMG_AVATARS[7], "Ahmedabad"),
        ]
        for u in demo_users:
            conn.execute(
                "INSERT INTO users (id,name,email,phone,password_hash,role,avatar,city,is_demo,created_at) VALUES (?,?,?,?,?,?,?,?,1,?)",
                (*u, ts),
            )

        # 2. Roles & Permissions
        role_perms = [
            ("customer", "browse"), ("customer", "book"), ("customer", "circle"), ("customer", "memories"),
            ("partner", "browse"), ("partner", "vendor_portal"), ("partner", "manage_services"),
            ("organiser", "browse"), ("organiser", "organiser_portal"), ("organiser", "manage_quotes"), ("organiser", "view_supplier_rates"),
            ("coordinator", "coordinator_portal"), ("coordinator", "view_assigned_events"),
            ("business", "browse"), ("business", "business_portal"), ("business", "bulk_enquire"),
            ("admin", "admin_portal"), ("admin", "manage_all"), ("admin", "view_supplier_rates"),
        ]
        for r, p in role_perms:
            conn.execute("INSERT OR REPLACE INTO roles_permissions (role, permission, allowed) VALUES (?,?,1)", (r, p))

        # 3. Categories
        for c in CATEGORIES:
            conn.execute(
                "INSERT INTO categories (id,slug,name,parent_vertical,description,icon,active,launch_priority,sort_order) VALUES (?,?,?,?,?,?,?,?,?)",
                c,
            )

        # 4. Destinations (16 domestic + 6 international = 22)
        for d in DESTINATIONS:
            (did, slug, name, state, region, intl, tag, desc, img, status, season, travel, restr, pol, pop, avg_b, start_p) = d
            itins = [
                {"day": 1, "title": f"Arrival & Welcome in {name}", "detail": f"Check-in to verified property, welcome mocktails/drinks as legally permitted, sunset session & dinner."},
                {"day": 2, "title": f"Signature {name} Experience", "detail": f"Curated headline shoot or group activity across {', '.join(pop[:2])}, private evening celebration."},
                {"day": 3, "title": "Brunch & Easy Departure", "detail": "Late checkout request, recovery breakfast, memory reel wrap & private drop transfer."},
            ]
            conn.execute(
                """INSERT INTO destinations
                (id,slug,name,state_or_country,region,is_international,tagline,description,hero_image,status,seasonality,travel_options,local_restrictions,policies,popular_for_json,suggested_itineraries_json,avg_budget_per_person,starting_price)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                (did, slug, name, state, region, intl, tag, desc, img, status, season, travel, restr, pol, json.dumps(pop), json.dumps(itins), avg_b, start_p),
            )

        domestic_dests = [d for d in DESTINATIONS if d[5] == 0]
        dest_by_name = {d[2]: d for d in DESTINATIONS}

        # 5. Vendors: 30 photographers + 15 makeup + 15 DJs + 15 caterers + 10 transport + 12 property owners = 97 vendors
        # Fictional clearly-marked demo businesses!
        studio_prefixes = ["Lumière", "Katha", "Utsav", "Saanjh", "Aarambh", "Noor", "Rang", "Kora", "Chhav", "Velvet", "Savera", "Dastoor", "Virasat", "Kiran", "Mehak"]
        studio_suffixes = ["Frames", "Collective", "Chronicles", "Stories", "Atelier", "Cinematics"]
        vendor_ids_by_cat = {"photographer": [], "makeup": [], "dj": [], "catering": [], "transport": [], "property": []}

        def add_vendor(vid, bname, owner, cat, city, state, price_hint, specs, avatar_idx, cover_url, status="verified", verified=1, sponsored=0, user_id=None):
            conn.execute(
                """INSERT INTO vendors
                (id,user_id,business_name,owner_name,category,city,state,phone,email,avatar,cover_image,bio,tagline,verification_status,verified_badge,rating,review_count,completed_bookings,cancellation_rate,response_time_mins,experience_years,service_radius_km,commission_pct,sponsored,onboarding_details_json,portfolio_json,is_demo,created_at)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,?)""",
                (
                    vid, user_id, bname, owner, cat, city, state,
                    f"+91 98{rng.randint(100,999)} {rng.randint(10000,99999)}",
                    f"{vid}@demo.mehfil.local",
                    IMG_AVATARS[avatar_idx % len(IMG_AVATARS)],
                    cover_url,
                    f"Demo {cat} partner operating across {city} and nearby destinations. Fictional listing created for Mehfil development preview.",
                    f"{cat.title()} specialist in {city} (Demo)",
                    status, verified,
                    round(rng.uniform(4.4, 4.98), 2),
                    rng.randint(14, 185),
                    rng.randint(12, 140),
                    round(rng.uniform(0.4, 4.5), 1),
                    rng.randint(12, 90),
                    rng.randint(2, 12),
                    rng.choice([40, 60, 100, 150]),
                    12.0,
                    sponsored,
                    json.dumps(specs),
                    json.dumps([cover_url, IMG_PREWED[avatar_idx % len(IMG_PREWED)]]),
                    ts,
                ),
            )
            vendor_ids_by_cat[cat].append(vid)

        # 30 Photographers
        for i in range(30):
            d = domestic_dests[i % len(domestic_dests)]
            bname = f"{studio_prefixes[i % len(studio_prefixes)]} {studio_suffixes[(i // 5) % len(studio_suffixes)]} {i+1 if i >= 15 else ''}".strip()
            owner = ["Aarav Kulkarni", "Rohan Joshi", "Devansh Shah", "Meera Nair", "Ishaan Verma", "Tanya Bansal"][i % 6]
            add_vendor(
                f"vnd-ph-{i+1}", bname, owner, "photographer", d[2], d[3], 18000,
                {
                    "photography_styles": ["Candid", "Cinematic", "Editorial" if i % 2 == 0 else "Royal"],
                    "equipment": "Sony A7RV, FX3 Cinema, 35mm/85mm GM lenses",
                    "team_size": 2 + (i % 3),
                    "shoot_duration_hours": 6 + (i % 2) * 4,
                    "edited_photo_qty": 45 + (i % 4) * 25,
                    "raw_files": i % 2 == 0,
                    "video_deliverables": "2-min highlight film + 3 reels",
                    "revisions": 2,
                    "delivery_days": 10 + (i % 10),
                    "travel_charges": "₹18/km beyond 30 km",
                },
                i, IMG_PREWED[i % len(IMG_PREWED)],
                status="verified" if i < 27 else "pending",
                verified=1 if i < 27 else 0,
                sponsored=1 if i in (0, 5) else 0,
            )

        # 15 Makeup Artists
        mua_names = ["Zara Glow Artistry", "Kriti Beauty Studio", "Naina Bridal Atelier", "Palak Glam Co.", "Sana Luxe Makeup",
                     "Diya Contour Lab", "Aisha Bridal Studio", "Rhea Blush Bar", "Ishita Velvet MUA", "Mahi Skin & Hair",
                     "Aarya Glam Collective", "Siya Radiance Studio", "Kavya Silk Artistry", "Tanvi Glow Works", "Tara Muse Artistry"]
        for i, mn in enumerate(mua_names):
            d = domestic_dests[i % len(domestic_dests)]
            add_vendor(
                f"vnd-mua-{i+1}", mn, f"Artist {mn.split()[0]}", "makeup", d[2], d[3], 6500,
                {
                    "makeup_styles": ["HD Bridal", "Soft Glam", "Dewy Editorial"],
                    "products_used": "Charlotte Tilbury, MAC, NARS, Bobbi Brown",
                    "duration_hours": 2.5,
                    "trial_available": i % 2 == 0,
                    "travel_charges": "₹1,500 outstation callout",
                },
                i + 1, IMG_PREWED[(i + 2) % len(IMG_PREWED)],
            )

        # 15 DJs & Entertainment
        dj_names = ["DJ VibeCraft", "Bassline Collective", "Sufi & Vinyl Co.", "Neon Pulse DJs", "Sunset Beats Goa",
                    "Rhythm House Audio", "Acoustic Breeze Duo", "Dhol & Drop Crew", "Vinyl Dusk Trio", "Echo Lounge DJ",
                    "House of Groove", "Live Unplugged Crew", "Starlight Sound Labs", "Coastal Deck DJs", "Royal Brass Beats"]
        for i, dn in enumerate(dj_names):
            d = domestic_dests[i % len(domestic_dests)]
            add_vendor(
                f"vnd-dj-{i+1}", dn, f"Lead {dn.split()[0]}", "dj", d[2], d[3], 12000,
                {
                    "music_genres": ["Bollywood", "Deep House", "Commercial", "Sufi"],
                    "equipment": "Pioneer CDJ-3000, JBL 4000W line array, warm truss lights",
                    "performance_duration_hours": 4,
                    "setup_requirements": "15A power point, 8x6 ft covered deck",
                    "travel_radius_km": 80,
                },
                i + 2, IMG_PARTY[i % len(IMG_PARTY)],
            )

        # 15 Catering Providers
        cat_names = ["Spice Route Kitchen", "Zaika Private Chefs", "Dastarkhwan Feast Co.", "Coastal Grill Collective", "GreenLeaf Jain Kitchen",
                     "Tandoor & Embers", "Bistro Table Catering", "Royal Thali Affairs", "BBQ Terrace Crew", "Saffron Plate Chefs",
                     "Fusion Grazing Table", "Malabar Feast House", "Gujarati Rasoi Luxe", "Midnight Sliders Co.", "Artisan Mocktail Bar"]
        for i, cn in enumerate(cat_names):
            d = domestic_dests[i % len(domestic_dests)]
            add_vendor(
                f"vnd-cat-{i+1}", cn, f"Chef {cn.split()[0]}", "catering", d[2], d[3], 850,
                {
                    "cuisine": ["North Indian", "Continental", "Live BBQ", "Gujarati/Jain"],
                    "food_preferences": ["Veg", "Jain", "Non-Veg", "Vegan"],
                    "min_guests": 6,
                    "per_person_pricing": 750 + (i % 5) * 200,
                    "staff_included": "2 servers + 1 live chef",
                    "dietary_accommodations": "Allergen labels & separate Jain prep counters",
                },
                i + 3, IMG_PARTY[(i + 3) % len(IMG_PARTY)],
            )

        # 10 Transport Providers
        tr_names = ["Urbania Fleet West", "RoyalWheels SUVs", "Coastline Coaches", "Hilltop Tempo Travels", "LuxRide Chauffeurs",
                    "Heritage Vintage Cars", "Vapi Express Vans", "Saffron Transfers", "Goa Drive Convoys", "Himalaya 4x4 Fleets"]
        for i, tn in enumerate(tr_names):
            d = domestic_dests[i % len(domestic_dests)]
            add_vendor(
                f"vnd-tr-{i+1}", tn, f"Dispatch {tn.split()[0]}", "transport", d[2], d[3], 6500,
                {
                    "vehicle_type": ["Force Urbania 12-Seater", "Toyota Innova Crysta", "Vintage Mustang Prop"][i % 3],
                    "seating_capacity": [12, 7, 4][i % 3],
                    "service_area": f"{d[2]} + 250 km highway corridor",
                    "included_km": 150,
                    "extra_km_charge": 22,
                    "driver_charges": "₹600/day night allowance",
                    "toll_parking_policy": "Actuals payable on receipt",
                },
                i + 4, IMG_TRIPS[7],
            )

        # 10 Property Hosts (link first one to demo partner account!)
        for i in range(12):
            d = domestic_dests[i % len(domestic_dests)]
            add_vendor(
                f"vnd-prop-{i+1}",
                f"{'Coral Crest Estates' if i == 0 else f'{d[2]} Signature Stays {i+1}'}",
                "Kabir Patel" if i == 0 else f"Host {d[2]} {i+1}",
                "property", d[2], d[3], 22000,
                {"property_type": "Private Pool Villa", "check_in": "14:00", "check_out": "11:00", "pool": True, "verified_title": True},
                i + 5, IMG_VILLAS[i % len(IMG_VILLAS)],
                user_id="usr-partner" if i == 0 else None,
            )

        # 6. Organisers (10)
        org_names = [
            ("org-1", "usr-organiser", "Velvet Affairs Collective", "Riya Kapoor", "Mumbai"),
            ("org-2", None, "Utsav Architects", "Harshil Desai", "Ahmedabad"),
            ("org-3", None, "Goa Tribe Planners", "Neil Fernandes", "Goa"),
            ("org-4", None, "South Gujarat Celebrations", "Kunal Parekh", "Vapi"),
            ("org-5", None, "Mewar Royale Events", "Rajveer Rathore", "Udaipur"),
            ("org-6", None, "Sahyadri Escape Crew", "Aditi Kulkarni", "Lonavala"),
            ("org-7", None, "Pink City Soirées", "Devika Singh", "Jaipur"),
            ("org-8", None, "Peak & Pulse Expeditions", "Arjun Thakur", "Manali"),
            ("org-9", None, "Malabar Curators", "Anjali Menon", "Kerala"),
            ("org-10", None, "JashnCraft India (Demo)", "Sahil Mehta", "Surat"),
        ]
        for idx, (oid, uid, cname, owner, city) in enumerate(org_names):
            conn.execute(
                "INSERT INTO organisers (id,user_id,company_name,owner_name,city,email,phone,verified,commission_pct,portfolio_json,bio,rating,completed_events,is_demo,created_at) VALUES (?,?,?,?,?,?,?,1,?,?,?,?,?,1,?)",
                (oid, uid, cname, owner, city, f"{oid}@demo.mehfil.local", f"+91 98200 100{idx:02d}", 10.0,
                 json.dumps([IMG_PARTY[idx % len(IMG_PARTY)], IMG_VILLAS[idx % len(IMG_VILLAS)]]),
                 f"Full-service celebration organiser specializing in managed multi-vendor packages from {city}.",
                 round(4.65 + (idx % 4) * 0.08, 2), 24 + idx * 11, ts),
            )

        # Confidential Private Suppliers for Organiser 1 (NEVER shown to customers)
        priv_suppliers = [
            ("ps-1", "org-1", "Wholesale Sound Tech Ramesh", "DJ & Audio", "Goa", "+91 98222 00112", 7000, "per event", "Net supplier rate; excludes generator"),
            ("ps-2", "org-1", "Konkan Chef Collective", "Catering", "Goa", "+91 98222 00113", 580, "per person", "Min 8 pax live BBQ"),
            ("ps-3", "org-1", "Direct Villa Owner Anjuna (Off-market)", "Villa", "Goa", "+91 98222 00114", 19000, "per night", "Direct net contract rate"),
            ("ps-4", "org-1", "Bandra Florals Wholesale", "Decoration", "Mumbai", "+91 98222 00115", 4500, "per setup", "Boho pampas & marquee lights"),
        ]
        for ps in priv_suppliers:
            conn.execute(
                "INSERT INTO organiser_private_suppliers (id,organiser_id,name,category,city,contact,purchase_rate,unit,notes,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
                (*ps, ts),
            )

        # 7. Coordinators (4)
        coords = [
            ("crd-1", "usr-coordinator", "org-1", "Vikram Nair", "+91 98450 22334", "coordinator@demo.mehfil.local", "Goa"),
            ("crd-2", None, "org-2", "Pooja Trivedi", "+91 98250 33445", "pooja.c@demo.mehfil.local", "Ahmedabad"),
            ("crd-3", None, "org-5", "Mahendra Singh", "+91 98290 44556", "mahendra.c@demo.mehfil.local", "Udaipur"),
            ("crd-4", None, "org-4", "Jigar Patel", "+91 98251 55667", "jigar.c@demo.mehfil.local", "Vapi"),
        ]
        for c in coords:
            conn.execute(
                "INSERT INTO coordinators (id,user_id,organiser_id,name,phone,email,city,active,created_at) VALUES (?,?,?,?,?,?,?,1,?)",
                (*c, ts),
            )

        # 8. Properties (42 canonical properties, including hero property `prop-casa-coral` offered by 20 vendors!)
        prop_types = ["Private Pool Villa", "Luxury Farmhouse", "Heritage Haveli", "Boutique Resort", "Beachfront Estate", "Hillside Chalet"]
        prop_names = [
            "Casa Coral Cliffs Villa", "Saffron Palms Pool Estate", "Verbena Valley Manor", "Aravalli Mirror Courtyard",
            "Tithal Breeze Farmhouse", "Devka Horizon Villa", "Dudhani Mist Retreat", "Sanand Banyan Villa",
            "Alibaug Driftwood Estate", "Pawna Infinity House", "Igatpuri Cloud Deck", "Anjuna Sunset Haven",
            "Assagao Courtyard Villa", "Pichola Royal Haveli", "Amer Stone Manor", "Sam Dunes Oasis Camp",
            "Solang Cedar Chalet", "Ganga Riverside Glamp", "Alleppey Emerald Boat", "Munnar Tea Glasshouse",
        ]
        properties = []
        for i in range(42):
            pid = "prop-casa-coral" if i == 0 else f"prop-{i+1}"
            d = dest_by_name["Goa"] if i == 0 else domestic_dests[i % len(domestic_dests)]
            pname = prop_names[i % len(prop_names)] + ("" if i < len(prop_names) else f" {i // len(prop_names) + 1}")
            ptype = "Private Pool Villa" if i == 0 else prop_types[i % len(prop_types)]
            max_g = 12 if i == 0 else rng.choice([8, 10, 12, 16, 20, 30])
            loud_ok = 1 if (i == 0 or i % 4 != 2) else 0  # Every 4th villa restricts loud music -> great compatibility test!
            curfew = "22:00" if loud_ok else "20:00 (Indoor acoustic only)"
            wday = 28000 if i == 0 else rng.choice([14000, 18000, 22000, 28000, 35000, 48000])
            wknd = int(wday * 1.25)
            has_pool = 1 if (i == 0 or ptype in ("Private Pool Villa", "Luxury Farmhouse", "Boutique Resort", "Beachfront Estate")) else 0
            cover = IMG_VILLAS[i % len(IMG_VILLAS)]
            amenities = ["Wi-Fi", "AC Bedrooms", "Private Kitchen", "Caretaker", "Parking", "Backup Generator"]
            if has_pool:
                amenities.insert(0, "Private Swimming Pool")
            if loud_ok:
                amenities.append("Dedicated Sound Corner")
            rules = [
                f"Maximum guest capacity strictly {max_g} guests.",
                f"Check-in 2:00 PM / Check-out 11:00 AM.",
                f"Noise curfew: {curfew}.",
                "Government photo ID mandatory for all guests.",
            ]
            if d[3] == "Gujarat":
                rules.append("Strictly alcohol-free premises under Gujarat Prohibition Act.")
            conn.execute(
                """INSERT INTO properties
                (id,name,property_type,destination_id,city,address,lat,lng,bedrooms,bathrooms,beds,max_guests,has_pool,parking,noise_curfew_time,loud_music_allowed,event_permissions,amenities_json,house_rules_json,security_deposit,weekday_price,weekend_price,check_in,check_out,cover_image,gallery_json,rating,review_count,owner_vendor_id,is_demo)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1)""",
                (
                    pid, pname, ptype, d[0], d[2],
                    f"{'Vagator Cliff Road, North Goa' if i == 0 else f'Prime Celebration Zone, {d[2]}'}",
                    round(15.5 + (i % 8) * 1.1, 4), round(72.8 + (i % 6) * 0.6, 4),
                    5 if i == 0 else rng.choice([3, 4, 5, 6]),
                    5 if i == 0 else rng.choice([3, 4, 5, 6]),
                    6 if i == 0 else rng.choice([4, 6, 8, 10]),
                    max_g, has_pool, 1, curfew, loud_ok,
                    "Private gatherings permitted with host prior notice" if loud_ok else "Quiet luxury stay ONLY — No loud DJ/speakers",
                    json.dumps(amenities), json.dumps(rules),
                    15000 if i == 0 else 10000,
                    wday, wknd, "14:00", "11:00",
                    cover, json.dumps([cover, IMG_VILLAS[(i+1) % len(IMG_VILLAS)], IMG_VILLAS[(i+2) % len(IMG_VILLAS)]]),
                    4.92 if i == 0 else round(rng.uniform(4.45, 4.95), 2),
                    148 if i == 0 else rng.randint(12, 120),
                    vendor_ids_by_cat["property"][i % len(vendor_ids_by_cat["property"])],
                ),
            )
            properties.append((pid, pname, ptype, d[0], d[2], max_g, has_pool, loud_ok, wday, cover, curfew))

        # 9. Standalone Services (for Build Your Own & individual bookings)
        # 24 individual experiences + modular services per category
        svc_defs = [
            ("svc-villa-goa", "vnd-prop-1", "accommodation", "Casa Coral Cliffs 5BHK Villa Buyout", "Goa", "dest-goa", 28000, "per night", 2, 12, 24, 0, 0, IMG_VILLAS[0]),
            ("svc-villa-lon", "vnd-prop-2", "accommodation", "Pawna Infinity Heated Pool Villa", "Lonavala", "dest-lonavala", 24000, "per night", 2, 12, 24, 0, 0, IMG_VILLAS[1]),
            ("svc-villa-daman", "vnd-prop-3", "accommodation", "Devka Horizon Beachfront Estate", "Daman", "dest-daman", 18000, "per night", 2, 14, 24, 0, 0, IMG_VILLAS[2]),
            ("svc-villa-ahm", "vnd-prop-4", "accommodation", "Sanand Banyan Luxury Farmhouse (Alcohol-Free)", "Ahmedabad", "dest-ahmedabad", 16000, "per night", 2, 16, 24, 0, 0, IMG_VILLAS[3]),
            ("svc-villa-udai", "vnd-prop-5", "accommodation", "Pichola Royal Courtyard Haveli", "Udaipur", "dest-udaipur", 36000, "per night", 2, 10, 24, 0, 0, IMG_VILLAS[4]),
            ("svc-food-bbq", "vnd-cat-1", "food", "Gourmet Live BBQ & Artisan Mocktails", "Goa", "dest-goa", 950, "per person", 6, 40, 4, 0, 0, IMG_PARTY[3]),
            ("svc-food-jain", "vnd-cat-5", "food", "Pure Veg & Jain Royal Feast Counter", "Ahmedabad", "dest-ahmedabad", 750, "per person", 6, 50, 4, 0, 0, IMG_PARTY[3]),
            ("svc-food-chef", "vnd-cat-2", "food", "Private Villa Chef (3 Meals + Grazing Board)", "Lonavala", "dest-lonavala", 1200, "per person", 4, 25, 12, 0, 0, IMG_PARTY[3]),
            ("svc-dj-bolly", "vnd-dj-1", "entertainment", "Live DJ + JBL Line Array & Club Lighting", "Goa", "dest-goa", 12000, "per event", 4, 50, 4, 1, 0, IMG_PARTY[1]),
            ("svc-dj-acoustic", "vnd-dj-7", "entertainment", "Acoustic Duo & Bonfire Live Jam (Curfew-Safe)", "Lonavala", "dest-lonavala", 8500, "per event", 2, 30, 3, 0, 0, IMG_PARTY[2]),
            ("svc-dj-sufi", "vnd-dj-3", "entertainment", "Sufi & Vinyl Dusk Ensemble", "Udaipur", "dest-udaipur", 15000, "per event", 4, 40, 3, 0, 0, IMG_PARTY[2]),
            ("svc-act-yacht", "vnd-dj-14", "activities", "Private Sunset Yacht Charter (3 Hours)", "Goa", "dest-goa", 24000, "per group", 2, 15, 3, 0, 1, IMG_PARTY[5]),
            ("svc-act-raft", "vnd-dj-8", "activities", "Ganga White-Water Rafting (16 km + Cliff Jump)", "Rishikesh", "dest-rishikesh", 1400, "per person", 2, 20, 4, 0, 1, IMG_TRIPS[0]),
            ("svc-act-atv", "vnd-dj-10", "activities", "Forest ATV Off-Road Trail & Paintball", "Lonavala", "dest-lonavala", 1600, "per person", 4, 20, 3, 0, 1, IMG_TRIPS[1]),
            ("svc-act-scuba", "vnd-dj-15", "activities", "Grande Island Scuba + Snorkeling", "Goa", "dest-goa", 2800, "per person", 2, 16, 5, 0, 1, IMG_TRIPS[4]),
            ("svc-act-dune", "vnd-dj-12", "activities", "4x4 Dune Bashing & Sunset Camel Safari", "Jaisalmer", "dest-jaisalmer", 1800, "per person", 2, 25, 3, 0, 1, IMG_TRIPS[6]),
            ("svc-act-spa", "vnd-mua-3", "activities", "Bachelorette Private Spa & High-Tea Lounge", "Udaipur", "dest-udaipur", 2200, "per person", 2, 12, 3, 0, 0, IMG_VILLAS[4]),
            ("svc-photo-pre", "vnd-ph-1", "photography", "Candid Couple Shoot + 50 Edited Stills & 2 Reels", "Udaipur", "dest-udaipur", 19999, "per event", 2, 4, 6, 0, 0, IMG_PREWED[0]),
            ("svc-photo-party", "vnd-ph-2", "photography", "Squad Party Aftermovie & 40 Edited Photos", "Goa", "dest-goa", 11999, "per event", 2, 25, 5, 0, 0, IMG_PARTY[0]),
            ("svc-photo-drone", "vnd-ph-3", "photography", "4K Aerial Drone Coverage (DGCA Subject)", "Goa", "dest-goa", 6500, "per event", 1, 50, 3, 0, 1, IMG_PREWED[3]),
            ("svc-mua-hd", "vnd-mua-1", "makeup", "HD Bridal Makeup & Hair Styling (2 Looks)", "Ahmedabad", "dest-ahmedabad", 7500, "per event", 1, 4, 3, 0, 0, IMG_PREWED[2]),
            ("svc-decor-boho", "vnd-mua-2", "decoration", "Boho Marquee Poolside Decor & Balloon Arch", "Goa", "dest-goa", 9500, "per event", 2, 40, 4, 0, 0, IMG_PARTY[0]),
            ("svc-decor-royal", "vnd-mua-5", "decoration", "Warm Candlelight & Floral Mandap Proposal Setup", "Udaipur", "dest-udaipur", 14500, "per event", 2, 12, 4, 0, 0, IMG_PREWED[5]),
            ("svc-tr-urbania", "vnd-tr-1", "transportation", "Force Urbania 12-Seater AC Van (Roundtrip)", "Vapi", "dest-vapi", 14500, "per vehicle", 1, 12, 24, 0, 0, IMG_TRIPS[7]),
            ("svc-tr-innova", "vnd-tr-2", "transportation", "Toyota Innova Crysta Airport & City Transfer", "Goa", "dest-goa", 5500, "per vehicle", 1, 6, 12, 0, 0, IMG_TRIPS[7]),
            ("svc-tr-vintage", "vnd-tr-3", "transportation", "Vintage Open-Top Car Prop (4 Hours)", "Udaipur", "dest-udaipur", 7500, "per event", 1, 3, 4, 0, 0, IMG_TRIPS[7]),
            ("svc-add-album", "vnd-ph-4", "additional", "Archival Leather Photo Album (40 Pages)", "Mumbai", "dest-mumbai", 6500, "per event", 1, 2, 1, 0, 0, IMG_PREWED[4]),
            ("svc-add-host", "vnd-dj-6", "additional", "Interactive Game Host & Emcee (3 Hours)", "Goa", "dest-goa", 6000, "per event", 6, 40, 3, 0, 0, IMG_PARTY[4]),
            ("svc-add-robes", "vnd-mua-4", "additional", "Personalized Satin Squad Robes (10 Pcs)", "Mumbai", "dest-mumbai", 4500, "per group", 4, 15, 1, 0, 0, IMG_PREWED[8]),
        ]
        for s in svc_defs:
            (sid, vid, cat, name, city, did, price, unit, min_g, max_g, dur, loud, weather, img) = s
            conn.execute(
                """INSERT INTO services
                (id,vendor_id,category,name,city,destination_id,description,price,pricing_unit,min_guests,max_guests,duration_hours,setup_hours,teardown_hours,requires_loud_music,weather_dependent,image,gallery_json,status,is_demo,created_at)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'active',1,?)""",
                (sid, vid, cat, name, city, did, f"Managed {cat} service in {city} with clear inclusions & transparent SLA (Demo).",
                 price, unit, min_g, max_g, dur, 1.5 if cat in ("decoration","entertainment") else 0.5, 1.0, loud, weather, img, json.dumps([img]), ts),
            )

        # 10. Packages:
        # 10a. **20 DIFFERENT VENDORS/ORGANISERS OFFERING THE SAME CANONICAL PROPERTY (`prop-casa-coral`, Goa)** -> TEST 6!
        #      This proves canonical deduplication: Marketplace shows 1 primary card with "20 Offers — View All"!
        for i in range(20):
            org_id = f"org-{(i % 10) + 1}"
            vnd_id = vendor_ids_by_cat["property"][i % len(vendor_ids_by_cat["property"])]
            base_cost = 52000 + (i * 1900)
            sell = base_cost + 8500 + (i % 4) * 3500
            if i == 0:
                sell = 78000  # Best Value balanced
            elif i == 1:
                sell = 69500  # Lowest Total Price (stricter cancellation)
            elif i == 2:
                sell = 84000  # Most Flexible cancellation
            flex = "Flexible" if i in (2, 7, 12, 17) else ("Strict" if i in (1, 5, 10) else "Moderate")
            cancel_txt = (
                "Full refund up to 48 hrs prior to check-in" if flex == "Flexible"
                else "50% refund up to 7 days prior" if flex == "Moderate"
                else "Non-refundable within 14 days"
            )
            inclusions = [
                "2 Nights entire Casa Coral Cliffs 5BHK Private Pool Villa",
                "Daily breakfast + 1 live BBQ dinner",
                "Housekeeping & private caretaker",
                "Airport pickup (1 Urbania van)" if i % 2 == 0 else "Parking & villa concierge",
            ]
            if i in (0, 2, 4, 8):
                inclusions.append("Private DJ night (4 hrs, 10 PM outdoor curfew)")
            if i in (0, 3, 6):
                inclusions.append("Party photographer & 2 edited Instagram reels")
            pkg_id = f"pkg-coral-offer-{i+1}"
            conn.execute(
                """INSERT INTO packages
                (id,slug,canonical_property_id,title,tagline,description,vertical,category,occasion,vendor_id,organiser_id,is_organiser_package,supplier_purchase_cost,selling_price,per_person_price,duration_days,duration_nights,duration_hours,guest_min,guest_max,destination_id,city,location_label,cover_image,gallery_json,moods_json,inclusions_json,exclusions_json,itinerary_json,food_menu_json,room_config_json,upgrades_json,faqs_json,cancellation_policy,cancellation_flexibility,security_deposit,instant_confirmation,customizable,has_pool,has_dj,has_photography,has_transport,food_prefs_json,accessibility_json,house_rules_json,music_restriction,alcohol_policy,rating,review_count,bookings_count,sponsored,availability_status,specs_json,is_demo,status,created_at)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,1,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,'published',?)""",
                (
                    pkg_id, f"casa-coral-offer-{i+1}", "prop-casa-coral",
                    "Casa Coral Cliffs — Goa Bachelor Villa Weekend",
                    "5BHK cliffside pool villa in North Goa • compare 20 verified organiser offers",
                    "One canonical property, multiple verified organisers & vendors competing transparently on inclusions, cancellation flexibility, total payable price, and reliability.",
                    "party", "bachelor", "Bachelor Party", vnd_id, org_id,
                    base_cost, sell, round(sell / 10),
                    3, 2, 48, 6, 12, "dest-goa", "Goa", "Vagator Cliff, North Goa",
                    IMG_VILLAS[0], json.dumps([IMG_VILLAS[0], IMG_PARTY[0], IMG_VILLAS[1]]),
                    json.dumps(["party-hard", "beach-vibes", "luxury-escape"]),
                    json.dumps(inclusions),
                    json.dumps(["Commercial alcohol (licensed partner enquiry separate)", "Refundable damage deposit ₹15,000", "Flights"]),
                    json.dumps([
                        {"day": 1, "title": "Check-in & Sunset Pool Jam", "detail": "Arrive 2 PM, welcome mocktails, pool lounge, live BBQ dinner & DJ set until 10 PM curfew."},
                        {"day": 2, "title": "Coastline Excursion & Villa Gala", "detail": "Morning brunch, North Goa beaches or optional yacht charter, themed night party."},
                        {"day": 3, "title": "Recovery Brunch & Checkout", "detail": "Fresh breakfast spread, group reel wrap, 11 AM checkout & airport drop."},
                    ]),
                    json.dumps(["Goan coastal breakfast", "Live charcoal BBQ platter", "Vegetarian & Jain options on request"]),
                    json.dumps({"bedrooms": 5, "bathrooms": 5, "beds": 6, "max_guests": 12}),
                    json.dumps([
                        {"id": "up-yacht", "name": "3-Hour Sunset Yacht Charter", "price": 24000},
                        {"id": "up-drone", "name": "4K Drone Aftermovie", "price": 6500},
                        {"id": "up-chef", "name": "Private Goan Chef Brunch", "price": 7500},
                    ]),
                    json.dumps([
                        {"q": "Why are there 20 offers for this villa?", "a": "Multiple verified organisers package the same canonical property with different inclusions, pricing, and cancellation flexibility so you get zero duplicate clutter and fair comparison."},
                        {"q": "Are loud DJs allowed late night?", "a": "Outdoor amplified music stops strictly at 10:00 PM per Supreme Court & Goa Pollution Control rules."},
                    ]),
                    cancel_txt, flex, 15000,
                    1 if i in (0, 2, 4, 8) else 0, 1, 1,
                    1 if i in (0, 2, 4, 8) else 0,
                    1 if i in (0, 3, 6) else 0,
                    1 if i % 2 == 0 else 0,
                    json.dumps(["Veg", "Non-Veg", "Jain"]),
                    json.dumps(["Ground-floor bedroom"]),
                    json.dumps(["Max 12 guests strictly", "Valid photo ID for all guests", "10 PM outdoor sound curfew"]),
                    "Outdoor cutoff 10:00 PM sharp",
                    "Alcohol-free default; licensed partner bar enquiry subject to Goa Excise verification",
                    round(4.45 + (0.48 if i == 0 else (i % 6) * 0.07), 2),
                    18 + (i * 5),
                    30 + (20 - i) * 3,
                    1 if i == 19 else 0,
                    "Available",
                    json.dumps({"offer_rank_tag": "Best Value" if i == 0 else ("Lowest Price" if i == 1 else ("Most Flexible" if i == 2 else "Verified Offer"))}),
                    ts,
                ),
            )

        # 10b. 44 Bachelor & Bachelorette Party Packages (covering all 16 domestic destinations & budgets!)
        party_templates = [
            ("Bachelor Pool Villa Bash", "party", "bachelor", "Bachelor Party", 2, 1, 10, 65000, ["party-hard", "beach-vibes"]),
            ("Bachelorette Boho Pool Soirée", "party", "bachelorette", "Bachelorette Party", 2, 1, 8, 54000, ["chill-relax", "romantic"]),
            ("Budget Farmhouse Bonfire Hangout", "party", "bachelor", "Bachelor Party", 1, 0, 8, 28000, ["budget-friendly", "chill-relax"]),
            ("Sunset Yacht & Club Weekend", "party", "bachelor", "Bachelor Party", 3, 2, 10, 145000, ["luxury-escape", "party-hard"]),
            ("Adventure Squad Expedition", "party", "bachelor", "Adventure Trip", 3, 2, 10, 89000, ["adventure", "mountain-escape"]),
            ("Surprise Bride-to-Be Staycation", "party", "bachelorette", "Surprise Celebration", 2, 1, 8, 48000, ["romantic", "bollywood"]),
            ("Royal Heritage Squad Night", "party", "bachelor", "Luxury Celebration", 2, 1, 12, 132000, ["royal", "luxury-escape"]),
            ("Camping & Acoustic Bonfire Night", "party", "bachelor", "Camping & Bonfire", 2, 1, 8, 34000, ["adventure", "budget-friendly"]),
            ("Bollywood Retro Theme Villa Party", "party", "bachelorette", "Bachelorette Party", 2, 1, 10, 62000, ["bollywood", "party-hard"]),
            ("Beach Shack & Water Sports Escape", "party", "bachelor", "Beach Party", 3, 2, 10, 96000, ["beach-vibes", "adventure"]),
            ("Weekend Villa Retreat & Spa", "party", "bachelorette", "Weekend Getaway", 3, 2, 8, 78000, ["chill-relax", "luxury-escape"]),
        ]
        for i in range(44):
            tpl = party_templates[i % len(party_templates)]
            d = domestic_dests[i % len(domestic_dests)]
            prop = properties[1 + (i % (len(properties) - 1))]
            city = d[2]
            is_guj = d[3] == "Gujarat"
            title = f"{city} {tpl[0]}" if i < 16 else f"{city} {tpl[0]} — {['Edition II', 'Prime', 'Squad Pro', 'Deluxe'][i % 4]}"
            price = int(tpl[7] * (0.85 if is_guj else 1.0) * (0.9 + (i % 4) * 0.12))
            guests = tpl[6]
            per_p = round(price / guests)
            pkg_id = f"pkg-party-{i+1}"
            img = IMG_PARTY[i % len(IMG_PARTY)] if i % 2 == 0 else IMG_VILLAS[i % len(IMG_VILLAS)]
            alcohol_txt = "Strictly Alcohol-Free (Gujarat Prohibition Act)" if is_guj else "Alcohol-free default; licensed bar enquiry separate"
            inclusions = [
                f"{tpl[4]}D/{tpl[5]}N private stay at {prop[1]} ({city})",
                f"Curated meals & {'artisan mocktail bar' if is_guj else 'welcome beverages'}",
                "Dedicated on-ground event coordinator & safety kit",
                "Party games & warm fairy-light ambience",
            ]
            if i % 2 == 0:
                inclusions.append("Live DJ / Acoustic sound setup (curfew-compliant)")
            if i % 3 == 0:
                inclusions.append("Aftermovie photographer + 2 vertical reels")
            conn.execute(
                """INSERT INTO packages
                (id,slug,canonical_property_id,title,tagline,description,vertical,category,occasion,vendor_id,organiser_id,is_organiser_package,supplier_purchase_cost,selling_price,per_person_price,duration_days,duration_nights,duration_hours,guest_min,guest_max,destination_id,city,location_label,cover_image,gallery_json,moods_json,inclusions_json,exclusions_json,itinerary_json,food_menu_json,room_config_json,upgrades_json,faqs_json,cancellation_policy,cancellation_flexibility,security_deposit,instant_confirmation,customizable,has_pool,has_dj,has_photography,has_transport,food_prefs_json,accessibility_json,house_rules_json,music_restriction,alcohol_policy,rating,review_count,bookings_count,sponsored,availability_status,specs_json,is_demo,status,created_at)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,1,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,'published',?)""",
                (
                    pkg_id, f"party-{i+1}-{d[1]}", prop[0], title,
                    f"{tpl[4]}D/{tpl[5]}N • Up to {guests} guests • {alcohol_txt[:36]}",
                    f"Designed for unforgettable {tpl[3].lower()} groups in {city}. Includes verified accommodation, transparent pricing, and mandatory safety checks.",
                    tpl[1], tpl[2], tpl[3],
                    vendor_ids_by_cat["property"][i % len(vendor_ids_by_cat["property"])],
                    f"org-{(i % 10) + 1}",
                    int(price * 0.80), price, per_p,
                    tpl[4], tpl[5], tpl[4] * 12,
                    max(4, guests - 4), min(prop[5], guests + 2),
                    d[0], city, f"{prop[1]}, {city}",
                    img, json.dumps([img, IMG_VILLAS[(i+1) % len(IMG_VILLAS)], IMG_PARTY[(i+2) % len(IMG_PARTY)]]),
                    json.dumps(tpl[8]),
                    json.dumps(inclusions),
                    json.dumps(["Flights/intercity train", "Refundable security deposit", "Unlisted add-ons / regulated beverages"]),
                    json.dumps([
                        {"day": 1, "title": "Arrival, Mocktails & Sunset Setup", "detail": f"Check-in at {prop[1]}, group welcome, games, dinner & celebration."},
                        {"day": 2, "title": "Signature Experience & Wrap" if tpl[5] <= 1 else "Full-Day Adventure & Theme Night", "detail": f"Local {city} highlights, leisure pool/lounge time & photo wrap."},
                    ]),
                    json.dumps(["Welcome mocktails", "Chef breakfast & dinner", "Jain / Veg / Non-Veg custom menu"]),
                    json.dumps({"bedrooms": max(2, guests // 3), "bathrooms": max(2, guests // 3), "beds": max(3, guests // 2), "max_guests": min(prop[5], guests + 2)}),
                    json.dumps([
                        {"id": f"up-{i}-tr", "name": "Private Urbania Roundtrip Transfer", "price": 14500},
                        {"id": f"up-{i}-ph", "name": "Event Reels & Photo Team", "price": 11999},
                        {"id": f"up-{i}-dec", "name": "Custom Theme Decor Upgrade", "price": 8500},
                    ]),
                    json.dumps([{"q": "Is this package customizable?", "a": "Yes! Open Build Your Own or click Customize Package to swap DJ, meals, decor, or transport."}]),
                    "Full refund up to 48 hrs prior" if i % 3 == 0 else "50% refund up to 7 days prior",
                    "Flexible" if i % 3 == 0 else ("Moderate" if i % 3 == 1 else "Strict"),
                    10000, 1 if i % 2 == 0 else 0, 1,
                    prop[6], 1 if i % 2 == 0 else 0, 1 if i % 3 == 0 else 0, 1 if i % 4 == 0 else 0,
                    json.dumps(["Veg", "Jain", "Non-Veg"] if not is_guj else ["Veg", "Jain", "Vegan"]),
                    json.dumps(["Step-free patio", "Ground floor room"]),
                    json.dumps([f"Max {prop[5]} guests", "ID verification required", "No glassware inside pool"]),
                    prop[10], alcohol_txt,
                    round(rng.uniform(4.45, 4.96), 2), rng.randint(15, 160), rng.randint(8, 95),
                    1 if i in (0, 6) else 0,
                    "Available" if i % 9 != 8 else "Limited Slots",
                    json.dumps({"venue_type": prop[2], "party_theme": tpl[0]}),
                    ts,
                ),
            )

        # 10c. 32 Pre-Wedding Studio Concepts across all 13 concepts!
        for i in range(32):
            c_slug, c_name, c_city = STUDIO_CONCEPTS[i % len(STUDIO_CONCEPTS)]
            tier_name, sell_p, dur_h, outfits, locs, photos_q, film_m = [
                ("Essential Mini", 7999, 3, 1, 1, 25, 0),
                ("Classic Story", 19999, 6, 2, 2, 55, 1.5),
                ("Cinematic Look", 44999, 10, 3, 2, 95, 3.0),
                ("Royal Production", 115000, 24, 5, 3, 160, 5.5),
            ][i % 4]
            did = dest_by_name.get(c_city, domestic_dests[0])[0]
            vid = vendor_ids_by_cat["photographer"][i % len(vendor_ids_by_cat["photographer"])]
            img = IMG_PREWED[i % len(IMG_PREWED)]
            pkg_id = f"pkg-studio-{i+1}"
            moods = ["romantic"]
            if "royal" in c_slug or "rajasthan" in c_slug:
                moods.append("royal")
            if "bollywood" in c_slug:
                moods.append("bollywood")
            if "beach" in c_slug:
                moods.append("beach-vibes")
            if "mountain" in c_slug:
                moods.append("mountain-escape")
            if "traditional" in c_slug:
                moods.append("traditional")
            if "minimal" in c_slug or "european" in c_slug:
                moods.append("chill-relax")
            if sell_p <= 19999:
                moods.append("budget-friendly")
            if sell_p >= 100000:
                moods.append("luxury-escape")
            conn.execute(
                """INSERT INTO packages
                (id,slug,canonical_property_id,title,tagline,description,vertical,category,occasion,vendor_id,organiser_id,is_organiser_package,supplier_purchase_cost,selling_price,per_person_price,duration_days,duration_nights,duration_hours,guest_min,guest_max,destination_id,city,location_label,cover_image,gallery_json,moods_json,concept_slug,inclusions_json,exclusions_json,itinerary_json,food_menu_json,room_config_json,upgrades_json,faqs_json,cancellation_policy,cancellation_flexibility,security_deposit,instant_confirmation,customizable,has_pool,has_dj,has_photography,has_transport,food_prefs_json,accessibility_json,house_rules_json,music_restriction,alcohol_policy,rating,review_count,bookings_count,sponsored,availability_status,specs_json,is_demo,status,created_at)
                VALUES (?,?,NULL,?,?,?,?,?,?,?,?,0,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,'published',?)""",
                (
                    pkg_id, f"studio-{c_slug}-{i+1}",
                    f"{c_name} — {tier_name}",
                    f"{outfits} Outfits • {locs} Locations • {photos_q} Edited Stills • {c_city}",
                    f"Signature Book-This-Look pre-wedding concept inspired by {c_name}. Includes curated direction, exact deliverable guarantees, location guidance, and private Mehfil Memories gallery delivery.",
                    "studios", "pre-wedding", "Pre-Wedding Shoot", vid, None,
                    int(sell_p * 0.78), sell_p, round(sell_p / 2),
                    1 if dur_h <= 10 else 2, 0 if dur_h <= 10 else 1, dur_h,
                    2, 2, did, c_city, f"Curated {c_name} Sets, {c_city}",
                    img, json.dumps([img, IMG_PREWED[(i+1) % len(IMG_PREWED)], IMG_PREWED[(i+2) % len(IMG_PREWED)]]),
                    json.dumps(moods), c_slug,
                    json.dumps([
                        f"{1 if sell_p < 40000 else 2} Lead Photographer(s) + {'1 Cinematographer' if film_m > 0 else 'Assistant'}",
                        f"{photos_q} colour-graded edited photographs",
                        f"{'3 Reels + ' + str(film_m) + '-min cinematic film' if film_m > 0 else '1 vertical save-the-date reel'}",
                        f"{outfits} outfit changes across {locs} curated location(s)",
                        "Private Mehfil Memories online gallery + 2 revision rounds",
                        "Makeup artist & costume styling guidance" if sell_p >= 44999 else "Posing & wardrobe palette guide",
                    ]),
                    json.dumps(["Heritage monument entry fees if applicable", "Outstation crew travel beyond 30 km", "Printed album (optional add-on)"]),
                    json.dumps([
                        {"day": 1, "title": "Golden Hour Start & Look 1", "detail": "Hair/makeup touch-up, sunrise establishing portraits, wide architectural frames."},
                        {"day": 1, "title": "Look 2 & Cinematic Reels", "detail": "Outfit transition, editorial candid shots, motion teaser clips & sunset wrap."},
                    ]),
                    json.dumps(["Crew refreshments", "Client meals self-arranged unless upgraded"]),
                    json.dumps({"changing_rooms": True, "makeup_room": sell_p >= 19999}),
                    json.dumps([
                        {"id": f"st-up-mua-{i}", "name": "Bridal HD Makeup & Hair Artist", "price": 6500},
                        {"id": f"st-up-drone-{i}", "name": "4K Drone (Subject to DGCA Clearance)", "price": 6500},
                        {"id": f"st-up-alb-{i}", "name": "Archival Flushmount Album (40 pp)", "price": 5999},
                    ]),
                    json.dumps([
                        {"q": "Do we get raw unedited files?", "a": "Raw file access is included on Royal Production tiers and optional on Classic/Essential tiers."},
                        {"q": "Can we restrict public portfolio sharing?", "a": "Yes! Mehfil Memories enforces your portfolio privacy consent strictly."},
                    ]),
                    "Reschedule free once for weather / 50% refund 7 days prior",
                    "Flexible" if i % 2 == 0 else "Moderate",
                    0, 1 if i % 3 == 0 else 0, 1,
                    0, 0, 1, 1 if sell_p >= 100000 else 0,
                    json.dumps(["Veg"]), json.dumps(["Private changing area"]),
                    json.dumps(["Permit rules apply at heritage monuments", "Consent required for drone"]),
                    "Not applicable", "Alcohol-free shoot sets",
                    round(rng.uniform(4.6, 4.98), 2), rng.randint(22, 195), rng.randint(14, 120),
                    1 if i in (0, 3) else 0, "Available",
                    json.dumps({
                        "concept": c_name, "concept_slug": c_slug,
                        "photographers": 1 if sell_p < 40000 else 2,
                        "cinematographers": 1 if film_m > 0 else 0,
                        "edited_photos": photos_q,
                        "film_minutes": film_m,
                        "reels_count": 3 if film_m > 0 else 1,
                        "outfits": outfits,
                        "locations": locs,
                        "raw_files": sell_p >= 100000,
                        "revisions": 2 if sell_p < 100000 else 4,
                        "delivery_days": 10 if sell_p < 40000 else 18,
                        "makeup_included": sell_p >= 44999,
                        "costume_rental": "Included" if sell_p >= 100000 else "Optional add-on",
                        "props": "Curated props included" if sell_p >= 19999 else "Minimal",
                        "drone_included": sell_p >= 100000,
                    }),
                    ts,
                ),
            )

        # 10d. Signature, Moments, Stays, Experiences, Business Packages (24 more rich records!)
        extra_pkgs = [
            ("pkg-sig-1", "Goa Superyacht & Cliff Estate Sovereign", "signature", "signature", "Luxury Celebration", "Goa", "dest-goa", 285000, 12, 3, 2, ["luxury-escape", "beach-vibes", "party-hard"], IMG_VILLAS[0]),
            ("pkg-sig-2", "Udaipur Royal Palace Buyout Affair", "signature", "signature", "Luxury Celebration", "Udaipur", "dest-udaipur", 365000, 14, 3, 2, ["royal", "luxury-escape", "romantic"], IMG_PREWED[6]),
            ("pkg-sig-3", "Manali Private Glass Chalet Escape", "signature", "signature", "Luxury Celebration", "Manali", "dest-manali", 215000, 10, 4, 3, ["mountain-escape", "luxury-escape", "chill-relax"], IMG_TRIPS[1]),
            ("pkg-sig-4", "Jaisalmer Royal Desert Sovereign Camp", "signature", "signature", "Luxury Celebration", "Jaisalmer", "dest-jaisalmer", 198000, 12, 3, 2, ["royal", "adventure", "luxury-escape"], IMG_TRIPS[6]),
            ("pkg-mom-1", "Rooftop Candlelight Proposal Setup", "moments", "moments", "Proposal", "Mumbai", "dest-mumbai", 24999, 2, 1, 0, ["romantic", "something-different"], IMG_PREWED[5]),
            ("pkg-mom-2", "Intimate Garden Anniversary Dinner", "moments", "moments", "Anniversary", "Ahmedabad", "dest-ahmedabad", 18999, 8, 1, 0, ["romantic", "chill-relax"], IMG_PREWED[4]),
            ("pkg-mom-3", "Milestone Birthday Poolside Bash", "moments", "moments", "Birthday", "Surat", "dest-surat", 34999, 15, 1, 0, ["party-hard", "bollywood"], IMG_PARTY[0]),
            ("pkg-mom-4", "Pastel Floral Baby Shower Brunch", "moments", "moments", "Baby Shower", "Vadodara" if "Vadodara" in dest_by_name else "Ahmedabad", "dest-ahmedabad", 29999, 20, 1, 0, ["traditional", "chill-relax"], IMG_PREWED[9]),
            ("pkg-biz-1", "Lonavala Leadership Offsite (20 Pax)", "business", "business", "Corporate Offsite", "Lonavala", "dest-lonavala", 185000, 20, 2, 1, ["chill-relax", "adventure"], IMG_VILLAS[2]),
            ("pkg-biz-2", "Goa Annual Team Celebration (30 Pax)", "business", "business", "Annual Celebration", "Goa", "dest-goa", 340000, 30, 3, 2, ["beach-vibes", "party-hard"], IMG_PARTY[4]),
            ("pkg-biz-3", "Rishikesh Team-Building Rafting Retreat", "business", "business", "Team Building", "Rishikesh", "dest-rishikesh", 145000, 18, 2, 1, ["adventure", "mountain-escape"], IMG_TRIPS[0]),
            ("pkg-exp-1", "Private Sunset Catamaran Cruise", "experiences", "experiences", "Yacht Experience", "Goa", "dest-goa", 24000, 12, 1, 0, ["beach-vibes", "luxury-escape"], IMG_PARTY[5]),
            ("pkg-exp-2", "Alleppey Luxury Houseboat Day Charter", "experiences", "experiences", "Water Experience", "Kerala", "dest-kerala", 28000, 10, 1, 0, ["chill-relax", "romantic"], IMG_TRIPS[3]),
            ("pkg-exp-3", "Ganga Rapid Rafting & Cliff Jump Pack", "experiences", "experiences", "Adventure Activity", "Rishikesh", "dest-rishikesh", 14000, 10, 1, 0, ["adventure", "budget-friendly"], IMG_TRIPS[0]),
            ("pkg-exp-4", "Private Chef 7-Course Tasting Night", "experiences", "experiences", "Private Dining", "Mumbai", "dest-mumbai", 22000, 10, 1, 0, ["luxury-escape", "romantic"], IMG_PARTY[3]),
            ("pkg-exp-5", "Daman Sunset Beach Picnic & Acoustic Duo", "experiences", "experiences", "Beach Experience", "Daman", "dest-daman", 12500, 8, 1, 0, ["chill-relax", "beach-vibes", "budget-friendly"], IMG_PARTY[5]),
            ("pkg-exp-6", "Silvassa Stargazing Camp & Bonfire Dinner", "experiences", "experiences", "Camping & Bonfire", "Silvassa", "dest-silvassa", 11000, 8, 2, 1, ["adventure", "something-different", "budget-friendly"], IMG_TRIPS[2]),
            ("pkg-exp-7", "Jaipur Vintage Car Heritage Sunset Tour", "experiences", "experiences", "Heritage Experience", "Jaipur", "dest-jaipur", 16500, 4, 1, 0, ["royal", "romantic", "something-different"], IMG_TRIPS[7]),
            ("pkg-stay-1", "Casa Verde Heated Pool Stay", "stays", "stays", "Private Villa", "Lonavala", "dest-lonavala", 26000, 12, 2, 1, ["chill-relax", "party-hard"], IMG_VILLAS[1]),
            ("pkg-stay-2", "Devka Sea Breeze Boutique Villa", "stays", "stays", "Beach Property", "Daman", "dest-daman", 18500, 10, 2, 1, ["beach-vibes", "budget-friendly"], IMG_VILLAS[2]),
            ("pkg-stay-3", "Aravalli Quiet Luxury Heritage Stay", "stays", "stays", "Heritage Property", "Udaipur", "dest-udaipur", 42000, 8, 2, 1, ["royal", "romantic"], IMG_VILLAS[4]),
            ("pkg-stay-4", "Sanand Green Courtyard Farmhouse", "stays", "stays", "Farmhouse", "Ahmedabad", "dest-ahmedabad", 16500, 16, 2, 1, ["budget-friendly", "chill-relax"], IMG_VILLAS[3]),
            ("pkg-stay-5", "Vapi Mango Grove Weekend Villa", "stays", "stays", "Farmhouse", "Vapi", "dest-vapi", 12999, 12, 2, 1, ["budget-friendly", "chill-relax"], IMG_VILLAS[3]),
            ("pkg-stay-6", "Valsad Tithal Palm Beach Villa", "stays", "stays", "Beach Property", "Valsad", "dest-valsad", 14999, 10, 2, 1, ["beach-vibes", "budget-friendly"], IMG_VILLAS[5]),
        ]
        for idx, ep in enumerate(extra_pkgs):
            pid, title, vert, cat, occ, city, did, sell, gmax, days, nights, moods, img = ep
            is_guj = city in ("Vapi", "Valsad", "Surat", "Ahmedabad")
            conn.execute(
                """INSERT INTO packages
                (id,slug,canonical_property_id,title,tagline,description,vertical,category,occasion,vendor_id,organiser_id,is_organiser_package,supplier_purchase_cost,selling_price,per_person_price,duration_days,duration_nights,duration_hours,guest_min,guest_max,destination_id,city,location_label,cover_image,gallery_json,moods_json,inclusions_json,exclusions_json,itinerary_json,food_menu_json,room_config_json,upgrades_json,faqs_json,cancellation_policy,cancellation_flexibility,security_deposit,instant_confirmation,customizable,has_pool,has_dj,has_photography,has_transport,food_prefs_json,accessibility_json,house_rules_json,music_restriction,alcohol_policy,rating,review_count,bookings_count,sponsored,availability_status,specs_json,is_demo,status,created_at)
                VALUES (?,?,NULL,?,?,?,?,?,?,?,?,1,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,'published',?)""",
                (
                    pid, pid, title, f"{days}D/{nights}N • Up to {gmax} guests • {city}",
                    f"Curated {vert} offering on Mehfil showcasing {occ.lower()} in {city}. Clearly marked demonstration inventory.",
                    vert, cat, occ, vendor_ids_by_cat["property"][idx % len(vendor_ids_by_cat["property"])],
                    f"org-{(idx % 10) + 1}", int(sell * 0.78), sell, round(sell / max(1, gmax)),
                    days, nights, days * 8, 2, gmax, did, city, f"{city} Curated Venue",
                    img, json.dumps([img, IMG_VILLAS[(idx+1) % len(IMG_VILLAS)]]),
                    json.dumps(moods),
                    json.dumps(["Verified venue/operator slot", "Dedicated Mehfil coordinator support", "Transparent itemised pricing & safety checklist", "Customizable add-ons"]),
                    json.dumps(["Intercity travel", "Refundable damage deposit", "Regulated beverages (separate licensed enquiry)"]),
                    json.dumps([{"day": 1, "title": f"{occ} Highlights", "detail": f"Curated schedule across {city} with dedicated host & check-in support."}]),
                    json.dumps(["Custom Veg/Jain/Non-Veg options"]),
                    json.dumps({"max_guests": gmax, "bedrooms": max(1, gmax // 3)}),
                    json.dumps([{"id": f"ex-up-{idx}", "name": "Photo & Reel Coverage", "price": 9999}]),
                    json.dumps([{"q": "Is this live bookable?", "a": "This is demonstration inventory in local sandbox mode."}]),
                    "Full refund up to 48 hrs prior", "Flexible", 10000 if vert in ("signature","stays") else 0,
                    1, 1, 1 if vert in ("signature","stays") else 0, 1 if vert == "signature" else 0, 1 if vert in ("signature","moments") else 0, 0,
                    json.dumps(["Veg", "Jain"] if is_guj else ["Veg", "Non-Veg", "Jain"]),
                    json.dumps(["Verified accessibility note available on enquiry"]),
                    json.dumps([f"Max {gmax} guests", "Valid ID required"]),
                    "10 PM outdoor curfew",
                    "Strictly alcohol-free (Gujarat)" if is_guj else "Alcohol-free default; licensed vendor enquiry separate",
                    round(rng.uniform(4.65, 4.98), 2), rng.randint(18, 120), rng.randint(12, 85),
                    0, "Available", json.dumps({"vertical": vert}), ts,
                ),
            )

        # 11. Availability Slots — create a tight final slot for TEST 16 (concurrent booking collision!)
        future_date = (datetime.date.today() + datetime.timedelta(days=21)).isoformat()
        conn.execute(
            "INSERT INTO availability_slots (id,resource_type,resource_id,event_date,slot_label,capacity,booked_count,hold_count,status) VALUES (?,?,?,?,?,?,?,?,?)",
            ("slot-final-demo", "package", "pkg-coral-offer-1", future_date, "Full Day", 1, 0, 0, "open"),
        )
        conn.execute(
            "INSERT INTO availability_slots (id,resource_type,resource_id,event_date,slot_label,capacity,booked_count,hold_count,status) VALUES (?,?,?,?,?,?,?,?,?)",
            ("slot-udai-1", "package", "pkg-studio-1", future_date, "Morning Golden Hour", 1, 0, 0, "open"),
        )

        # 12. Ranking Config (sums to 100%!) & Commission Rules
        weights = {
            "requirement_match": 20,
            "availability": 15,
            "total_price": 12,
            "service_quality": 15,
            "verified_reviews": 10,
            "cancellation_history": 8,
            "response_time": 6,
            "distance": 4,
            "booking_history": 5,
            "vendor_reliability": 5,
        }
        conn.execute("INSERT INTO ranking_config (id,weights_json,updated_by,updated_at) VALUES ('default',?,'usr-admin',?)", (json.dumps(weights), ts))
        comm_rows = [
            ("com-party", "party", None, 12.0, 0, 499, 299, 18.0),
            ("com-studios", "studios", None, 14.0, 0, 399, 199, 18.0),
            ("com-stays", "stays", None, 10.0, 0, 299, 249, 18.0),
            ("com-experiences", "experiences", None, 15.0, 0, 199, 149, 18.0),
            ("com-signature", "signature", None, 16.0, 0, 1999, 999, 18.0),
            ("com-business", "business", None, 11.0, 0, 2499, 999, 18.0),
        ]
        for cr in comm_rows:
            conn.execute("INSERT INTO commission_rules (id,category,vendor_id,pct_commission,fixed_commission,planning_fee,convenience_fee,gst_pct,updated_at) VALUES (?,?,?,?,?,?,?,?,?)", (*cr, ts))

        # 13. Coupons
        conn.execute("INSERT INTO coupons (id,code,discount_type,value,min_booking,max_discount,active,uses_count) VALUES ('cpn-1','MEHFIL10','percent',10,15000,5000,1,42)")
        conn.execute("INSERT INTO coupons (id,code,discount_type,value,min_booking,max_discount,active,uses_count) VALUES ('cpn-2','SQUAD2500','fixed',2500,25000,2500,1,19)")
        conn.execute("INSERT INTO coupons (id,code,discount_type,value,min_booking,max_discount,active,uses_count) VALUES ('cpn-3','STUDIOS1500','fixed',1500,10000,1500,1,31)")

        # 14. Feature Flags & AI Config
        flags = [
            ("party_vertical", 1, "Mehfil Party Vertical", "Primary launch vertical for bachelor & bachelorette experiences"),
            ("studios_vertical", 1, "Mehfil Studios Vertical", "Pre-wedding concepts, Book This Look & inspiration board"),
            ("weddings_vertical", 0, "Mehfil Weddings (Future)", "Disabled for initial launch to keep catalog focused"),
            ("ai_planner", 1, "Plan My Mehfil AI Planner", "Rule-based planner with optional LLM provider hook"),
            ("mehfil_reels", 1, "Watch & Book Reels", "Vertical media discovery connected to inventory"),
            ("mehfil_circle", 1, "Mehfil Circle Group Planning", "Collaborative voting, Surprise Mode & split calculator"),
        ]
        for k, e, lbl, dsc in flags:
            conn.execute("INSERT INTO feature_flags (key,enabled,label,description,updated_at) VALUES (?,?,?,?,?)", (k, e, lbl, dsc, ts))
        conn.execute("INSERT INTO ai_config (id,provider,fallback_mode,system_tone,languages_json,max_recommendations,updated_at) VALUES ('default','rule_based_local',1,'Warm, practical, transparent Indian celebration planner','[\"en\",\"hi\",\"hinglish\",\"gu-ready\"]',4,?)", (ts,))

        # 15. Mehfil Reels (12 vertical Watch & Book cards using verified imagery + optional silent CSS motion)
        reel_items = [
            ("reel-1", "Sunset Pool Villa in North Goa", "10 friends • private pool + BBQ + DJ deck", "Villa Tours", IMG_VILLAS[0], "vnd-prop-1", "pkg-coral-offer-1", "prop-casa-coral", "Goa", "₹7,800/person"),
            ("reel-2", "Royal Lake Pichola Golden Hour", "Book This Look • 3 outfits • 2-day shoot", "Pre-Wedding Shoots", IMG_PREWED[6], "vnd-ph-1", "pkg-studio-1", None, "Udaipur", "₹19,999/couple"),
            ("reel-3", "Lonavala Heated Pool Weekend", "2 hrs from Mumbai • bonfire + acoustic set", "Bachelor Parties", IMG_VILLAS[1], "vnd-prop-2", "pkg-party-8", None, "Lonavala", "₹6,999/person"),
            ("reel-4", "Bachelorette Boho Picnic Setup", "Custom robes • grazing table • golden light", "Bachelorette Parties", IMG_PARTY[0], "vnd-mua-2", "pkg-party-2", None, "Daman", "₹6,750/person"),
            ("reel-5", "Behind the Scenes: Bollywood Frame", "Smoke lamps, slow motion & sunset magic", "Behind the Scenes", IMG_PREWED[2], "vnd-ph-2", "pkg-studio-2", None, "Mumbai", "₹19,999/couple"),
            ("reel-6", "Arabian Sea Sunset Yacht Party", "Private 3-hour cruise • curated playlists", "Destination Experiences", IMG_PARTY[5], "vnd-dj-14", "pkg-exp-1", None, "Goa", "₹24,000/group"),
            ("reel-7", "Desert Starlit Transformation", "From bare dune to royal Sufi dinner lounge", "Event Transformations", IMG_TRIPS[6], "vnd-ph-11", "pkg-sig-4", None, "Jaisalmer", "₹16,500/person"),
            ("reel-8", "Adalaj Stepwell Heritage Shoot", "Traditional Gujarati look • morning calm", "Pre-Wedding Shoots", IMG_PREWED[9], "vnd-ph-6", "pkg-studio-6", None, "Ahmedabad", "₹19,999/couple"),
            ("reel-9", "Rishikesh Rapid Rafting Squad Day", "16 km adrenaline + riverside camp bonfire", "Destination Experiences", IMG_TRIPS[0], "vnd-dj-8", "pkg-exp-3", None, "Rishikesh", "₹1,400/person"),
            ("reel-10", "Rooftop Proposal Decor Reveal", "Warm marigolds, candles & fairy lights", "Event Transformations", IMG_PREWED[5], "vnd-mua-5", "pkg-mom-1", None, "Mumbai", "₹24,999/setup"),
            ("reel-11", "Alleppey Backwater Houseboat Morning", "Calm emerald waters & private breakfast", "Destination Experiences", IMG_TRIPS[3], "vnd-ph-7", "pkg-exp-2", None, "Kerala", "₹28,000/charter"),
            ("reel-12", "Silvassa Forest Bonfire Acoustic Night", "30 mins from Vapi • budget squad favorite", "Bachelor Parties", IMG_TRIPS[2], "vnd-dj-7", "pkg-exp-6", None, "Silvassa", "₹1,375/person"),
        ]
        for idx, ri in enumerate(reel_items):
            rid, title, cap, cat, img, vid, pid, prop_id, loc, plbl = ri
            conn.execute(
                """INSERT INTO reels (id,title,caption,category,video_url,poster_image,vendor_id,package_id,property_id,location,price_label,likes_count,saves_count,moderation_status,consent_verified,is_demo,created_at)
                VALUES (?,?,?,?,'',?,?,?,?,?,?,?,?,'approved',1,1,?)""",
                (rid, title, cap, cat, img, vid, pid, prop_id, loc, plbl, 140 + idx * 47, 32 + idx * 19, ts),
            )

        # 16. Mehfil Circle Group (`Rahul's Bachelor Trip` with Surprise Mode!)
        trip_date = (datetime.date.today() + datetime.timedelta(days=45)).isoformat()
        conn.execute(
            """INSERT INTO groups (id,owner_id,name,occasion,destination,event_date,invite_code,surprise_mode,hidden_from_member_ids_json,target_package_id,target_total_amount,sponsorship_mode,description,created_at)
            VALUES ('grp-rahul','usr-customer',"Rahul's Bachelor Trip",'Bachelor Party','Goa',?,'MEHFIL-RAHUL26',1,'["gm-rahul-groom"]','pkg-coral-offer-1',78000,'sponsor_groom','10 friends travelling from Vapi & Mumbai for an epic North Goa weekend!',?)""",
            (trip_date, ts),
        )
        grp_members = [
            ("gm-aarav", "grp-rahul", "usr-customer", "Aarav Mehta", "aarav@demo.mehfil.local", "owner", "GOING", 12000, "equal", 0, 10000),
            ("gm-rahul-groom", "grp-rahul", "usr-customer-2", "Rahul Sharma", "rahul@demo.mehfil.local", "guest_of_honour", "GOING", 0, "sponsored", 0, 0),
            ("gm-kabir", "grp-rahul", None, "Kabir Verma", "kabir@demo.mehfil.local", "co_organiser", "GOING", 15000, "equal", 0, 8667),
            ("gm-rohit", "grp-rahul", None, "Rohit Patel", "rohit@demo.mehfil.local", "member", "GOING", 12000, "equal", 0, 0),
            ("gm-aman", "grp-rahul", None, "Aman Gupta", "aman@demo.mehfil.local", "member", "GOING", 10000, "equal", 0, 8667),
            ("gm-dev", "grp-rahul", None, "Dev Shah", "dev@demo.mehfil.local", "member", "MAYBE", 12000, "equal", 0, 0),
            ("gm-harsh", "grp-rahul", None, "Harsh Joshi", "harsh@demo.mehfil.local", "member", "GOING", 12000, "equal", 0, 0),
            ("gm-neel", "grp-rahul", None, "Neel Parekh", "neel@demo.mehfil.local", "member", "GOING", 15000, "equal", 0, 8667),
            ("gm-siddh", "grp-rahul", None, "Siddh Nair", "siddh@demo.mehfil.local", "member", "GOING", 12000, "equal", 0, 0),
            ("gm-yash", "grp-rahul", None, "Yash Kapoor", "yash@demo.mehfil.local", "member", "GOING", 12000, "equal", 0, 0),
        ]
        for gm in grp_members:
            conn.execute(
                "INSERT INTO group_members (id,group_id,user_id,name,email,role,rsvp_status,budget_pref,share_mode,custom_share_amount,amount_paid,joined_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",
                (*gm, ts),
            )
        conn.execute("INSERT INTO group_items (id,group_id,item_type,item_id,title,image,price,hidden_in_surprise,added_by,created_at) VALUES ('gi-1','grp-rahul','package','pkg-coral-offer-1','Casa Coral Cliffs — Goa Villa Weekend',?,78000,0,'Aarav Mehta',?)", (IMG_VILLAS[0], ts))
        conn.execute("INSERT INTO group_items (id,group_id,item_type,item_id,title,image,price,hidden_in_surprise,added_by,created_at) VALUES ('gi-2','grp-rahul','package','pkg-exp-1','SURPRISE: Sunset Yacht Charter for Rahul!',?,24000,1,'Kabir Verma',?)", (IMG_PARTY[5], ts))
        conn.execute("INSERT INTO group_polls (id,group_id,question,poll_type,options_json,hidden_in_surprise,created_by,created_at) VALUES ('poll-1','grp-rahul','Which Day 2 activity should we lock?','activity',?,0,'Aarav Mehta',?)", (json.dumps([{"id":"opt-1","label":"Private Yacht Charter"},{"id":"opt-2","label":"Scuba + Snorkeling"},{"id":"opt-3","label":"Beach Club Sundowner"}]), ts))
        conn.execute("INSERT INTO group_polls (id,group_id,question,poll_type,options_json,hidden_in_surprise,created_by,created_at) VALUES ('poll-2','grp-rahul','Surprise cake theme for Rahul (hidden from groom!)?','surprise',?,1,'Kabir Verma',?)", (json.dumps([{"id":"opt-a","label":"Cricket Legend Jersey Cake"},{"id":"opt-b","label":"Vintage Guitar Theme"}]), ts))
        conn.execute("INSERT INTO group_votes VALUES ('poll-1','gm-aarav','opt-1',?)", (ts,))
        conn.execute("INSERT INTO group_votes VALUES ('poll-1','gm-kabir','opt-1',?)", (ts,))
        conn.execute("INSERT INTO group_votes VALUES ('poll-1','gm-rohit','opt-3',?)", (ts,))
        conn.execute("INSERT INTO group_announcements (id,group_id,author_name,message,hidden_in_surprise,created_at) VALUES ('ga-1','grp-rahul','Aarav Mehta','Flights/train from Vapi to Goa booked! Final villa poll closes Friday.',0,?)", (ts,))
        conn.execute("INSERT INTO group_announcements (id,group_id,author_name,message,hidden_in_surprise,created_at) VALUES ('ga-2','grp-rahul','Kabir Verma','🤫 Shh! Surprise yacht booked at 5 PM Saturday — keep Rahul busy at lunch.',1,?)", (ts,))

        # 17. Seeded Bookings (incl. Coordinator assigned event & Udaipur Mehfil Memories gallery!)
        b1_date = (datetime.date.today() + datetime.timedelta(days=12)).isoformat()
        b2_date = (datetime.date.today() - datetime.timedelta(days=6)).isoformat()
        b3_date = (datetime.date.today() + datetime.timedelta(days=3)).isoformat()

        conn.execute(
            """INSERT INTO bookings
            (id,booking_code,customer_id,customer_name,customer_email,customer_phone,package_id,organiser_id,coordinator_id,source_type,title,occasion,destination,city,event_date,end_date,slot_label,guests_count,status,subtotal,extra_guest_charges,addons_total,planning_fee,convenience_fee,platform_commission,supplier_cost_total,discount,gst_tax,security_deposit,total_payable,amount_paid,refund_amount,payment_status,idempotency_key,special_requests,cancellation_policy,custom_snapshot_json,timeline_json,memories_status,cover_image,is_demo,created_at,updated_at)
            VALUES ('bk-seed-1','MHF-260101','usr-customer','Aarav Mehta','aarav@demo.mehfil.local','+91 98251 99882','pkg-coral-offer-1','org-1','crd-1','package','Casa Coral Cliffs — Goa Bachelor Villa Weekend','Bachelor Party','Goa','Goa',?,?,'Full Day',10,'CONFIRMED',78000,0,0,499,299,9360,52000,0,14184,15000,107982,36000,0,'PARTIALLY_PAID','idem-seed-1','Early check-in if available; veg & Jain grill counter','Full refund up to 48 hrs prior','{}',?,'Not Applicable',?,1,?,?)""",
            (b1_date, (datetime.date.today() + datetime.timedelta(days=14)).isoformat(),
             json.dumps([
                 {"status": "ENQUIRY", "at": ts, "note": "Submitted enquiry from Mehfil web"},
                 {"status": "AVAILABILITY_CHECK", "at": ts, "note": "Casa Coral Cliffs verified open"},
                 {"status": "PARTIALLY_PAID", "at": ts, "note": "Advance ₹36,000 authorized (Demo Sandbox)"},
                 {"status": "CONFIRMED", "at": ts, "note": "Coordinator Vikram Nair assigned"},
             ]), IMG_VILLAS[0], ts, ts),
        )
        conn.execute(
            """INSERT INTO bookings
            (id,booking_code,customer_id,customer_name,customer_email,customer_phone,package_id,organiser_id,coordinator_id,source_type,title,occasion,destination,city,event_date,end_date,slot_label,guests_count,status,subtotal,extra_guest_charges,addons_total,planning_fee,convenience_fee,platform_commission,supplier_cost_total,discount,gst_tax,security_deposit,total_payable,amount_paid,refund_amount,payment_status,idempotency_key,special_requests,cancellation_policy,custom_snapshot_json,timeline_json,memories_status,memories_share_token,memories_share_expires_at,cover_image,is_demo,created_at,updated_at)
            VALUES ('bk-seed-2','MHF-260102','usr-customer','Aarav Mehta','aarav@demo.mehfil.local','+91 98251 99882','pkg-studio-1','org-5','crd-3','package','Royal Rajasthan — Udaipur Pre-Wedding Shoot','Pre-Wedding Shoot','Udaipur','Udaipur',?,?,'Morning Golden Hour',2,'COMPLETED',19999,0,6500,399,199,2799,15500,0,4878,0,31975,31975,0,'PAID','idem-seed-2','Keep portfolio private until wedding card launch','50% refund up to 7 days prior','{}',?,'Proofs Ready for Selection','mem-share-udai-2026',?,?,1,?,?)""",
            (b2_date, b2_date,
             json.dumps([
                 {"status": "CONFIRMED", "at": ts, "note": "Udaipur shoot slot confirmed"},
                 {"status": "IN_PROGRESS", "at": ts, "note": "Shoot underway at Lake Pichola"},
                 {"status": "COMPLETED", "at": ts, "note": "Proofs uploaded to Mehfil Memories"},
             ]),
             (datetime.datetime.utcnow() + datetime.timedelta(days=14)).replace(microsecond=0).isoformat() + "Z",
             IMG_PREWED[6], ts, ts),
        )
        conn.execute(
            """INSERT INTO bookings
            (id,booking_code,customer_id,customer_name,customer_email,customer_phone,package_id,organiser_id,coordinator_id,source_type,title,occasion,destination,city,event_date,end_date,slot_label,guests_count,status,subtotal,extra_guest_charges,addons_total,planning_fee,convenience_fee,platform_commission,supplier_cost_total,discount,gst_tax,security_deposit,total_payable,amount_paid,refund_amount,payment_status,idempotency_key,special_requests,cancellation_policy,custom_snapshot_json,timeline_json,memories_status,cover_image,is_demo,created_at,updated_at)
            VALUES ('bk-seed-3','MHF-260103','usr-customer-3','Ananya Desai','ananya@demo.mehfil.local','+91 98250 77881','pkg-party-2','org-1','crd-1','package','Goa Bachelorette Boho Pool Soirée','Bachelorette Party','Goa','Goa',?,?,'Full Day',8,'IN_PROGRESS',54000,0,0,499,299,6480,41000,0,9864,10000,74662,74662,0,'PAID','idem-seed-3','Pastel balloons + satin robes ready by 1 PM','50% refund up to 7 days prior','{}',?,'Not Applicable',?,1,?,?)""",
            (b3_date, b3_date,
             json.dumps([{"status": "CONFIRMED", "at": ts, "note": "Booking confirmed"}, {"status": "IN_PROGRESS", "at": ts, "note": "Coordinator live on ground"}]),
             IMG_PARTY[0], ts, ts),
        )

        # Vendor orders for seeded bookings
        vo_rows = [
            ("vo-1", "bk-seed-1", "vnd-prop-1", "svc-villa-goa", "prop-casa-coral", "Coral Crest Estates", "Venue & Pool Villa", 52000, 44000, "CONFIRMED", "SCHEDULED"),
            ("vo-2", "bk-seed-1", "vnd-dj-1", "svc-dj-bolly", None, "DJ VibeCraft", "DJ & Sound Setup", 12000, 8000, "CONFIRMED", "SCHEDULED"),
            ("vo-3", "bk-seed-1", "vnd-cat-1", "svc-food-bbq", None, "Spice Route Kitchen", "BBQ & Mocktail Catering", 14000, 9500, "CONFIRMED", "SCHEDULED"),
            ("vo-4", "bk-seed-2", "vnd-ph-1", "svc-photo-pre", None, "Lumière Frames", "Lead Pre-Wedding Shoot", 19999, 15500, "COMPLETED", "COMPLETED"),
            ("vo-5", "bk-seed-3", "vnd-mua-2", "svc-decor-boho", None, "Kriti Beauty Studio", "Boho Poolside Decor", 9500, 6200, "CONFIRMED", "ARRIVED"),
        ]
        for vo in vo_rows:
            conn.execute(
                "INSERT INTO booking_vendor_orders (id,booking_id,vendor_id,service_id,property_id,provider_name,role_label,amount,supplier_rate,status,arrival_status,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",
                (*vo, ts),
            )

        # Payments & Settlements
        conn.execute("INSERT INTO payments (id,booking_id,user_id,amount,payment_type,method,status,idempotency_key,sandbox_ref,note,created_at) VALUES ('pay-1','bk-seed-1','usr-customer',36000,'ADVANCE','UPI_SANDBOX','SANDBOX_AUTHORIZED','idem-pay-1','SBX-260101-A','33% advance deposit',?)", (ts,))
        conn.execute("INSERT INTO payments (id,booking_id,user_id,amount,payment_type,method,status,idempotency_key,sandbox_ref,note,created_at) VALUES ('pay-2','bk-seed-2','usr-customer',31975,'FULL','CARD_SANDBOX','SANDBOX_AUTHORIZED','idem-pay-2','SBX-260102-F','Full settled payment',?)", (ts,))
        conn.execute("INSERT INTO payments (id,booking_id,user_id,amount,payment_type,method,status,idempotency_key,sandbox_ref,note,created_at) VALUES ('pay-3','bk-seed-3','usr-customer-3',74662,'FULL','UPI_SANDBOX','SANDBOX_AUTHORIZED','idem-pay-3','SBX-260103-F','Full payment',?)", (ts,))
        conn.execute("INSERT INTO settlements (id,booking_id,vendor_id,gross_amount,commission_amount,net_payable,status,created_at) VALUES ('set-1','bk-seed-2','vnd-ph-1',19999,2799,17200,'SETTLED',?)", (ts,))

        # Coordinator Checklists for assigned Goa events
        cl_items = [
            ("vendor_arrival", "Villa keys & caretaker check-in", "Arrival"),
            ("setup_decor", "Decor & fairy lights setup complete", "Setup"),
            ("dj_sound_check", "Sound system & 10 PM curfew limiter check", "Entertainment"),
            ("food_readiness", "Welcome drinks & BBQ station readiness", "Food"),
            ("transport_status", "Airport pickup Urbania van ETA verified", "Transport"),
            ("guest_arrival", "Guest ID verification & welcome briefing", "Guests"),
            ("safety_brief", "Pool safety & first-aid kit inspection", "Safety"),
        ]
        for bid in ("bk-seed-1", "bk-seed-3"):
            for k, lbl, cat in cl_items:
                st = "DONE" if (bid == "bk-seed-3" and k in ("vendor_arrival", "setup_decor")) else "PENDING"
                conn.execute(
                    "INSERT INTO coordinator_checklists (id,booking_id,coordinator_id,item_key,label,category,status,updated_at) VALUES (?,?,?,?,?,?,?,?)",
                    (f"cl-{bid}-{k}", bid, "crd-1", k, lbl, cat, st, ts),
                )

        # Mehfil Memories private gallery for `bk-seed-2` (Udaipur pre-wedding!)
        mem_media = [
            ("mem-1", "bk-seed-2", "Lake Pichola Sunset Frame 01", IMG_PREWED[6], 1, "Shortlisted", "photo"),
            ("mem-2", "bk-seed-2", "City Palace Courtyard Walk 02", IMG_PREWED[0], 1, "Edited Final", "photo"),
            ("mem-3", "bk-seed-2", "Royal Arch Portrait 03", IMG_PREWED[1], 0, "Proof Uploaded", "photo"),
            ("mem-4", "bk-seed-2", "Vintage Car Golden Hour 04", IMG_PREWED[3], 1, "Shortlisted", "photo"),
            ("mem-5", "bk-seed-2", "Editorial Silhouette 05", IMG_PREWED[4], 0, "Proof Uploaded", "photo"),
            ("mem-6", "bk-seed-2", "Save-the-Date Teaser (90s)", IMG_PREWED[2], 1, "In Color Grading", "video"),
        ]
        for m in mem_media:
            conn.execute("INSERT INTO event_memories_media (id,booking_id,title,url,selected_by_customer,status,kind,created_at) VALUES (?,?,?,?,?,?,?,?)", (*m, ts))

        # Quotation Enquiry + 3 competing organiser quotes (for demo!)
        q_date = (datetime.date.today() + datetime.timedelta(days=30)).isoformat()
        conn.execute(
            """INSERT INTO quotations (id,customer_id,customer_name,occasion,destination,event_date,guest_count,budget_total,budget_per_person,required_services_json,special_requirements,status,created_at)
            VALUES ('qt-seed-1','usr-customer','Aarav Mehta','Bachelor Party','Lonavala',?,10,120000,12000,?,'Heated pool, Jain food counter & roundtrip van from Vapi','QUOTED',?)""",
            (q_date, json.dumps(["Private Villa", "DJ & Sound", "Food & BBQ", "Transportation"]), ts),
        )
        qr_rows = [
            ("qr-1", "qt-seed-1", "org-1", None, "Velvet Affairs Collective", 1, 114000, 11400, json.dumps([{"item":"5BHK Heated Pool Villa (2N)","price":56000},{"item":"BBQ + Jain Feast","price":24000},{"item":"DJ & Acoustic","price":14000},{"item":"Urbania Van from Vapi","price":20000}]), json.dumps(["Add drone reel (+₹6,500)"]), "Includes caretaker & 10 PM outdoor curfew briefing.", (datetime.date.today() + datetime.timedelta(days=5)).isoformat(), "SUBMITTED"),
            ("qr-2", "qt-seed-1", "org-6", None, "Sahyadri Escape Crew", 1, 108000, 10800, json.dumps([{"item":"4BHK Valley Pool Villa (2N)","price":48000},{"item":"Home-style Chef + Veg/Jain","price":22000},{"item":"Speaker + Acoustic Duo","price":12000},{"item":"2x Innova Crysta","price":26000}]), json.dumps(["Flexible 48h cancellation upgrade (+₹3,500)"]), "Best value option near Pawna Lake.", (datetime.date.today() + datetime.timedelta(days=4)).isoformat(), "SUBMITTED"),
            ("qr-3", "qt-seed-1", "org-4", None, "South Gujarat Celebrations", 1, 118500, 11850, json.dumps([{"item":"5BHK Infinity Villa (2N)","price":60000},{"item":"Gourmet Grill & Mocktails","price":24500},{"item":"DJ & Lighting","price":14000},{"item":"Luxury Urbania Door-to-Door Vapi","price":20000}]), json.dumps(["Bonus welcome hamper included"]), "Doorstep pickup from Vapi station.", (datetime.date.today() + datetime.timedelta(days=6)).isoformat(), "SUBMITTED"),
        ]
        for qr in qr_rows:
            conn.execute(
                "INSERT INTO quotation_responses (id,quotation_id,organiser_id,vendor_id,provider_name,version,total_price,per_person_price,breakdown_json,alternatives_json,notes,valid_until,status,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
                (*qr, ts),
            )

        # Organiser CRM Leads & Expenses
        leads = [
            ("ld-1", "org-1", "Karan Malhotra", "+91 98201 88112", "Bachelor Party", "Goa", q_date, 12, 160000, "QUOTED", "Wants yacht + cliffside villa"),
            ("ld-2", "org-1", "Neha & Kabir", "+91 98250 11229", "Pre-Wedding Shoot", "Udaipur", q_date, 2, 85000, "NEW", "Royal Rajasthan concept"),
            ("ld-3", "org-1", "TechNova Offsite", "+91 98111 44552", "Corporate Offsite", "Lonavala", q_date, 24, 240000, "NEGOTIATION", "Needs conference deck + DJ evening"),
        ]
        for l in leads:
            conn.execute("INSERT INTO leads (id,organiser_id,customer_name,contact,occasion,destination,event_date,guests,budget,stage,notes,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", (*l, ts))
        conn.execute("INSERT INTO organiser_expenses (id,organiser_id,booking_id,label,category,amount,expense_date) VALUES ('exp-1','org-1','bk-seed-1','Advance to villa owner','Venue',25000,?)", (datetime.date.today().isoformat(),))
        conn.execute("INSERT INTO organiser_expenses (id,organiser_id,booking_id,label,category,amount,expense_date) VALUES ('exp-2','org-1','bk-seed-1','Coordinator travel allowance','Ops',3500,?)", (datetime.date.today().isoformat(),))

        # Demo Reviews (clearly marked is_demo = 1)
        revs = [
            ("rev-1", "package", "pkg-coral-offer-1", "bk-seed-1", "usr-customer", "Aarav M.", IMG_AVATARS[0], "Vapi", 4.9, "Comparing 20 offers for the exact same Goa villa saved our squad almost ₹12,000 AND got us a flexible cancellation term! [Demo review]", 1),
            ("rev-2", "package", "pkg-studio-1", "bk-seed-2", "usr-customer", "Tanvi & Aarav", IMG_AVATARS[1], "Ahmedabad", 5.0, "Our Lake Pichola sunrise shoot felt effortless. Having the private Mehfil Memories gallery to shortlist shots before editing was amazing. [Demo review]", 1),
            ("rev-3", "package", "pkg-party-2", "bk-seed-3", "usr-customer-3", "Ananya D.", IMG_AVATARS[3], "Surat", 4.8, "Boho decor, mocktail bar, zero hidden charges. Our coordinator kept everything right on schedule. [Demo review]", 1),
            ("rev-4", "package", "pkg-party-1", None, None, "Rohan S.", IMG_AVATARS[2], "Mumbai", 4.7, "Clean farmhouse, helpful staff, and super smooth split calculator for 10 friends. [Demo review]", 0),
        ]
        for r in revs:
            conn.execute("INSERT INTO reviews (id,target_type,target_id,booking_id,user_id,user_name,user_avatar,city,rating,comment,verified_booking,is_demo,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,1,?)", (*r, ts))

        # Initial Wishlist & Notifications
        conn.execute("INSERT INTO wishlists (user_id,item_type,item_id,created_at) VALUES ('usr-customer','package','pkg-coral-offer-1',?)", (ts,))
        conn.execute("INSERT INTO wishlists (user_id,item_type,item_id,created_at) VALUES ('usr-customer','package','pkg-studio-1',?)", (ts,))
        add_notification(conn, "usr-customer", "customer", "QUOTATION_RECEIVED", "3 Organiser Quotations Ready", "Compare quotes for your Lonavala bachelor party under ₹12,000/person.", "in_app", {"quotation_id": "qt-seed-1"})
        add_notification(conn, "usr-customer", "customer", "PHOTOGRAPHY_DELIVERY", "Udaipur Proofs Ready in Mehfil Memories", "6 proofs uploaded for MHF-260102. Shortlist your favourites or request revisions.", "email_preview", {"to": "aarav@demo.mehfil.local", "booking": "MHF-260102"})
        add_notification(conn, "usr-customer", "customer", "GROUP_INVITATION", "Surprise Poll Active in Rahul's Bachelor Trip", "Vote on the hidden surprise cake theme — hidden from Rahul via Surprise Mode!", "whatsapp_preview", {"group": "grp-rahul"})
        add_notification(conn, "usr-admin", "admin", "VENDOR_VERIFICATION", "3 Photographer Profiles Pending KYC", "Review pending partner applications in the Admin Console.", "in_app")
        log_audit(conn, "system", "system", "SEED_COMPLETE", "database", "mehfil.db", {"destinations": len(DESTINATIONS), "properties": len(properties)})

        conn.execute("COMMIT;")
        return True
    except Exception:
        conn.execute("ROLLBACK;")
        raise
    finally:
        conn.close()

if __name__ == "__main__":
    force = "--reset" in sys.argv
    did = seed_all(force=force)
    conn = get_conn()
    counts = {t: conn.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0] for t in [
        "destinations", "properties", "vendors", "organisers", "coordinators",
        "packages", "services", "reels", "groups", "bookings", "reviews"
    ]}
    by_vcat = dict(conn.execute("SELECT category, COUNT(*) FROM vendors GROUP BY category").fetchall())
    conn.close()
    print("Seed executed:" if did else "Already seeded (use --reset to rebuild):", counts)
    print("Vendors by category:", by_vcat)
