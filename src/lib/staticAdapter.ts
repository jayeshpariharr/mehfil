/**
 * Browser-side Static Demo Adapter for Mehfil
 * Activated automatically on GitHub Pages (VITE_STATIC_DEMO=true or *.github.io)
 * or when no live Python REST backend is reachable.
 *
 * Uses the exact public-safe JSON snapshot exported from server/mehfil.db
 * (./demo-snapshot.json, password hashes stripped) + localStorage persistence
 * so the shareable prototype URL stays 100% interactive across devices.
 */

const STORE_KEY = 'mehfil_static_demo_state_v1';

interface StaticState {
  snap: any;
  wishlist: string[];
  recent: string[];
  savedReels: string[];
  follows: string[];
  customPlans: any[];
  holds: any[];
  readNotifications: string[];
  sessions: Record<string, any>;
  tickets: any[];
  refunds: any[];
}

let cachedPromise: Promise<StaticState> | null = null;

function nowIso() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function randId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

async function loadState(): Promise<StaticState> {
  if (cachedPromise) return cachedPromise;
  cachedPromise = (async () => {
    const res = await fetch('./demo-snapshot.json');
    if (!res.ok) throw new Error('Failed to load static demo snapshot');
    const baseSnap = await res.json();
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        return {
          snap: {
            ...baseSnap,
            bookings: saved.bookings ?? baseSnap.bookings,
            vendors: saved.vendors ?? baseSnap.vendors,
            packages: saved.packages ?? baseSnap.packages,
            services: saved.services ?? baseSnap.services,
            groups: saved.groups ?? baseSnap.groups,
            group_members: saved.group_members ?? baseSnap.group_members,
            group_items: saved.group_items ?? baseSnap.group_items,
            group_votes: saved.group_votes ?? baseSnap.group_votes,
            quotations: saved.quotations ?? baseSnap.quotations,
            quotation_responses: saved.quotation_responses ?? baseSnap.quotation_responses,
            reviews: saved.reviews ?? baseSnap.reviews,
            coupons: saved.coupons ?? baseSnap.coupons,
            feature_flags: saved.feature_flags ?? baseSnap.feature_flags,
            categories: saved.categories ?? baseSnap.categories,
            ranking_weights: saved.ranking_weights ?? baseSnap.ranking_weights,
            commission_rules: saved.commission_rules ?? baseSnap.commission_rules,
            organiser_private_suppliers: saved.organiser_private_suppliers ?? baseSnap.organiser_private_suppliers,
            leads: saved.leads ?? baseSnap.leads,
            organiser_expenses: saved.organiser_expenses ?? baseSnap.organiser_expenses,
            notifications: saved.notifications ?? baseSnap.notifications,
            audit_logs: saved.audit_logs ?? baseSnap.audit_logs,
            users: saved.users ?? baseSnap.users,
          },
          wishlist: saved.wishlist ?? baseSnap.wishlists ?? [],
          recent: saved.recent ?? [],
          savedReels: saved.savedReels ?? [],
          follows: saved.follows ?? [],
          customPlans: saved.customPlans ?? [],
          holds: saved.holds ?? [],
          readNotifications: saved.readNotifications ?? [],
          sessions: saved.sessions ?? {},
          tickets: saved.tickets ?? [],
          refunds: saved.refunds ?? [],
        };
      }
    } catch {
      // ignore corrupted localStorage
    }
    return {
      snap: baseSnap,
      wishlist: baseSnap.wishlists || [],
      recent: [],
      savedReels: [],
      follows: [],
      customPlans: [],
      holds: [],
      readNotifications: [],
      sessions: {},
      tickets: [],
      refunds: [],
    };
  })();
  return cachedPromise;
}

function persistState(st: StaticState) {
  try {
    localStorage.setItem(
      STORE_KEY,
      JSON.stringify({
        bookings: st.snap.bookings,
        vendors: st.snap.vendors,
        packages: st.snap.packages,
        services: st.snap.services,
        groups: st.snap.groups,
        group_members: st.snap.group_members,
        group_items: st.snap.group_items,
        group_votes: st.snap.group_votes,
        quotations: st.snap.quotations,
        quotation_responses: st.snap.quotation_responses,
        reviews: st.snap.reviews,
        coupons: st.snap.coupons,
        feature_flags: st.snap.feature_flags,
        categories: st.snap.categories,
        ranking_weights: st.snap.ranking_weights,
        commission_rules: st.snap.commission_rules,
        organiser_private_suppliers: st.snap.organiser_private_suppliers,
        leads: st.snap.leads,
        organiser_expenses: st.snap.organiser_expenses,
        notifications: st.snap.notifications,
        audit_logs: st.snap.audit_logs,
        users: st.snap.users,
        wishlist: st.wishlist,
        recent: st.recent,
        savedReels: st.savedReels,
        follows: st.follows,
        customPlans: st.customPlans,
        holds: st.holds,
        readNotifications: st.readNotifications,
        sessions: st.sessions,
        tickets: st.tickets,
        refunds: st.refunds,
      })
    );
  } catch {
    // ignore quota errors
  }
}

function makeHttpError(status: number, error: string, data?: any) {
  const err: any = new Error(error);
  err.status = status;
  err.data = data ?? { error };
  return err;
}

function getAuthUser(st: StaticState, token: string | null) {
  if (!token) return null;
  const uid = st.sessions[token];
  if (!uid) return null;
  return st.snap.users.find((u: any) => u.id === uid) || null;
}

// ------------------------------------------------------------------
// 1. Fair Ranking & Canonical Deduplication
// ------------------------------------------------------------------
function computeRankingScore(pkg: any, vendor: any, weights: Record<string, number>, ctx: any) {
  const wVals = Object.values(weights || {});
  const wSum = wVals.reduce((a, b) => a + Number(b || 0), 0) || 100;
  const norm = (k: string) => (Number((weights || {})[k] || 0) / wSum) * 100;

  let match = 55;
  const qCity = String(ctx.city || '').trim().toLowerCase();
  if (qCity && qCity !== 'all' && String(pkg.city || '').toLowerCase().includes(qCity)) match += 20;
  const qOcc = String(ctx.occasion || '').trim().toLowerCase();
  if (qOcc && qOcc !== 'all' && `${pkg.occasion || ''} ${pkg.category || ''} ${pkg.vertical || ''}`.toLowerCase().includes(qOcc)) match += 15;
  if (ctx.guests) {
    const g = Number(ctx.guests);
    if (g >= (pkg.guest_min || 1) && g <= (pkg.guest_max || 999)) match += 10;
  }
  match = Math.min(100, match);

  const avail = pkg.availability_status === 'Available' ? 95 : pkg.availability_status === 'Limited Slots' ? 65 : 30;
  const pp = pkg.per_person_price || pkg.selling_price || 10000;
  const maxB = Number(ctx.budget_per_person || 20000);
  const priceScore = Math.max(
    20,
    Math.min(100, pp <= maxB ? 75 + 25 * (1 - Math.max(0, pp - maxB * 0.4) / Math.max(1, maxB * 0.6)) : Math.max(25, 75 - ((pp - maxB) / Math.max(1, maxB)) * 50))
  );
  const quality = Math.min(100, ((Number(pkg.rating) || 4.5) / 5) * 100);
  const reviews = Math.min(100, 40 + Math.min(60, (Number(pkg.review_count) || 0) * 0.45));
  const cancelScore = Math.max(20, 100 - (Number(vendor?.cancellation_rate) || 1.5) * 12);
  const respScore = Math.max(20, 100 - ((Number(vendor?.response_time_mins) || 40) / 180) * 70);
  const distScore = qCity && String(pkg.city || '').toLowerCase().includes(qCity) ? 92 : 65;
  const bkCnt = Number(pkg.bookings_count || 0);
  const historyScore = bkCnt < 15 ? 72 : Math.min(100, 60 + bkCnt * 0.45);
  let reliability = vendor?.verified_badge ? 92 : 68;
  if (pkg.instant_confirmation) reliability = Math.min(100, reliability + 6);

  const r1 = (n: number) => Math.round(n * 10) / 10;
  const breakdown: Record<string, number> = {
    requirement_match: r1(match),
    availability: r1(avail),
    total_price: r1(priceScore),
    service_quality: r1(quality),
    verified_reviews: r1(reviews),
    cancellation_history: r1(cancelScore),
    response_time: r1(respScore),
    distance: r1(distScore),
    booking_history: r1(historyScore),
    vendor_reliability: r1(reliability),
  };
  const total = Object.keys(breakdown).reduce((sum, k) => sum + (breakdown[k] * norm(k)) / 100, 0);
  return { score: Math.round(total * 100) / 100, breakdown };
}

function groupCanonicalPackages(rankedItems: any[]) {
  const groups: Record<string, any[]> = {};
  const singles: any[] = [];
  for (const item of rankedItems) {
    const cpid = item.canonical_property_id;
    if (!cpid) singles.push({ ...item, offer_count: 1, offers: [], comparison_tags: [] });
    else (groups[cpid] = groups[cpid] || []).push(item);
  }
  const flexRank: Record<string, number> = { Flexible: 3, Moderate: 2, Strict: 1 };
  const result: any[] = [];
  for (const offers of Object.values(groups)) {
    if (offers.length === 1) {
      result.push({ ...offers[0], offer_count: 1, offers: [], comparison_tags: [] });
      continue;
    }
    const sorted = [...offers].sort((a, b) => (b.ranking_score || 0) - (a.ranking_score || 0));
    const lowest = [...sorted].sort((a, b) => a.selling_price - b.selling_price)[0];
    const mostFlex = [...sorted].sort(
      (a, b) => (flexRank[b.cancellation_flexibility] || 1) - (flexRank[a.cancellation_flexibility] || 1) || (b.ranking_score || 0) - (a.ranking_score || 0)
    )[0];
    const bestValue = sorted[0];
    const compact = sorted.map((o) => {
      const tags: string[] = [];
      if (o.id === bestValue.id) tags.push('Best Value');
      if (o.id === lowest.id) tags.push('Lowest Total Price');
      if (o.id === mostFlex.id) tags.push('Most Flexible');
      return {
        id: o.id,
        title: o.title,
        organiser_id: o.organiser_id,
        organiser_name: o.organiser_name || o.vendor_name || 'Verified Partner',
        selling_price: o.selling_price,
        per_person_price: o.per_person_price,
        security_deposit: o.security_deposit || 0,
        cancellation_flexibility: o.cancellation_flexibility || 'Moderate',
        cancellation_policy: o.cancellation_policy || '',
        inclusions: o.inclusions || [],
        rating: o.rating || 4.6,
        review_count: o.review_count || 0,
        instant_confirmation: !!o.instant_confirmation,
        has_dj: !!o.has_dj,
        has_photography: !!o.has_photography,
        has_transport: !!o.has_transport,
        ranking_score: o.ranking_score || 0,
        ranking_breakdown: o.ranking_breakdown || {},
        sponsored: !!o.sponsored,
        tags,
      };
    });
    result.push({
      ...bestValue,
      offer_count: compact.length,
      lowest_offer_price: lowest.selling_price,
      best_value_price: bestValue.selling_price,
      most_flexible_price: mostFlex.selling_price,
      offers: compact,
      comparison_tags: ['Best Value', 'Lowest Total Price', 'Most Flexible'],
    });
  }
  return [...result, ...singles].sort((a, b) => (b.ranking_score || 0) - (a.ranking_score || 0));
}

// ------------------------------------------------------------------
// 2. Intelligent Compatibility Engine
// ------------------------------------------------------------------
function checkCompatibility(st: StaticState, payload: any) {
  const issues: any[] = [];
  const guests = Number(payload.guests_count || 2);
  const city = String(payload.city || '').trim();
  const eventDate = String(payload.event_date || '').trim();
  const nights = Number(payload.duration_nights || 1);
  const budget = Number(payload.budget || 0);
  const prop = payload.property_id ? st.snap.properties.find((p: any) => p.id === payload.property_id) : null;
  const svcIds: string[] = payload.service_ids || [];
  const services = st.snap.services.filter((s: any) => svcIds.includes(s.id));
  const includedTags: string[] = (payload.already_included || []).map((t: any) => String(t).toLowerCase());

  if (prop) {
    const maxG = Number(prop.max_guests || 999);
    if (guests > maxG) {
      issues.push({
        severity: 'BLOCKING CONFLICT',
        code: 'VENUE_CAPACITY_EXCEEDED',
        title: `Guest count (${guests}) exceeds venue limit (${maxG})`,
        message: `${prop.name} strictly allows up to ${maxG} guests.`,
        suggestion: `Reduce guests to ${maxG} or switch to a larger farmhouse/resort venue.`,
      });
    } else if (guests === maxG) {
      issues.push({
        severity: 'RECOMMENDATION',
        code: 'VENUE_AT_MAX_CAPACITY',
        title: 'Venue at exact maximum capacity',
        message: `All ${maxG} spots at ${prop.name} are occupied.`,
        suggestion: 'Confirm extra mattresses or reserve a backup room before adding friends.',
      });
    }
  }

  const seenCats: Record<string, any[]> = {};
  for (const s of services) {
    (seenCats[s.category] = seenCats[s.category] || []).push(s);
    if (guests < Number(s.min_guests || 1)) {
      issues.push({
        severity: 'WARNING',
        code: 'SERVICE_MIN_GUESTS',
        title: `${s.name} requires min ${s.min_guests} guests`,
        message: `Your group has ${guests} guests; minimum billing for ${s.min_guests} guests may apply.`,
        suggestion: 'Add guests or choose an intimate alternative.',
      });
    }
    if (guests > Number(s.max_guests || 999)) {
      issues.push({
        severity: 'BLOCKING CONFLICT',
        code: 'SERVICE_MAX_GUESTS',
        title: `${s.name} supports max ${s.max_guests} guests`,
        message: `For ${guests} guests you will need a second vehicle/unit or upgrade.`,
        suggestion: 'Upgrade capacity or add an extra vehicle/crew unit.',
      });
    }
    if (prop && s.requires_loud_music && !prop.loud_music_allowed) {
      issues.push({
        severity: 'BLOCKING CONFLICT',
        code: 'NOISE_RESTRICTION_CONFLICT',
        title: 'Loud DJ conflicts with venue music rules',
        message: `${prop.name} does NOT permit loud DJ/speakers (${prop.noise_curfew_time}).`,
        suggestion: 'Remove the loud DJ, switch to Acoustic Duo (curfew-safe), or choose a DJ-permitted villa.',
      });
    } else if (prop && s.requires_loud_music && prop.loud_music_allowed) {
      issues.push({
        severity: 'WARNING',
        code: 'MUSIC_CURFEW_NOTICE',
        title: `Outdoor music curfew at ${prop.noise_curfew_time}`,
        message: 'Amplified outdoor sound must stop by curfew per local police/court norms.',
        suggestion: 'Schedule your headline DJ set from 6:00 PM – 10:00 PM and move indoors acoustically after.',
      });
    }
    if (city && String(s.city || '').toLowerCase() !== city.toLowerCase() && s.category !== 'transportation') {
      issues.push({
        severity: 'WARNING',
        code: 'VENDOR_OUTSTATION_RADIUS',
        title: `${s.name} is based in ${s.city}`,
        message: `Your celebration is in ${city}. Outstation crew travel (₹${s.travel_charge_per_km || 18}/km) applies.`,
        suggestion: `Verify travel time or swap for a ${city}-based provider.`,
      });
    }
    if (s.weather_dependent) {
      issues.push({
        severity: 'RECOMMENDATION',
        code: 'WEATHER_DEPENDENT_SERVICE',
        title: `${s.name} is weather-dependent`,
        message: 'High winds, rain, or sea warnings may reschedule outdoor/drone/water activities.',
        suggestion: 'Confirm monsoon/wind rescheduling clause and keep an indoor lounge backup.',
      });
    }
    if (s.category === 'transportation' && includedTags.some((t) => /transport|pickup|urbania|transfer/.test(t))) {
      issues.push({
        severity: 'WARNING',
        code: 'DUPLICATE_TRANSPORT',
        title: 'Transportation already included in base package',
        message: `Adding ${s.name} could cause duplicate vehicle charges.`,
        suggestion: 'Remove duplicate transport unless you need an additional convoy vehicle.',
      });
    }
  }

  for (const [cat, lst] of Object.entries(seenCats)) {
    if ((cat === 'entertainment' || cat === 'accommodation') && lst.length > 1) {
      issues.push({
        severity: 'WARNING',
        code: `DUPLICATE_${cat.toUpperCase()}`,
        title: `Multiple ${cat} selections (${lst.length})`,
        message: 'Check whether their time slots overlap or if you meant to replace the earlier option.',
        suggestion: 'Keep one primary selection or assign separate days/slots.',
      });
    }
  }

  const dest = st.snap.destinations.find((d: any) => d.name.toLowerCase() === city.toLowerCase());
  if (dest && String(dest.state_or_country || '').toLowerCase().includes('gujarat')) {
    if (payload.alcohol_requested) {
      issues.push({
        severity: 'BLOCKING CONFLICT',
        code: 'ALCOHOL_PROHIBITION_GUJARAT',
        title: `Alcohol service prohibited in ${city} (Gujarat)`,
        message: 'Gujarat Prohibition Act 1949 prohibits alcohol service. Standard packages remain strictly alcohol-free.',
        suggestion: 'Switch to our Gourmet Mocktail Bar or select a compliant coastal/interstate destination.',
      });
    } else {
      issues.push({
        severity: 'RECOMMENDATION',
        code: 'ALCOHOL_FREE_DESTINATION',
        title: `${city} runs 100% alcohol-free experiences`,
        message: 'Gourmet mocktail bars & live beverage counters are included by default.',
        suggestion: 'Confirm your preferred welcome mocktail flavours in special notes.',
      });
    }
  }

  if (eventDate) {
    const dt = new Date(eventDate + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (isNaN(dt.getTime())) {
      issues.push({ severity: 'BLOCKING CONFLICT', code: 'INVALID_EVENT_DATE', title: 'Invalid date format', message: 'Use YYYY-MM-DD format.', suggestion: 'Choose a date from the calendar picker.' });
    } else if (dt < today) {
      issues.push({ severity: 'BLOCKING CONFLICT', code: 'PAST_EVENT_DATE', title: 'Selected event date is in the past', message: `${eventDate} cannot be booked.`, suggestion: 'Pick a valid future celebration date.' });
    }
  }

  const estTotal = Number(payload.estimated_total || 0);
  if (budget > 0 && estTotal > budget) {
    issues.push({
      severity: 'WARNING',
      code: 'OVER_BUDGET',
      title: `Estimated total exceeds budget by ₹${(estTotal - budget).toLocaleString('en-IN')}`,
      message: `Current plan: ₹${estTotal.toLocaleString('en-IN')} vs target budget ₹${budget.toLocaleString('en-IN')}.`,
      suggestion: 'Remove optional add-ons, reduce nights, or choose a closer destination like Daman/Silvassa.',
    });
  }

  const blocking = issues.filter((i) => i.severity === 'BLOCKING CONFLICT');
  const warnings = issues.filter((i) => i.severity === 'WARNING');
  const recs = issues.filter((i) => i.severity === 'RECOMMENDATION');
  return {
    can_confirm: blocking.length === 0,
    blocking_count: blocking.length,
    warning_count: warnings.length,
    recommendation_count: recs.length,
    issues,
    summary: blocking.length
      ? `Blocked by ${blocking.length} critical conflict(s) — resolve before booking.`
      : `Compatible to proceed with ${warnings.length} warning(s) & ${recs.length} recommendation(s).`,
  };
}

// ------------------------------------------------------------------
// 3. Rule-Based AI Planner
// ------------------------------------------------------------------
const CITY_ALIASES: Record<string, string> = {
  goa: 'Goa', 'north goa': 'Goa', 'south goa': 'Goa',
  vapi: 'Vapi', daman: 'Daman', silvassa: 'Silvassa', valsad: 'Valsad',
  surat: 'Surat', ahmedabad: 'Ahmedabad', amdavad: 'Ahmedabad',
  mumbai: 'Mumbai', bombay: 'Mumbai', lonavala: 'Lonavala',
  igatpuri: 'Igatpuri', udaipur: 'Udaipur', jaipur: 'Jaipur',
  jaisalmer: 'Jaisalmer', manali: 'Manali', rishikesh: 'Rishikesh',
  kerala: 'Kerala', alleppey: 'Kerala', bali: 'Bali', dubai: 'Dubai',
  thailand: 'Thailand', maldives: 'Maldives', vietnam: 'Vietnam', 'sri lanka': 'Sri Lanka',
};

function runAiPlanner(st: StaticState, message: string, prevState: any) {
  const text = String(message || '').toLowerCase();
  const state: any = { ...(prevState || {}), mandatory: [...(prevState?.mandatory || [])], excluded: [...(prevState?.excluded || [])], language_detected: prevState?.language_detected || 'en' };
  if (/chahiye|ke liye|bhai|dost|yaar|kar do|hata|nikal|sasta|rupaye|baje/.test(text)) state.language_detected = 'hinglish';
  else if (/mate|joiye|che|mitro|karcho|banavo/.test(text)) state.language_detected = 'gujarati_translit';

  const mFrom = text.match(/(?:from|se)\s+([a-z]+)/);
  if (mFrom && CITY_ALIASES[mFrom[1]]) state.origin = CITY_ALIASES[mFrom[1]];
  const mChg = text.match(/change\s+([a-z]+)\s+to\s+([a-z]+)/);
  if (mChg && CITY_ALIASES[mChg[2]]) state.destination = CITY_ALIASES[mChg[2]];
  else {
    for (const [alias, canon] of Object.entries(CITY_ALIASES)) {
      if (new RegExp(`\\b(?:in|at|to|near|trip to)\\s+${alias}\\b`).test(text)) { state.destination = canon; break; }
    }
    if (!state.destination) {
      for (const [alias, canon] of Object.entries(CITY_ALIASES)) {
        if (new RegExp(`\\b${alias}\\b`).test(text) && canon !== state.origin) { state.destination = canon; break; }
      }
    }
  }
  if (/near vapi|vapi ke paas/.test(text)) { state.destination = 'Daman'; state.origin = 'Vapi'; }

  if (/bachelorette|bride|girls trip|bridal shower/.test(text)) { state.occasion = 'Bachelorette Party'; state.vertical = 'party'; }
  else if (/bachelor|stag|boys trip|groom/.test(text)) { state.occasion = 'Bachelor Party'; state.vertical = 'party'; }
  else if (/pre-wedding|pre wedding|prewedding|couple shoot|photoshoot/.test(text)) { state.occasion = 'Pre-Wedding Shoot'; state.vertical = 'studios'; }
  else if (/birthday|bday|anniversary|proposal/.test(text)) { state.occasion = 'Moments Celebration'; state.vertical = 'moments'; }
  else if (/corporate|office|team outing|offsite/.test(text)) { state.occasion = 'Corporate Offsite'; state.vertical = 'business'; }
  else if (/pool|villa|farmhouse|dj|yacht|bonfire|party/.test(text)) { state.occasion = state.occasion || 'Group Celebration'; state.vertical = state.vertical || 'party'; }

  const mG = text.match(/(\d{1,3})\s*(?:friends|friend|people|guests|pax|members|dost|log|mitro|guys|girls)/);
  if (mG) state.guests = Math.max(1, Math.min(100, Number(mG[1])));
  else if (/couple/.test(text)) state.guests = 2;

  if (/two nights|2 night|2n/.test(text)) state.nights = 2;
  else if (/three nights|3 night|3n/.test(text)) state.nights = 3;
  else if (/one night|1 night|1n/.test(text)) state.nights = 1;
  else if (/weekend/.test(text)) state.nights = 2;

  const mPP = text.match(/(?:under|budget|within|rs\.?|₹)?\s*([\d,]+)\s*(k)?\s*(?:per person|pp|\/person|each|per head|prati vyakti)/);
  if (mPP) {
    let val = Number(mPP[1].replace(/,/g, ''));
    if (mPP[2]) val *= 1000;
    state.budget_per_person = val;
    if (state.guests) state.budget_total = val * state.guests;
  } else {
    const mTot = text.match(/(?:under|budget|within|is|total|rs\.?|₹)\s*([\d,]+)\s*(k|lakh|lakhs|l)?/);
    if (mTot) {
      let raw = Number(mTot[1].replace(/,/g, ''));
      const mult = mTot[2] || '';
      if (mult === 'k') raw *= 1000;
      else if (mult === 'lakh' || mult === 'lakhs' || mult === 'l') raw *= 100000;
      if (raw >= 2000) {
        if (raw <= 30000 && (state.guests || 2) >= 6) {
          state.budget_per_person = raw;
          state.budget_total = raw * (state.guests || 10);
        } else {
          state.budget_total = raw;
          if (state.guests) state.budget_per_person = Math.round(raw / state.guests);
        }
      }
    }
  }
  if (/reduce my budget|cheaper|lower budget|sasta|kam budget/.test(text)) {
    state.budget_per_person = state.budget_per_person ? Math.max(3500, Math.floor(state.budget_per_person * 0.8)) : 9000;
    state.budget_total = state.budget_per_person * (state.guests || 10);
  }

  const featureMap: Record<string, string[]> = {
    pool: ['pool', 'swimming'],
    villa: ['villa', 'farmhouse', 'stay', 'resort'],
    dj: ['dj', 'music', 'sound'],
    yacht: ['yacht', 'boat', 'cruise'],
    food: ['food', 'catering', 'bbq', 'dinner', 'meals', 'khana'],
    transportation: ['transport', 'transportation', 'bus', 'van', 'urbania', 'car', 'pickup'],
    photography: ['photo', 'photographer', 'video', 'reels', 'shoot'],
    jain: ['jain'],
    veg: ['veg', 'vegetarian'],
  };
  const mandatory = new Set<string>(state.mandatory);
  const excluded = new Set<string>(state.excluded);
  for (const [feat, kws] of Object.entries(featureMap)) {
    if (kws.some((k) => new RegExp(`\\b(?:remove|no|without|drop|skip)\\s+(?:the\\s+|a\\s+|my\\s+|any\\s+|loud\\s+)?${k}\\b`).test(text) || text.includes(`${k} hata`) || text.includes(`${k} nikal`))) {
      mandatory.delete(feat);
      excluded.add(feat);
    } else if (kws.some((k) => new RegExp(`\\b${k}\\b`).test(text))) {
      excluded.delete(feat);
      mandatory.add(feat);
    }
  }
  state.mandatory = [...mandatory].sort();
  state.excluded = [...excluded].sort();

  const guests = state.guests || 10;
  const dest = state.destination;
  const vertical = state.vertical;
  const bpp = state.budget_per_person || (state.budget_total ? Math.round(state.budget_total / Math.max(1, guests)) : 15000);
  const vMap = Object.fromEntries(st.snap.vendors.map((v: any) => [v.id, v]));
  const weights = st.snap.ranking_weights || {};

  const candidates: any[] = [];
  for (const p of st.snap.packages) {
    if (vertical && p.vertical !== vertical && !(vertical === 'party' && (p.vertical === 'party' || p.vertical === 'stays'))) continue;
    const cityMatch = Boolean(dest && String(p.city || '').toLowerCase().includes(dest.toLowerCase()));
    let adjPrice = p.selling_price;
    const adjNotes: string[] = [];
    if (excluded.has('dj') && p.has_dj) { adjPrice = Math.max(5000, adjPrice - 10000); adjNotes.push('DJ removed (−₹10,000 est.)'); }
    if (mandatory.has('yacht') && !String(p.title || '').toLowerCase().includes('yacht')) { adjPrice += 24000; adjNotes.push('3-hr Sunset Yacht added (+₹24,000)'); }
    if (mandatory.has('transportation') && !p.has_transport) { adjPrice += 14500; adjNotes.push('Force Urbania van added (+₹14,500)'); }
    const adjPp = Math.round(adjPrice / Math.max(1, guests));
    const { score } = computeRankingScore(p, vMap[p.vendor_id], weights, { city: dest || 'all', occasion: state.occasion || 'all', guests, budget_per_person: bpp });
    candidates.push({
      id: p.id, title: p.title, city: p.city, vertical: p.vertical, occasion: p.occasion, cover_image: p.cover_image,
      duration_days: p.duration_days, duration_nights: p.duration_nights, guest_max: p.guest_max,
      base_price: p.selling_price, adjusted_total: adjPrice, adjusted_per_person: adjPp,
      budget_utilization_pct: Math.round((adjPp / Math.max(1, bpp)) * 1000) / 10,
      adjustments: adjNotes, inclusions: p.inclusions || [], itinerary: p.itinerary || [],
      rating: p.rating, review_count: p.review_count, has_pool: !!p.has_pool,
      has_dj: !!p.has_dj && !excluded.has('dj'), has_transport: !!p.has_transport || mandatory.has('transportation'),
      alcohol_policy: p.alcohol_policy, score: Math.round((score + (cityMatch ? 20 : 0)) * 100) / 100,
      city_match: cityMatch, canonical_property_id: p.canonical_property_id,
    });
  }

  const seen = new Set<string>();
  const unique = candidates.sort((a, b) => b.score - a.score).filter((c) => {
    const key = c.canonical_property_id || c.id;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  if (!unique.length) {
    return { mode: 'STATIC_DEMO_RULE_BASED', disclosure: 'Interactive browser demo using exported Mehfil inventory (no live LLM or backend connected).', extracted: state, follow_up_questions: [], recommendations: [], reply: 'No exact match found. Try adjusting destination or budget.' };
  }
  const cityPool = unique.filter((c) => c.city_match);
  const pickPool = cityPool.length >= 2 ? cityPool : unique;
  const closest = pickPool[0];
  const lowest = [...pickPool.slice(0, 12)].sort((a, b) => a.adjusted_total - b.adjusted_total)[0];
  const premium = [...pickPool.slice(0, 12)].sort((a, b) => b.adjusted_total - a.adjusted_total)[0];
  const under = pickPool.slice(0, 15).filter((c) => c.adjusted_per_person <= bpp);
  const bestVal = under.length ? [...under].sort((a, b) => b.rating - a.rating)[0] : closest;
  const picked = new Set<string>();
  const recs: any[] = [];
  for (const [label, item] of [['Best Value', bestVal], ['Lowest Total Price', lowest], ['Premium Pick', premium], ['Closest Match', closest]] as [string, any][]) {
    if (!picked.has(item.id)) { picked.add(item.id); recs.push({ ...item, pick_label: label }); }
  }
  for (const c of unique) {
    if (recs.length >= 4) break;
    if (!picked.has(c.id)) { picked.add(c.id); recs.push({ ...c, pick_label: 'Alternative Match' }); }
  }
  const destTxt = dest || 'top destinations';
  const reply = state.language_detected === 'hinglish'
    ? `Perfect! ${guests} logo ke liye ${destTxt} mein ~₹${bpp.toLocaleString('en-IN')}/person budget ke hisaab se ${recs.length} real demo options ready hain.`
    : `Here are ${recs.length} curated options from Mehfil's demo catalogue for ${guests} guests in ${destTxt} around ₹${bpp.toLocaleString('en-IN')}/person. Try "Remove the DJ", "Add a yacht party", "Change Goa to Lonavala", or "Reduce my budget".`;
  const compat = checkCompatibility(st, { guests_count: guests, city: recs[0].city, estimated_total: recs[0].adjusted_total, budget: bpp * guests, duration_nights: state.nights || recs[0].duration_nights || 1 });
  return {
    mode: 'STATIC_DEMO_RULE_BASED',
    disclosure: 'Interactive browser demo using Mehfil\'s deterministic rule-based planner over the exported demo inventory.',
    extracted: state,
    follow_up_questions: [],
    recommendations: recs,
    compatibility_warnings: compat.issues,
    reply,
  };
}

// ------------------------------------------------------------------
// 4. Pricing, Group Splits & Refunds
// ------------------------------------------------------------------
function computeGroupContributions(targetTotal: number, members: any[], sponsorshipMode = 'equal') {
  const total = Math.max(0, Math.round(targetTotal));
  if (!members.length) return { total, shares: [], total_assigned: 0, total_paid: 0, total_outstanding: total, reconciled: true };
  const sharesMap: Record<string, number> = {};
  const paying: string[] = [];
  let remaining = total;
  for (const m of members) {
    const sm = m.share_mode || 'equal';
    if ((sponsorshipMode === 'sponsor_groom' || sponsorshipMode === 'sponsor_bride') && m.role === 'guest_of_honour') sharesMap[m.id] = 0;
    else if (sm === 'sponsored') sharesMap[m.id] = 0;
    else if ((sm === 'partial_sponsor' || sm === 'custom') && Number(m.custom_share_amount || 0) > 0) {
      const amt = Math.max(0, Math.min(remaining, Number(m.custom_share_amount)));
      sharesMap[m.id] = amt;
      remaining -= amt;
    } else paying.push(m.id);
  }
  if (paying.length) {
    const base = Math.floor(remaining / paying.length);
    const rem = remaining - base * paying.length;
    paying.forEach((id, idx) => { sharesMap[id] = base + (idx < rem ? 1 : 0); });
  } else if (remaining > 0) sharesMap[members[0].id] = (sharesMap[members[0].id] || 0) + remaining;
  let totalPaid = 0, totalAssigned = 0;
  const shares = members.map((m) => {
    const exp = sharesMap[m.id] || 0;
    const paid = Number(m.amount_paid || 0);
    totalAssigned += exp;
    totalPaid += paid;
    return { ...m, expected_share: exp, amount_paid: paid, outstanding: Math.max(0, exp - paid), status: exp === 0 ? 'SPONSORED' : paid >= exp ? 'PAID' : paid > 0 ? 'PARTIAL' : 'DUE' };
  });
  return { total, sponsorship_mode: sponsorshipMode, total_assigned: totalAssigned, reconciled: totalAssigned === total, total_paid: totalPaid, total_outstanding: Math.max(0, total - totalPaid), shares };
}

function calcPricing(st: StaticState, body: any) {
  const baseSub = Math.max(0, Number(body.base_subtotal || 0));
  const addons = Math.max(0, Number(body.addons_total || 0));
  const extra = Math.max(0, Number(body.extra_guest_charges || 0));
  const secDep = Math.max(0, Number(body.security_deposit || 0));
  const rule = st.snap.commission_rules.find((r: any) => r.category === body.category) || st.snap.commission_rules[0] || {};
  const pct = Number(rule.pct_commission ?? 12);
  const fixed = Number(rule.fixed_commission ?? 0);
  const planningFee = Number(rule.planning_fee ?? 499);
  const convFee = Number(rule.convenience_fee ?? 299);
  const gstPct = Number(rule.gst_pct ?? 18);
  const gross = baseSub + addons + extra;
  let discount = 0;
  let appliedCoupon: string | null = null;
  if (body.coupon_code) {
    const c = st.snap.coupons.find((cp: any) => cp.active && cp.code.toUpperCase() === String(body.coupon_code).trim().toUpperCase());
    if (c && gross >= Number(c.min_booking)) {
      discount = c.discount_type === 'percent' ? Math.min(Number(c.max_discount), Math.round((gross * Number(c.value)) / 100)) : Math.min(Number(c.max_discount), Number(c.value));
      appliedCoupon = c.code;
    }
  }
  const taxable = Math.max(0, gross - discount) + planningFee + convFee;
  const gstTax = Math.round((taxable * gstPct) / 100);
  const commission = Math.round((gross * pct) / 100) + fixed;
  const totalPayable = taxable + gstTax + secDep;
  return { subtotal: baseSub, addons_total: addons, extra_guest_charges: extra, discount, applied_coupon: appliedCoupon, planning_fee: planningFee, convenience_fee: convFee, gst_pct: gstPct, gst_tax: gstTax, security_deposit: secDep, platform_commission: commission, commission_pct: pct, total_payable: totalPayable, recommended_advance: Math.round(totalPayable * 0.35) };
}

function computeRefund(booking: any, daysBefore = 10): [number, string] {
  const paid = Number(booking.amount_paid || 0);
  if (paid <= 0) return [0, 'No payment captured yet — ₹0 refund due.'];
  const pol = String(booking.cancellation_policy || 'Moderate').toLowerCase();
  if (pol.includes('full refund') || pol.includes('flexible')) {
    const pct = daysBefore >= 2 ? 1 : 0.5;
    return [Math.round(paid * pct), pct === 1 ? 'Flexible policy: 100% refund up to 48 hrs prior.' : 'Late cancellation within 48 hrs: 50% refund.'];
  }
  if (pol.includes('strict') || pol.includes('non-refundable')) {
    const pct = daysBefore >= 14 ? 0.5 : 0;
    return [Math.round(paid * pct), pct > 0 ? 'Strict policy: 50% refund ≥14 days prior.' : 'Strict policy: non-refundable within 14 days.'];
  }
  const pct = daysBefore >= 7 ? 0.5 : 0.25;
  return [Math.round(paid * pct), pct === 0.5 ? 'Moderate policy: 50% refund ≥7 days prior.' : 'Moderate policy: 25% refund within 7 days.'];
}

export async function exportBookingsCsvStatic() {
  const st = await loadState();
  const headers = ['Code', 'Customer', 'Experience', 'City', 'Date', 'Guests', 'Status', 'Subtotal', 'GST', 'RefundableDeposit', 'Commission', 'TotalPayable', 'AmountPaid'];
  const rows = st.snap.bookings.map((b: any) =>
    [b.booking_code, b.customer_name, b.title, b.city, b.event_date, b.guests_count, b.status, b.subtotal, b.gst_tax, b.security_deposit, b.platform_commission, b.total_payable, b.amount_paid]
      .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'mehfil_bookings_demo_export.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ------------------------------------------------------------------
// Main Request Router
// ------------------------------------------------------------------
export async function handleStaticApiRequest<T = any>(rawPath: string, method: string, body?: any, token?: string | null): Promise<T> {
  const st = await loadState();
  const [pathPart, queryPart] = rawPath.split('?');
  const path = pathPart;
  const qs = new URLSearchParams(queryPart || '');
  const q = (k: string, d = '') => qs.get(k) || d;
  const user = getAuthUser(st, token || null);
  const ts = nowIso();
  const vMap = Object.fromEntries(st.snap.vendors.map((v: any) => [v.id, v]));

  if (method === 'GET') {
    if (path === '/api/health') {
      return {
        status: 'ok',
        brand: 'Mehfil',
        demo_mode: true,
        env: 'static_demo',
        counts: {
          destinations: st.snap.destinations.length,
          properties: st.snap.properties.length,
          vendors: st.snap.vendors.length,
          organisers: st.snap.organisers.length,
          coordinators: st.snap.coordinators.length,
          packages: st.snap.packages.length,
          services: st.snap.services.length,
          reels: st.snap.reels.length,
          groups: st.snap.groups.length,
          bookings: st.snap.bookings.length,
          reviews: st.snap.reviews.length,
        },
      } as T;
    }
    if (path === '/api/auth/me') return { user: user || null, demo_mode: true } as T;
    if (path === '/api/categories') return { categories: st.snap.categories } as T;
    if (path === '/api/feature-flags') return { flags: st.snap.feature_flags } as T;
    if (path === '/api/destinations') {
      return {
        destinations: st.snap.destinations.map((d: any) => ({
          ...d,
          packages_count: st.snap.packages.filter((p: any) => p.city.toLowerCase() === d.name.toLowerCase()).length,
          properties_count: st.snap.properties.filter((p: any) => p.city.toLowerCase() === d.name.toLowerCase()).length,
        })),
      } as T;
    }
    if (path.startsWith('/api/destinations/')) {
      const ident = decodeURIComponent(path.slice('/api/destinations/'.length)).toLowerCase();
      const d = st.snap.destinations.find((x: any) => x.id.toLowerCase() === ident || x.slug.toLowerCase() === ident || x.name.toLowerCase() === ident);
      if (!d) throw makeHttpError(404, 'Destination not found');
      return {
        destination: d,
        packages: st.snap.packages.filter((p: any) => p.city.toLowerCase() === d.name.toLowerCase()),
        properties: st.snap.properties.filter((p: any) => p.city.toLowerCase() === d.name.toLowerCase()),
        vendors: st.snap.vendors.filter((v: any) => v.city.toLowerCase() === d.name.toLowerCase()).slice(0, 12),
      } as T;
    }
    if (path === '/api/packages') {
      const vertical = q('vertical');
      const category = q('category');
      const city = q('city');
      const mood = q('mood');
      const concept = q('concept');
      const search = q('q').trim().toLowerCase();
      const maxPp = q('max_pp');
      const maxTotal = q('max_total');
      const guests = q('guests');
      const flexOnly = q('flex');
      const foodPref = q('food');
      const minRating = q('min_rating');
      const sortBy = q('sort', 'recommended');
      const dedupe = q('dedupe', 'true').toLowerCase() !== 'false';
      const page = Math.max(1, Number(q('page', '1')));
      const pageSize = Math.min(100, Math.max(1, Number(q('page_size', '12'))));
      const weights = st.snap.ranking_weights || {};
      const ctx = { city: city || 'all', occasion: category || vertical || 'all', guests, budget_per_person: maxPp ? Number(maxPp) : 25000 };

      const filtered = st.snap.packages
        .filter((p: any) => {
          if (vertical && vertical !== 'all' && p.vertical !== vertical) return false;
          if (category && category !== 'all' && p.category !== category && !String(p.occasion || '').toLowerCase().includes(category.toLowerCase())) return false;
          if (city && city !== 'all' && !String(p.city || '').toLowerCase().includes(city.toLowerCase())) return false;
          if (mood && mood !== 'all' && !(p.moods || []).includes(mood)) return false;
          if (concept && concept !== 'all' && p.concept_slug !== concept) return false;
          if (search && !`${p.title} ${p.city} ${p.occasion} ${p.category} ${p.tagline} ${(p.moods || []).join(' ')}`.toLowerCase().includes(search)) return false;
          if (maxPp && p.per_person_price > Number(maxPp)) return false;
          if (maxTotal && p.selling_price > Number(maxTotal)) return false;
          if (guests && Number(guests) > p.guest_max + 2) return false;
          if (q('has_pool') === '1' && !p.has_pool) return false;
          if (q('has_dj') === '1' && !p.has_dj) return false;
          if (q('has_photo') === '1' && !p.has_photography) return false;
          if (q('has_transport') === '1' && !p.has_transport) return false;
          if (q('instant') === '1' && !p.instant_confirmation) return false;
          if (q('customizable') === '1' && !p.customizable) return false;
          if (flexOnly && flexOnly !== 'all' && String(p.cancellation_flexibility || '').toLowerCase() !== flexOnly.toLowerCase()) return false;
          if (foodPref && foodPref !== 'all' && !(p.food_prefs || []).map((f: string) => f.toLowerCase()).includes(foodPref.toLowerCase())) return false;
          if (minRating && Number(p.rating) < Number(minRating)) return false;
          return true;
        })
        .map((p: any) => {
          const { score, breakdown } = computeRankingScore(p, vMap[p.vendor_id], weights, ctx);
          return { ...p, ranking_score: score, ranking_breakdown: breakdown };
        });

      const rawTotal = filtered.length;
      const items = dedupe ? groupCanonicalPackages(filtered) : filtered.sort((a: any, b: any) => b.ranking_score - a.ranking_score);
      if (sortBy === 'price_low') items.sort((a: any, b: any) => a.selling_price - b.selling_price);
      else if (sortBy === 'price_high') items.sort((a: any, b: any) => b.selling_price - a.selling_price);
      else if (sortBy === 'rating') items.sort((a: any, b: any) => b.rating - a.rating || b.review_count - a.review_count);
      else if (sortBy === 'popular') items.sort((a: any, b: any) => b.bookings_count - a.bookings_count);
      else if (sortBy === 'recent') items.sort((a: any, b: any) => String(b.created_at).localeCompare(String(a.created_at)));
      else if (sortBy === 'best_value') items.sort((a: any, b: any) => b.rating * 20 - b.per_person_price / 1500 - (a.rating * 20 - a.per_person_price / 1500));
      else items.sort((a: any, b: any) => b.ranking_score - a.ranking_score);

      const start = (page - 1) * pageSize;
      return { items: items.slice(start, start + pageSize), total: items.length, raw_listings_count: rawTotal, deduplicated: dedupe, page, page_size: pageSize, ranking_weights: weights } as T;
    }
    if (path.startsWith('/api/packages/')) {
      const pid = decodeURIComponent(path.slice('/api/packages/'.length));
      const p = st.snap.packages.find((x: any) => x.id === pid || x.slug === pid);
      if (!p) throw makeHttpError(404, 'Package not found');
      let offers: any[] = [];
      if (p.canonical_property_id) {
        const sibs = st.snap.packages.filter((s: any) => s.canonical_property_id === p.canonical_property_id).map((s: any) => {
          const { score, breakdown } = computeRankingScore(s, vMap[s.vendor_id], st.snap.ranking_weights || {}, { city: s.city, guests: s.guest_max });
          return { ...s, ranking_score: score, ranking_breakdown: breakdown };
        });
        const grouped = groupCanonicalPackages(sibs);
        if (grouped.length) offers = grouped[0].offers || [];
      }
      const prop = p.canonical_property_id ? st.snap.properties.find((pr: any) => pr.id === p.canonical_property_id) || null : null;
      const revs = st.snap.reviews.filter((r: any) => r.target_id === p.id || r.target_type === 'package').slice(0, 8);
      const similar = st.snap.packages.filter((sm: any) => sm.vertical === p.vertical && sm.id !== p.id && (!p.canonical_property_id || sm.canonical_property_id !== p.canonical_property_id)).slice(0, 4);
      const slots = (st.snap.availability_slots || []).filter((sl: any) => sl.resource_id === p.id);
      return { package: { ...p, offers }, property: prop, offers, reviews: revs, similar, slots } as T;
    }
    if (path === '/api/services') {
      const cat = q('category');
      const city = q('city');
      const services = st.snap.services.filter((s: any) => (!cat || cat === 'all' || s.category === cat) && (!city || city === 'all' || s.city.toLowerCase() === city.toLowerCase()));
      return { services } as T;
    }
    if (path === '/api/properties') {
      const city = q('city');
      return { properties: st.snap.properties.filter((p: any) => !city || city === 'all' || p.city.toLowerCase() === city.toLowerCase()) } as T;
    }
    if (path === '/api/vendors') {
      const cat = q('category');
      return { vendors: st.snap.vendors.filter((v: any) => !cat || cat === 'all' || v.category === cat).sort((a: any, b: any) => b.rating - a.rating) } as T;
    }
    if (path === '/api/organisers') return { organisers: st.snap.organisers } as T;
    if (path === '/api/wishlist') return { ids: st.wishlist } as T;
    if (path === '/api/recently-viewed') return { ids: st.recent } as T;
    if (path === '/api/custom-plans') return { plans: st.customPlans } as T;
    if (path === '/api/reels') {
      const cat = q('category');
      const reels = st.snap.reels
        .filter((r: any) => !cat || cat === 'all' || r.category === cat)
        .map((r: any) => ({ ...r, saved: st.savedReels.includes(r.id), following: st.follows.includes(r.vendor_id) }));
      return { reels } as T;
    }
    if (path === '/api/groups') {
      return { groups: st.snap.groups.map((g: any) => ({ ...g, member_count: st.snap.group_members.filter((m: any) => m.group_id === g.id).length })) } as T;
    }
    if (path.startsWith('/api/groups/')) {
      const gid = decodeURIComponent(path.slice('/api/groups/'.length));
      const g = st.snap.groups.find((x: any) => x.id === gid || x.invite_code === gid);
      if (!g) throw makeHttpError(404, 'Group not found');
      const members = st.snap.group_members.filter((m: any) => m.group_id === g.id);
      const asMember = q('as_member');
      const redacted = Boolean(g.surprise_mode && ((asMember && (g.hidden_from || []).includes(asMember)) || (user && members.some((m: any) => m.user_id === user.id && ((g.hidden_from || []).includes(m.id) || m.role === 'guest_of_honour')))));
      const items = st.snap.group_items.filter((i: any) => i.group_id === g.id && (!redacted || !i.hidden_in_surprise));
      const polls = st.snap.group_polls
        .filter((p: any) => p.group_id === g.id && (!redacted || !p.hidden_in_surprise))
        .map((p: any) => {
          const votes = st.snap.group_votes.filter((v: any) => v.poll_id === p.id);
          return { ...p, options: (p.options || []).map((o: any) => ({ ...o, votes: votes.filter((v: any) => v.option_id === o.id).length })), total_votes: votes.length };
        });
      const anns = st.snap.group_announcements.filter((a: any) => a.group_id === g.id && (!redacted || !a.hidden_in_surprise));
      const contribs = computeGroupContributions(g.target_total_amount, members, g.sponsorship_mode);
      return { group: g, members: contribs.shares, contributions: contribs, items, polls, announcements: anns, surprise_redacted: redacted } as T;
    }
    if (path === '/api/quotations') {
      return { quotations: st.snap.quotations.map((qt: any) => ({ ...qt, responses: st.snap.quotation_responses.filter((r: any) => r.quotation_id === qt.id) })) } as T;
    }
    if (path === '/api/bookings') {
      let rows = [...st.snap.bookings];
      if (!user) rows = rows.filter((b: any) => b.customer_id === 'usr-customer');
      else if (user.role === 'coordinator') {
        const crd = st.snap.coordinators.find((c: any) => c.user_id === user.id);
        rows = rows.filter((b: any) => b.coordinator_id === (crd?.id || 'crd-1'));
      } else if (user.role === 'organiser') {
        const org = st.snap.organisers.find((o: any) => o.user_id === user.id);
        rows = rows.filter((b: any) => b.organiser_id === (org?.id || 'org-1'));
      } else if (user.role === 'partner') {
        const vnd = st.snap.vendors.find((v: any) => v.user_id === user.id);
        const vid = vnd?.id || 'vnd-prop-1';
        rows = rows.filter((b: any) => (b.vendor_orders || []).some((vo: any) => vo.vendor_id === vid));
      } else if (user.role !== 'admin') rows = rows.filter((b: any) => b.customer_id === user.id);
      const out = rows.map((b: any) => {
        if (!user || !['admin', 'organiser'].includes(user.role)) {
          const { supplier_cost_total, ...rest } = b;
          return { ...rest, vendor_orders: (b.vendor_orders || []).map(({ supplier_rate, ...vo }: any) => vo) };
        }
        return b;
      });
      return { bookings: out } as T;
    }
    if (path === '/api/notifications') {
      const uid = user?.id || 'usr-customer';
      const role = user?.role || 'customer';
      return { notifications: st.snap.notifications.filter((n: any) => n.user_id === uid || n.role === role).map((n: any) => ({ ...n, is_read: n.is_read || st.readNotifications.includes(n.id) })) } as T;
    }
    if (path === '/api/organiser/overview') {
      if (!user || !['organiser', 'admin'].includes(user.role)) throw makeHttpError(403, 'Switch to Organiser or Admin demo role to view this portal.');
      const org = st.snap.organisers.find((o: any) => o.user_id === user.id) || st.snap.organisers[0];
      const oid = org?.id || 'org-1';
      const bks = st.snap.bookings.filter((b: any) => b.organiser_id === oid);
      const expenses = st.snap.organiser_expenses.filter((e: any) => e.organiser_id === oid);
      const active = bks.filter((b: any) => !['CANCELLED', 'REFUNDED'].includes(b.status));
      const revenue = active.reduce((s: number, b: any) => s + (b.subtotal || 0) + (b.addons_total || 0), 0);
      const supCost = active.reduce((s: number, b: any) => s + (b.supplier_cost_total || 0), 0);
      const expTotal = expenses.reduce((s: number, e: any) => s + (e.amount || 0), 0);
      const pkgs = st.snap.packages.filter((p: any) => p.organiser_id === oid).map((p: any) => ({
        id: p.id, title: p.title, city: p.city, selling_price: p.selling_price,
        supplier_purchase_cost: (st.snap.demo_org_supplier_costs || {})[p.id] ?? Math.round(p.selling_price * 0.78),
        status: p.status, bookings_count: p.bookings_count,
      }));
      return {
        organiser: org,
        private_suppliers: st.snap.organiser_private_suppliers.filter((s: any) => s.organiser_id === oid),
        leads: st.snap.leads.filter((l: any) => l.organiser_id === oid),
        expenses,
        bookings: bks,
        packages: pkgs,
        coordinators: st.snap.coordinators.filter((c: any) => c.organiser_id === oid),
        profitability: { gross_revenue: revenue, supplier_cost: supCost, operating_expenses: expTotal, gross_margin: revenue - supCost, net_profit: revenue - supCost - expTotal },
      } as T;
    }
    if (path === '/api/partner/overview') {
      if (!user || !['partner', 'admin'].includes(user.role)) throw makeHttpError(403, 'Switch to Partner or Admin demo role to view this portal.');
      const vnd = st.snap.vendors.find((v: any) => v.user_id === user.id) || st.snap.vendors.find((v: any) => v.id === 'vnd-prop-1');
      const vid = vnd?.id || 'vnd-prop-1';
      const orders: any[] = [];
      for (const b of st.snap.bookings) {
        for (const vo of b.vendor_orders || []) {
          if (vo.vendor_id === vid) orders.push({ ...vo, booking_code: b.booking_code, event_date: b.event_date, city: b.city, guests_count: b.guests_count, booking_status: b.status, customer_name: b.customer_name });
        }
      }
      return { vendor: vnd, services: st.snap.services.filter((s: any) => s.vendor_id === vid), orders, settlements: (st.snap.settlements || []).filter((s: any) => s.vendor_id === vid), reviews: st.snap.reviews.slice(0, 8) } as T;
    }
    if (path === '/api/admin/overview') {
      if (!user || user.role !== 'admin') throw makeHttpError(403, 'Switch to Admin demo role to view this console.');
      const bks = st.snap.bookings;
      const active = bks.filter((b: any) => !['CANCELLED', 'REFUNDED'].includes(b.status));
      const cancelled = bks.filter((b: any) => ['CANCELLED', 'REFUNDED'].includes(b.status));
      const gbv = active.reduce((s: number, b: any) => s + (b.subtotal || 0) + (b.addons_total || 0) + (b.extra_guest_charges || 0), 0);
      const rev = active.reduce((s: number, b: any) => s + (b.platform_commission || 0) + (b.planning_fee || 0) + (b.convenience_fee || 0), 0);
      const deposits = active.reduce((s: number, b: any) => s + (b.security_deposit || 0), 0);
      const gst = active.reduce((s: number, b: any) => s + (b.gst_tax || 0), 0);
      const discounts = active.reduce((s: number, b: any) => s + (b.discount || 0), 0);
      const refunds = bks.reduce((s: number, b: any) => s + (b.refund_amount || 0), 0);
      const supPay = active.reduce((s: number, b: any) => s + (b.supplier_cost_total || 0), 0);
      return {
        metrics: {
          total_bookings: bks.length, active_bookings: active.length, cancelled_bookings: cancelled.length,
          gross_booking_value: gbv, platform_revenue: rev, deposits_held_not_revenue: deposits, gst_collected: gst,
          discounts_given: discounts, refunds_processed: refunds, supplier_payable: supPay,
          contribution_margin: rev - Math.round(gbv * 0.02), avg_booking_value: Math.round(gbv / Math.max(1, active.length)),
          users_count: st.snap.users.length, vendors_count: st.snap.vendors.length,
          pending_vendors: st.snap.vendors.filter((v: any) => v.verification_status === 'pending').length,
          organisers_count: st.snap.organisers.length, coordinators_count: st.snap.coordinators.length,
          properties_count: st.snap.properties.length, packages_count: st.snap.packages.length, destinations_count: st.snap.destinations.length,
          note: 'Shareable interactive browser demo mode (exported SQLite snapshot + localStorage). Refundable deposits & cancelled bookings are strictly excluded from revenue.',
        },
        ranking_weights: st.snap.ranking_weights,
        commission_rules: st.snap.commission_rules,
        coupons: st.snap.coupons,
        tickets: st.tickets,
        categories: st.snap.categories,
        feature_flags: st.snap.feature_flags,
        ai_config: st.snap.ai_config,
        audit_logs: st.snap.audit_logs.slice(0, 40),
        pending_vendors: [...st.snap.vendors].sort((a: any, b: any) => (a.verification_status === 'pending' ? 0 : 1) - (b.verification_status === 'pending' ? 0 : 1)).slice(0, 40),
      } as T;
    }
    if (path === '/api/reviews') {
      const tid = q('target_id');
      return { reviews: tid ? st.snap.reviews.filter((r: any) => r.target_id === tid) : st.snap.reviews.slice(0, 20) } as T;
    }
    throw makeHttpError(404, `Route not found in demo snapshot: ${path}`);
  }

  // POST handlers
  const b = body || {};
  if (path === '/api/auth/login') {
    const u = st.snap.users.find((x: any) => x.email.toLowerCase() === String(b.email || '').trim().toLowerCase());
    if (!u) throw makeHttpError(401, 'Demo account not found. Try aarav@demo.mehfil.local or Switch Demo Portal.');
    const tok = randId('demo-tok');
    st.sessions[tok] = u.id;
    persistState(st);
    return { token: tok, user: u } as T;
  }
  if (path === '/api/auth/register') {
    const u = { id: randId('usr'), name: b.name || 'Guest', email: b.email || '', phone: b.phone || '', role: b.role || 'customer', city: b.city || 'Ahmedabad', avatar: '', is_demo: 1 };
    st.snap.users.push(u);
    const tok = randId('demo-tok');
    st.sessions[tok] = u.id;
    persistState(st);
    return { token: tok, user: u } as T;
  }
  if (path === '/api/auth/demo-switch') {
    const role = b.role || 'customer';
    const u = st.snap.users.find((x: any) => x.role === role) || st.snap.users[0];
    const tok = randId('demo-tok');
    st.sessions[tok] = u.id;
    persistState(st);
    return { token: tok, user: u } as T;
  }
  if (path === '/api/auth/logout') {
    if (token) delete st.sessions[token];
    persistState(st);
    return { ok: true } as T;
  }
  if (path === '/api/ai-planner') return runAiPlanner(st, b.message, b.state) as T;
  if (path === '/api/compatibility/check') return checkCompatibility(st, b) as T;
  if (path === '/api/pricing/calculate') return calcPricing(st, b) as T;
  if (path === '/api/wishlist/toggle') {
    const idx = st.wishlist.indexOf(b.item_id);
    const saved = idx === -1;
    if (saved) st.wishlist.unshift(b.item_id);
    else st.wishlist.splice(idx, 1);
    persistState(st);
    return { saved } as T;
  }
  if (path === '/api/recently-viewed') {
    if (b.item_id) {
      st.recent = [b.item_id, ...st.recent.filter((x) => x !== b.item_id)].slice(0, 8);
      persistState(st);
    }
    return { ok: true } as T;
  }
  if (path === '/api/custom-plans') {
    const id = b.id || randId('plan');
    const draft = b.draft || {};
    const compat = checkCompatibility(st, { guests_count: draft.guestsCount || 2, city: draft.city || '', event_date: draft.eventDate || '', duration_nights: draft.durationNights || 1, budget: draft.budget || 0, property_id: draft.propertyId, service_ids: (draft.selectedServices || []).map((s: any) => s.id).filter(Boolean), estimated_total: b.total_price || 0, alcohol_requested: draft.alcoholRequested });
    const plan = { id, title: b.title || 'My Custom Mehfil Plan', draft, total_price: Number(b.total_price || 0), per_person_price: Number(b.per_person_price || 0), compatibility: compat, updated_at: ts };
    st.customPlans = [plan, ...st.customPlans.filter((p) => p.id !== id)];
    persistState(st);
    return { id, compatibility: compat } as T;
  }
  if (path === '/api/studios/inspiration') {
    const comb = `${b.label || ''} ${b.reference_url || ''}`.toLowerCase();
    const map: [string, string][] = [['royal', 'royal-rajasthan'], ['palace', 'royal-rajasthan'], ['udaipur', 'royal-rajasthan'], ['bollywood', 'bollywood-romance'], ['beach', 'beach-romance'], ['goa', 'beach-romance'], ['vintage', 'vintage-love'], ['mountain', 'mountain-romance'], ['manali', 'mountain-romance'], ['gujarati', 'traditional-gujarati'], ['south', 'south-indian-traditional'], ['desert', 'desert-romance'], ['europe', 'european-aesthetic'], ['minimal', 'minimal-aesthetic'], ['bali', 'international-destination']];
    const matched = (map.find(([kw]) => comb.includes(kw)) || ['', 'luxury-editorial'])[1];
    return {
      id: randId('insp'),
      matched_concept_slug: matched,
      disclosure: 'Static demo mode: keyword-based matching against curated Mehfil Studios concepts.',
      suggestions: st.snap.packages.filter((p: any) => p.vertical === 'studios' && p.concept_slug === matched).slice(0, 4),
    } as T;
  }
  if (path === '/api/holds') {
    const holdToken = randId('hold');
    const exp = new Date(Date.now() + 15 * 60 * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z');
    const exists = st.holds.some((h) => h.resource_id === b.resource_id && h.event_date === b.event_date && h.slot_label === (b.slot_label || 'Full Day'));
    if (exists) throw makeHttpError(409, 'Slot already temporarily held in this demo browser session');
    st.holds.push({ token: holdToken, resource_type: b.resource_type || 'package', resource_id: b.resource_id, event_date: b.event_date, slot_label: b.slot_label || 'Full Day', expires_at: exp });
    persistState(st);
    return { hold_token: holdToken, expires_at: exp, remaining_after_hold: 0 } as T;
  }
  if (path === '/api/bookings') {
    const pkg = b.package_id ? st.snap.packages.find((p: any) => p.id === b.package_id) : null;
    const guests = Math.max(1, Number(b.guests_count || pkg?.guest_min || 2));
    const edate = b.event_date || new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
    const city = b.city || pkg?.city || 'Goa';
    const category = b.category || pkg?.vertical || 'party';
    const compat = checkCompatibility(st, { guests_count: guests, city, event_date: edate, property_id: b.property_id || pkg?.canonical_property_id, service_ids: b.service_ids || [], alcohol_requested: !!b.alcohol_requested, duration_nights: Number(b.duration_nights || pkg?.duration_nights || 1) });
    if (!compat.can_confirm && !b.save_as_enquiry) throw makeHttpError(422, 'Booking blocked by compatibility engine', { compatibility: compat });
    const baseSub = pkg ? Number(pkg.selling_price) : Number(b.base_subtotal || 0);
    const addonsTotal = (b.addons || []).reduce((s: number, a: any) => s + Number(a.price || 0), 0);
    const extraCharge = pkg ? Math.max(0, guests - Number(pkg.guest_max)) * 2000 : 0;
    const secDep = pkg ? Number(pkg.security_deposit || 0) : (['party', 'stays', 'signature'].includes(category) ? 10000 : 0);
    const pricing = calcPricing(st, { base_subtotal: baseSub, addons_total: addonsTotal, extra_guest_charges: extraCharge, category, security_deposit: secDep, coupon_code: b.coupon_code });
    const payNow = Number(b.pay_amount || 0);
    const bkStatus = b.save_as_enquiry ? 'ENQUIRY' : payNow >= pricing.total_payable ? 'CONFIRMED' : payNow > 0 ? 'PARTIALLY_PAID' : 'PAYMENT_PENDING';
    const bid = randId('bk');
    const bcode = `MHF-${Math.floor(100000 + Math.random() * 899999)}`;
    const booking = {
      id: bid, booking_code: bcode, customer_id: user?.id || 'usr-customer', customer_name: b.customer_name || user?.name || 'Guest',
      customer_email: b.customer_email || user?.email || '', customer_phone: b.customer_phone || user?.phone || '',
      package_id: b.package_id || null, organiser_id: pkg?.organiser_id || 'org-1', coordinator_id: 'crd-1',
      title: b.title || pkg?.title || 'Custom Mehfil Celebration', occasion: b.occasion || pkg?.occasion || 'Celebration',
      destination: city, city, event_date: edate, end_date: b.end_date || edate, slot_label: b.slot_label || 'Full Day',
      guests_count: guests, status: bkStatus, ...pricing, supplier_cost_total: Math.round(baseSub * 0.78),
      amount_paid: payNow, refund_amount: 0, payment_status: payNow >= pricing.total_payable ? 'PAID' : payNow > 0 ? 'PARTIALLY_PAID' : 'UNPAID',
      cancellation_policy: pkg?.cancellation_policy || 'Moderate (50% refund ≥7 days prior)', cover_image: pkg?.cover_image || b.cover_image || '',
      timeline: [{ status: bkStatus, at: ts, note: 'Created in shareable browser demo mode (stored in localStorage only).' }],
      vendor_orders: [{ id: randId('vo'), booking_id: bid, vendor_id: pkg?.vendor_id || null, provider_name: b.vendor_name || 'Mehfil Demo Partner', role_label: 'Primary Experience', amount: pricing.subtotal, status: bkStatus === 'CONFIRMED' ? 'CONFIRMED' : 'PENDING', arrival_status: 'SCHEDULED' }],
      payments: payNow > 0 ? [{ id: randId('pay'), amount: payNow, method: b.payment_method || 'UPI_SANDBOX', status: 'SANDBOX_AUTHORIZED', sandbox_ref: `DEMO-${bcode}`, created_at: ts }] : [],
      refunds: [], checklist: [], incidents: [], memories: [], revisions: [], created_at: ts, updated_at: ts,
    };
    st.snap.bookings.unshift(booking);
    persistState(st);
    return { booking, pricing, sandbox_notice: 'Interactive demo mode: saved only in this browser. No real payment or live vendor reservation.' } as T;
  }
  if (path.startsWith('/api/bookings/') && path.endsWith('/cancel')) {
    const bid = path.slice('/api/bookings/'.length, -'/cancel'.length);
    const bk = st.snap.bookings.find((x: any) => x.id === bid);
    if (!bk) throw makeHttpError(404, 'Booking not found');
    const [refundAmt, note] = computeRefund(bk, 10);
    bk.status = refundAmt > 0 ? 'REFUND_PENDING' : 'CANCELLED';
    bk.refund_amount = refundAmt;
    bk.timeline.push({ status: bk.status, at: ts, note: `Cancelled: ${b.reason || 'Customer request'}. ${note}` });
    persistState(st);
    return { status: bk.status, refund_amount: refundAmt, policy_note: note } as T;
  }
  if (path.startsWith('/api/bookings/') && path.endsWith('/status')) {
    const bid = path.slice('/api/bookings/'.length, -'/status'.length);
    const bk = st.snap.bookings.find((x: any) => x.id === bid);
    if (!bk) throw makeHttpError(404, 'Booking not found');
    bk.status = b.status;
    bk.timeline.push({ status: b.status, at: ts, note: b.note || `Updated to ${b.status}` });
    persistState(st);
    return { booking: bk } as T;
  }
  if (path.startsWith('/api/bookings/') && path.endsWith('/memories/select')) {
    const bid = path.slice('/api/bookings/'.length, -'/memories/select'.length);
    const bk = st.snap.bookings.find((x: any) => x.id === bid);
    const m = bk?.memories?.find((x: any) => x.id === b.media_id);
    if (m) { m.selected_by_customer = b.selected ? 1 : 0; m.status = b.selected ? 'Shortlisted' : 'Proof Uploaded'; }
    persistState(st);
    return { ok: true } as T;
  }
  if (path.startsWith('/api/bookings/') && path.endsWith('/memories/revision')) {
    const bid = path.slice('/api/bookings/'.length, -'/memories/revision'.length);
    const bk = st.snap.bookings.find((x: any) => x.id === bid);
    const id = randId('mrev');
    if (bk) { (bk.revisions = bk.revisions || []).unshift({ id, request_note: b.note || 'Warmth tweak', status: 'OPEN', created_at: ts }); bk.memories_status = 'Revision Requested'; }
    persistState(st);
    return { id } as T;
  }
  if (path.startsWith('/api/bookings/') && path.endsWith('/memories/deliver')) {
    const bid = path.slice('/api/bookings/'.length, -'/memories/deliver'.length);
    const bk = st.snap.bookings.find((x: any) => x.id === bid);
    const tok = randId('mem');
    if (bk) { bk.memories_status = 'Final Files Delivered'; bk.memories_share_token = tok; }
    persistState(st);
    return { share_token: tok, expires_at: new Date(Date.now() + 30 * 86400000).toISOString() } as T;
  }
  if (path === '/api/quotations') {
    const id = randId('qt');
    st.snap.quotations.unshift({ id, customer_id: user?.id || 'usr-customer', customer_name: b.customer_name || user?.name || 'Guest', occasion: b.occasion || 'Bachelor Party', destination: b.destination || 'Goa', event_date: b.event_date || '', guest_count: Number(b.guest_count || 10), budget_total: Number(b.budget_total || 0), budget_per_person: Number(b.budget_per_person || 0), required_services: b.required_services || [], special_requirements: b.special_requirements || '', status: 'OPEN', created_at: ts });
    persistState(st);
    return { id } as T;
  }
  if (path.startsWith('/api/quotations/') && path.endsWith('/accept')) {
    const qid = path.slice('/api/quotations/'.length, -'/accept'.length);
    const qt = st.snap.quotations.find((x: any) => x.id === qid);
    if (qt) qt.status = 'ACCEPTED';
    st.snap.quotation_responses.filter((r: any) => r.quotation_id === qid).forEach((r: any) => { r.status = r.id === b.response_id ? 'ACCEPTED' : 'DECLINED'; });
    persistState(st);
    return { ok: true } as T;
  }
  if (path === '/api/groups') {
    const id = randId('grp');
    const code = `MHF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    st.snap.groups.unshift({ id, owner_id: user?.id || 'usr-customer', name: b.name || 'My Group', occasion: b.occasion || 'Bachelor Party', destination: b.destination || 'Goa', invite_code: code, surprise_mode: b.surprise_mode ? 1 : 0, hidden_from: [], target_total_amount: Number(b.target_total_amount || 80000), sponsorship_mode: b.sponsorship_mode || 'equal', created_at: ts });
    st.snap.group_members.push({ id: randId('gm'), group_id: id, user_id: user?.id || 'usr-customer', name: user?.name || 'Group Owner', role: 'owner', rsvp_status: 'GOING', share_mode: 'equal', custom_share_amount: 0, amount_paid: 0 });
    persistState(st);
    return { id, invite_code: code } as T;
  }
  if (path.startsWith('/api/groups/') && path.endsWith('/members')) {
    const gid = path.slice('/api/groups/'.length, -'/members'.length);
    const id = randId('gm');
    st.snap.group_members.push({ id, group_id: gid, name: b.name || 'Friend', role: b.role || 'member', rsvp_status: 'GOING', share_mode: 'equal', custom_share_amount: 0, amount_paid: 0 });
    persistState(st);
    return { id } as T;
  }
  if (path.startsWith('/api/groups/') && path.endsWith('/items')) {
    const gid = path.slice('/api/groups/'.length, -'/items'.length);
    const id = randId('gi');
    st.snap.group_items.unshift({ id, group_id: gid, item_type: b.item_type || 'package', item_id: b.item_id || '', title: b.title || 'Saved Idea', image: b.image || '', price: Number(b.price || 0), hidden_in_surprise: b.hidden_in_surprise ? 1 : 0, added_by: user?.name || 'Member', created_at: ts });
    persistState(st);
    return { id } as T;
  }
  if (path.startsWith('/api/groups/') && path.endsWith('/vote')) {
    st.snap.group_votes = st.snap.group_votes.filter((v: any) => !(v.poll_id === b.poll_id && v.member_id === (b.member_id || 'gm-aarav')));
    st.snap.group_votes.push({ poll_id: b.poll_id, member_id: b.member_id || 'gm-aarav', option_id: b.option_id, created_at: ts });
    persistState(st);
    return { ok: true } as T;
  }
  if (path.startsWith('/api/groups/') && path.endsWith('/sponsorship')) {
    const gid = path.slice('/api/groups/'.length, -'/sponsorship'.length);
    const g = st.snap.groups.find((x: any) => x.id === gid);
    if (g) { g.sponsorship_mode = b.sponsorship_mode || 'equal'; if (b.target_total_amount !== undefined) g.target_total_amount = Number(b.target_total_amount); }
    persistState(st);
    return { ok: true } as T;
  }
  if (path.startsWith('/api/groups/') && path.endsWith('/record-contribution')) {
    const m = st.snap.group_members.find((x: any) => x.id === b.member_id);
    if (m) m.amount_paid = Number(m.amount_paid || 0) + Number(b.amount || 0);
    persistState(st);
    return { ok: true } as T;
  }
  if (path.startsWith('/api/reels/') && path.endsWith('/toggle-save')) {
    const rid = path.slice('/api/reels/'.length, -'/toggle-save'.length);
    const idx = st.savedReels.indexOf(rid);
    const saved = idx === -1;
    if (saved) st.savedReels.push(rid);
    else st.savedReels.splice(idx, 1);
    persistState(st);
    return { saved } as T;
  }
  if (path.startsWith('/api/vendors/') && path.endsWith('/follow')) {
    const vid = path.slice('/api/vendors/'.length, -'/follow'.length);
    const idx = st.follows.indexOf(vid);
    const following = idx === -1;
    if (following) st.follows.push(vid);
    else st.follows.splice(idx, 1);
    persistState(st);
    return { following } as T;
  }
  if (path === '/api/partner/register') {
    const vid = randId('vnd-new');
    st.snap.vendors.push({ id: vid, user_id: user?.id || null, business_name: b.business_name || 'New Partner', owner_name: b.owner_name || 'Owner', category: b.category || 'photographer', city: b.city || 'Goa', verification_status: 'pending', verified_badge: 0, rating: 4.8, commission_pct: 12, is_demo: 1, onboarding_details: b.onboarding_details || {} });
    persistState(st);
    return { vendor_id: vid, verification_status: 'pending' } as T;
  }
  if (path === '/api/partner/services') {
    const sid = randId('svc');
    st.snap.services.push({ id: sid, vendor_id: b.vendor_id || 'vnd-prop-1', category: b.category || 'accommodation', name: b.name || 'New Service', city: b.city || 'Goa', price: Number(b.price || 10000), pricing_unit: b.pricing_unit || 'per event', min_guests: 1, max_guests: 20, duration_hours: 4, image: b.image || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80', status: 'active' });
    persistState(st);
    return { service_id: sid } as T;
  }
  if (path === '/api/organiser/suppliers') {
    const id = randId('ps');
    st.snap.organiser_private_suppliers.push({ id, organiser_id: 'org-1', name: b.name, category: b.category || 'Service', city: b.city || 'Goa', purchase_rate: Number(b.purchase_rate || 0), unit: 'per event' });
    persistState(st);
    return { id } as T;
  }
  if (path === '/api/organiser/packages') {
    const id = randId('pkg-org');
    const sell = Number(b.selling_price || 50000);
    const sup = Number(b.supplier_purchase_cost || Math.round(sell * 0.78));
    st.snap.packages.unshift({ id, slug: id, title: b.title || 'Custom Package', tagline: b.tagline || 'Curated multi-vendor package', vertical: b.vertical || 'party', category: b.category || 'bachelor', occasion: b.occasion || 'Bachelor Party', organiser_id: 'org-1', selling_price: sell, per_person_price: Math.round(sell / Math.max(1, Number(b.guest_max || 10))), duration_days: 2, duration_nights: 1, guest_min: 2, guest_max: Number(b.guest_max || 10), city: b.city || 'Goa', cover_image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80', inclusions: ['Custom curated package'], exclusions: ['Flights'], moods: ['party-hard'], rating: 4.8, review_count: 1, bookings_count: 0, availability_status: 'Available', status: 'published', is_demo: 1, created_at: ts });
    st.snap.demo_org_supplier_costs[id] = sup;
    persistState(st);
    return { package_id: id, supplier_purchase_cost: sup, selling_price: sell, margin_amount: sell - sup, margin_pct: Math.round(((sell - sup) * 1000) / Math.max(1, sell)) / 10 } as T;
  }
  if (path === '/api/organiser/leads') {
    const id = randId('ld');
    st.snap.leads.unshift({ id, organiser_id: 'org-1', customer_name: b.customer_name || 'Lead', occasion: b.occasion || 'Bachelor Party', destination: b.destination || 'Goa', budget: Number(b.budget || 100000), stage: 'NEW', created_at: ts });
    persistState(st);
    return { id } as T;
  }
  if (path === '/api/organiser/expenses') {
    const id = randId('exp');
    st.snap.organiser_expenses.unshift({ id, organiser_id: 'org-1', label: b.label || 'Expense', category: b.category || 'Ops', amount: Number(b.amount || 0), expense_date: ts.slice(0, 10) });
    persistState(st);
    return { id } as T;
  }
  if (path === '/api/coordinator/checklist') {
    for (const bk of st.snap.bookings) {
      const cl = (bk.checklist || []).find((x: any) => x.id === b.id);
      if (cl) { cl.status = b.status; cl.proof_note = b.proof_note || ''; }
    }
    persistState(st);
    return { ok: true } as T;
  }
  if (path === '/api/coordinator/vendor-arrival') {
    for (const bk of st.snap.bookings) {
      const vo = (bk.vendor_orders || []).find((x: any) => x.id === b.order_id);
      if (vo) { vo.arrival_status = b.arrival_status || 'ARRIVED'; vo.arrived_at = ts; }
    }
    persistState(st);
    return { ok: true } as T;
  }
  if (path === '/api/coordinator/incident') {
    const id = randId('inc');
    const bk = st.snap.bookings.find((x: any) => x.id === b.booking_id);
    if (bk) (bk.incidents = bk.incidents || []).unshift({ id, reported_by: user?.name || 'Coordinator', category: b.category || 'Ops', description: b.description || '', status: 'OPEN', created_at: ts });
    persistState(st);
    return { id } as T;
  }
  if (path.startsWith('/api/admin/vendors/') && path.endsWith('/approve')) {
    const vid = path.slice('/api/admin/vendors/'.length, -'/approve'.length);
    const v = st.snap.vendors.find((x: any) => x.id === vid);
    if (v) { v.verification_status = b.status || 'verified'; v.verified_badge = v.verification_status === 'verified' ? 1 : 0; v.commission_pct = Number(b.commission_pct || 12); }
    persistState(st);
    return { ok: true, vendor_id: vid, status: b.status || 'verified', commission_pct: Number(b.commission_pct || 12) } as T;
  }
  if (path === '/api/admin/ranking-weights') {
    const weights = b.weights || {};
    const total = Object.values(weights).reduce((s: number, v: any) => s + Number(v || 0), 0);
    if (Math.abs(total - 100) > 0.01) throw makeHttpError(400, `Ranking weights must total exactly 100% (currently ${total.toFixed(1)}%)`);
    st.snap.ranking_weights = weights;
    persistState(st);
    return { ok: true, weights } as T;
  }
  if (path === '/api/admin/feature-flags') {
    const f = st.snap.feature_flags.find((x: any) => x.key === b.key);
    if (f) f.enabled = b.enabled ? 1 : 0;
    persistState(st);
    return { ok: true } as T;
  }
  if (path === '/api/admin/categories/toggle') {
    const c = st.snap.categories.find((x: any) => x.id === b.id);
    if (c) c.active = b.active ? 1 : 0;
    persistState(st);
    return { ok: true } as T;
  }
  if (path === '/api/admin/coupons') {
    const id = randId('cpn');
    st.snap.coupons.push({ id, code: String(b.code || 'NEW').toUpperCase(), discount_type: b.discount_type || 'fixed', value: Number(b.value || 1000), min_booking: Number(b.min_booking || 10000), max_discount: Number(b.max_discount || 5000), active: 1, uses_count: 0 });
    persistState(st);
    return { id } as T;
  }
  if (path === '/api/reviews') {
    const id = randId('rev');
    st.snap.reviews.unshift({ id, target_type: b.target_type || 'package', target_id: b.target_id || '', user_name: b.user_name || user?.name || 'Guest', city: b.city || 'Ahmedabad', rating: Number(b.rating || 5), comment: b.comment || '', is_demo: 1, created_at: ts });
    persistState(st);
    return { id } as T;
  }
  if (path === '/api/tickets') {
    const id = randId('tkt');
    st.tickets.unshift({ id, subject: b.subject || 'Support', description: b.description || '', status: 'OPEN', created_at: ts });
    persistState(st);
    return { id } as T;
  }
  if (path === '/api/notifications/mark-read') {
    if (b.id) st.readNotifications.push(b.id);
    else st.readNotifications = st.snap.notifications.map((n: any) => n.id);
    persistState(st);
    return { ok: true } as T;
  }
  throw makeHttpError(404, `Demo action not supported: ${path}`);
}
