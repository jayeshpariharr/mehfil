export type UserRole = 'customer' | 'partner' | 'organiser' | 'coordinator' | 'business' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  city?: string;
  is_demo?: number;
}

export interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  state_or_country: string;
  region: string;
  is_international: number;
  tagline: string;
  description: string;
  hero_image: string;
  status: string;
  seasonality: string;
  travel_options: string;
  local_restrictions: string;
  policies: string;
  popular_for: string[];
  suggested_itineraries: { day: number; title: string; detail: string }[];
  avg_budget_per_person: number;
  starting_price: number;
  packages_count: number;
  properties_count: number;
}

export interface CanonicalOffer {
  id: string;
  title: string;
  organiser_id?: string;
  organiser_name: string;
  selling_price: number;
  per_person_price: number;
  security_deposit: number;
  cancellation_flexibility: string;
  cancellation_policy: string;
  inclusions: string[];
  rating: number;
  review_count: number;
  instant_confirmation: boolean;
  has_dj: boolean;
  has_photography: boolean;
  has_transport: boolean;
  ranking_score: number;
  ranking_breakdown: Record<string, number>;
  sponsored: boolean;
  tags: string[];
}

export interface MehfilPackage {
  id: string;
  slug: string;
  canonical_property_id?: string | null;
  title: string;
  tagline: string;
  description: string;
  vertical: string;
  category: string;
  occasion: string;
  vendor_id?: string;
  vendor_name: string;
  vendor_avatar?: string;
  vendor_verified: boolean;
  vendor_rating: number;
  vendor_response_mins?: number;
  organiser_id?: string;
  organiser_name: string;
  is_organiser_package: boolean;
  selling_price: number;
  per_person_price: number;
  duration_days: number;
  duration_nights: number;
  duration_hours: number;
  guest_min: number;
  guest_max: number;
  destination_id?: string;
  city: string;
  location_label: string;
  cover_image: string;
  gallery: string[];
  video_preview_url?: string;
  moods: string[];
  concept_slug?: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: { day: number; title: string; detail: string }[];
  food_menu: string[];
  room_config: Record<string, any>;
  upgrades: { id: string; name: string; price: number }[];
  faqs: { q: string; a: string }[];
  cancellation_policy: string;
  cancellation_flexibility: string;
  security_deposit: number;
  instant_confirmation: boolean;
  customizable: boolean;
  has_pool: boolean;
  has_dj: boolean;
  has_photography: boolean;
  has_transport: boolean;
  food_prefs: string[];
  accessibility: string[];
  house_rules: string[];
  music_restriction: string;
  alcohol_policy: string;
  rating: number;
  review_count: number;
  bookings_count: number;
  sponsored: boolean;
  availability_status: string;
  specs: Record<string, any>;
  is_demo: boolean;
  ranking_score?: number;
  ranking_breakdown?: Record<string, number>;
  offer_count?: number;
  lowest_offer_price?: number;
  offers?: CanonicalOffer[];
  comparison_tags?: string[];
}

export interface MehfilProperty {
  id: string;
  name: string;
  property_type: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  bedrooms: number;
  bathrooms: number;
  beds: number;
  max_guests: number;
  has_pool: number;
  parking: number;
  noise_curfew_time: string;
  loud_music_allowed: number;
  event_permissions: string;
  amenities: string[];
  house_rules: string[];
  security_deposit: number;
  weekday_price: number;
  weekend_price: number;
  check_in: string;
  check_out: string;
  cover_image: string;
  gallery: string[];
  rating: number;
  review_count: number;
}

export interface MehfilService {
  id: string;
  vendor_id: string;
  vendor_name?: string;
  vendor_rating?: number;
  category: string;
  name: string;
  city: string;
  description: string;
  price: number;
  pricing_unit: string;
  min_guests: number;
  max_guests: number;
  duration_hours: number;
  requires_loud_music: number;
  weather_dependent: number;
  image: string;
  gallery?: string[];
  specs?: Record<string, any>;
}

export interface CompatibilityIssue {
  severity: 'BLOCKING CONFLICT' | 'WARNING' | 'RECOMMENDATION';
  code: string;
  title: string;
  message: string;
  suggestion: string;
}

export interface CompatibilityResult {
  can_confirm: boolean;
  blocking_count: number;
  warning_count: number;
  recommendation_count: number;
  issues: CompatibilityIssue[];
  summary: string;
}
