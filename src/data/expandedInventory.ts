import { 
  ExperiencePackage, 
  Vendor, 
  PhotoshootLocation, 
  ActivityListing, 
  BachelorTripRoute,
  CustomerSegment
} from '../types';

// ==========================================
// 1. 25 PRE-WEDDING PACKAGE TEMPLATES
// ==========================================
export interface PreWeddingTemplate {
  templateId: string;
  name: string;
  basePrice: number;
  segment: CustomerSegment;
  durationHours: number;
  durationDays: number;
  crewSummary: string;
  deliverablesSummary: string;
  photosCount: number;
  reelsCount: number;
  filmMinutes: number;
  droneIncluded: boolean;
  makeupIncluded: boolean;
  costumeIncluded: boolean;
  style: string;
  venueType: string;
  indoorOutdoor: 'Indoor' | 'Outdoor' | 'Both';
  coverImage: string;
  gallery: string[];
  tagline: string;
  inclusions: string[];
  exclusions: string[];
}

export const PRE_WEDDING_25_TEMPLATES: PreWeddingTemplate[] = [
  {
    templateId: 'tmpl-pre-1',
    name: 'Mini Love Moments',
    basePrice: 2999,
    segment: 'Essential',
    durationHours: 1.5,
    durationDays: 1,
    crewSummary: '1 Portrait Photographer',
    deliverablesSummary: '10 Retouched High-Res Photos',
    photosCount: 10,
    reelsCount: 0,
    filmMinutes: 0,
    droneIncluded: false,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Candid',
    venueType: 'Public Park / Studio',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'
    ],
    tagline: 'Affordable, clean, minimalist 90-minute couple portrait session with 48h turnaround',
    inclusions: ['1 Professional Portrait Photographer', '1 Location session', '10 Master Retouched Portraits', '48-Hour Digital Link Delivery'],
    exclusions: ['Makeup artist', 'Drone aerials', 'Costume rental', 'Transit']
  },
  {
    templateId: 'tmpl-pre-2',
    name: 'Instagram Reel Shoot',
    basePrice: 4999,
    segment: 'Essential',
    durationHours: 2,
    durationDays: 1,
    crewSummary: '1 Mobile Reel Specialist & Photographer',
    deliverablesSummary: '3 Trending Reels + 15 Color-Graded Photos',
    photosCount: 15,
    reelsCount: 3,
    filmMinutes: 0,
    droneIncluded: false,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Candid',
    venueType: 'Urban Aesthetic / Cafe',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80'
    ],
    tagline: 'Vertical 4K 60fps Instagram reels created specifically for modern couple announcements',
    inclusions: ['1 Mobile & Mirrorless Content Creator', '3 Fully Edited Viral Audio Reels', '15 High-Res Digital Photos', '24-Hour Express Delivery'],
    exclusions: ['Hair styling', 'Drone coverage', 'Extended travel']
  },
  {
    templateId: 'tmpl-pre-3',
    name: 'Garden Romance',
    basePrice: 5999,
    segment: 'Budget',
    durationHours: 3,
    durationDays: 1,
    crewSummary: '1 Senior Candid Photographer',
    deliverablesSummary: '20 Retouched Art Photos + 1 Reel',
    photosCount: 20,
    reelsCount: 1,
    filmMinutes: 0,
    droneIncluded: false,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Natural Light',
    venueType: 'Botanical Gardens',
    indoorOutdoor: 'Outdoor',
    coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80'
    ],
    tagline: 'Lush greenery, floral arches and warm sunlit couple frames in botanical gardens',
    inclusions: ['1 Senior Candid Photographer', 'Botanical garden location fee support', '20 Master Retouched Portraits', '1 Vertical Reel'],
    exclusions: ['Studio lighting', 'Wardrobe trunk']
  },
  {
    templateId: 'tmpl-pre-4',
    name: 'Studio Love Story',
    basePrice: 7999,
    segment: 'Budget',
    durationHours: 3,
    durationDays: 1,
    crewSummary: '1 Studio Master & Lighting Tech',
    deliverablesSummary: '25 Retouched Fashion Frames + Private Vanity Room',
    photosCount: 25,
    reelsCount: 1,
    filmMinutes: 0,
    droneIncluded: false,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Editorial',
    venueType: 'Air-Conditioned Studio',
    indoorOutdoor: 'Indoor',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Controlled professional strobe lighting, paper backdrops and high-fashion poses',
    inclusions: ['Full AC Studio Access with 3 backdrop changes', 'Private changing & makeup suite', '25 Retouched Art Portraits', 'All unedited raw proofs'],
    exclusions: ['Outdoor transit', 'Drone']
  },
  {
    templateId: 'tmpl-pre-5',
    name: 'Casual Couple Shoot',
    basePrice: 9999,
    segment: 'Budget',
    durationHours: 4,
    durationDays: 1,
    crewSummary: '1 Lead Photographer + 1 Assistant',
    deliverablesSummary: '30 Retouched Photos + 2 Outfit Changes',
    photosCount: 30,
    reelsCount: 1,
    filmMinutes: 0,
    droneIncluded: false,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Candid',
    venueType: 'Lakeside & Promenade',
    indoorOutdoor: 'Outdoor',
    coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Relaxed, authentic lifestyle frames capturing genuine laughter and intimate moments',
    inclusions: ['4-hour relaxed coverage across 2 spots', '30 Color-graded high-res photos', '2 wardrobe changes allowed', 'Portable changing tent'],
    exclusions: ['Cinema drone', 'Vanity van']
  },
  {
    templateId: 'tmpl-pre-6',
    name: 'Heritage Walk Romance',
    basePrice: 12999,
    segment: 'Classic',
    durationHours: 4,
    durationDays: 1,
    crewSummary: '1 Heritage Stills Lead + Local Guide',
    deliverablesSummary: '35 Historic Portraits + ASI Permissions',
    photosCount: 35,
    reelsCount: 2,
    filmMinutes: 0,
    droneIncluded: false,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Vintage Royal',
    venueType: 'Ancient Stepwells & Havelis',
    indoorOutdoor: 'Outdoor',
    coverImage: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Carved sandstone archways, heritage wooden poles and golden morning light',
    inclusions: ['Heritage photography permissions arranged', '35 Master retouched photos', '2 Vertical reels', 'Early morning crowd-free slot coordination'],
    exclusions: ['Drone in restricted sanctums']
  },
  {
    templateId: 'tmpl-pre-7',
    name: 'Essential Love Story',
    basePrice: 14999,
    segment: 'Classic',
    durationHours: 5,
    durationDays: 1,
    crewSummary: '1 Candid Photographer + 1 Drone Operator',
    deliverablesSummary: '40 Photos + 4K Drone Aerials + 2 Reels',
    photosCount: 40,
    reelsCount: 2,
    filmMinutes: 1,
    droneIncluded: true,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Cinematic',
    venueType: 'Nature & Waterfront',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'The complete starter package with ground stills and certified DGCA drone shots',
    inclusions: ['DGCA certified micro-drone clearance', '40 Retouched Art Portraits', '1-min Cinematic Drone Teaser', '2 Instagram Reels'],
    exclusions: ['Hair and makeup transformation']
  },
  {
    templateId: 'tmpl-pre-8',
    name: 'Sunset Romance',
    basePrice: 17999,
    segment: 'Classic',
    durationHours: 5,
    durationDays: 1,
    crewSummary: '1 Lead Photographer + 1 Lighting Assistant',
    deliverablesSummary: '45 Golden Hour Portraits + Sparkler Night Silhouettes',
    photosCount: 45,
    reelsCount: 2,
    filmMinutes: 1,
    droneIncluded: false,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Candid',
    venueType: 'Lakeside / Ridge',
    indoorOutdoor: 'Outdoor',
    coverImage: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Capturing magical twilight hues, lake reflections and night cold-fire sparkler silhouettes',
    inclusions: ['45 Signature color-graded portraits', 'Cold-fire non-pyro sparklers package', '2 Vertical reels', 'Evening twilight lighting kit'],
    exclusions: ['Overnight accommodation']
  },
  {
    templateId: 'tmpl-pre-9',
    name: 'Classic Love Story',
    basePrice: 19999,
    segment: 'Classic',
    durationHours: 6,
    durationDays: 1,
    crewSummary: '1 Lead Stills + 1 Cinematographer',
    deliverablesSummary: '50 Master Photos + 2-min Teaser + 3 Reels',
    photosCount: 50,
    reelsCount: 3,
    filmMinutes: 2,
    droneIncluded: false,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Cinematic',
    venueType: 'Heritage Precinct & Modern Resort',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Our flagship classic package combining documentary cinematography and editorial portraits',
    inclusions: ['2 Curated locations coverage', '50 Color-graded master portraits', '2-minute 4K cinematic highlight', '3 High-impact Instagram reels'],
    exclusions: ['Designer lehengas']
  },
  {
    templateId: 'tmpl-pre-10',
    name: 'Traditional Gujarati Romance',
    basePrice: 24999,
    segment: 'Classic',
    durationHours: 6,
    durationDays: 1,
    crewSummary: '1 Cultural Portraitist + 1 Cinematographer + 1 Stylist',
    deliverablesSummary: '55 Photos + Bandhani Wardrobe Access + 3 Reels',
    photosCount: 55,
    reelsCount: 3,
    filmMinutes: 2,
    droneIncluded: false,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Traditional Royal',
    venueType: 'Authentic Heritage Haveli',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Intricate brass jharokhas, traditional chaniya choli styling and Gujarati cultural heritage',
    inclusions: ['Traditional ethnic wardrobe trunk (2 pairs)', 'Bridal hair & traditional makeup included', '55 Retouched portraits', '3 Reels with folk-modern fusion audio'],
    exclusions: ['Interstate travel']
  },
  {
    templateId: 'tmpl-pre-11',
    name: 'Vintage Love Story',
    basePrice: 29999,
    segment: 'Classic',
    durationHours: 6,
    durationDays: 1,
    crewSummary: '1 Senior Photographer + 1 Cinematographer + Car Escort',
    deliverablesSummary: '60 Photos + 1950s Classic Convertible + 3 Reels',
    photosCount: 60,
    reelsCount: 3,
    filmMinutes: 3,
    droneIncluded: false,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Vintage Royal',
    venueType: 'Palace Grounds & Tree Avenues',
    indoorOutdoor: 'Outdoor',
    coverImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Chauffeured vintage roadster, sepia and monochrome film grain, and old-world grandeur',
    inclusions: ['Restored vintage car rental for 4 hours with chauffeur', '60 Master retouched portraits', '3-minute retro cinema film', '3 Vintage tone reels'],
    exclusions: ['Damage liability insurance deposit']
  },
  {
    templateId: 'tmpl-pre-12',
    name: 'Countryside Romance',
    basePrice: 34999,
    segment: 'Mid-range',
    durationHours: 7,
    durationDays: 1,
    crewSummary: '1 Lead Stills + 1 Drone Lead + 1 Assistant',
    deliverablesSummary: '65 Photos + Rustic Ranch & Horse + 4K Drone',
    photosCount: 65,
    reelsCount: 3,
    filmMinutes: 3,
    droneIncluded: true,
    makeupIncluded: false,
    costumeIncluded: false,
    style: 'Candid',
    venueType: 'Equestrian Farm & Vineyard',
    indoorOutdoor: 'Outdoor',
    coverImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Equestrian ranch, wooden barns, golden wheat fields and thoroughbred horses',
    inclusions: ['Private ranch access & horse handler on site', 'DGCA Drone coverage across open meadows', '65 Color-graded portraits', '3 Reels'],
    exclusions: ['Riding instruction certification']
  },
  {
    templateId: 'tmpl-pre-13',
    name: 'Bollywood Love Story',
    basePrice: 39999,
    segment: 'Mid-range',
    durationHours: 8,
    durationDays: 1,
    crewSummary: '1 Director + 2 Cinematographers + 1 Stills',
    deliverablesSummary: '70 Photos + Dramatic 4-min Film + Wind Machine',
    photosCount: 70,
    reelsCount: 4,
    filmMinutes: 4,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: false,
    style: 'Cinematic',
    venueType: 'Film Studio Sets & Backdrops',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'High-drama slow-motion flowing dupattas, theatrical lighting and iconic Bollywood tropes',
    inclusions: ['Professional wind machines & studio smoke canisters', 'Bollywood MUA transformation', '4-minute cinematic musical film', '70 Retouched portraits'],
    exclusions: ['Custom music composing license']
  },
  {
    templateId: 'tmpl-pre-14',
    name: 'Cinematic Love Story',
    basePrice: 49999,
    segment: 'Mid-range',
    durationHours: 10,
    durationDays: 1,
    crewSummary: '2 Directors + 1 Master Stills + 1 Drone Pilot',
    deliverablesSummary: '80 Photos + 5-min 4K Cinema + Audio Vows + 4 Reels',
    photosCount: 80,
    reelsCount: 4,
    filmMinutes: 5,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: false,
    style: 'Cinematic',
    venueType: '3 Curated Destination Sets',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'],
    tagline: '1 Full day high-end cinematic movie production with live lapel audio interview and drone',
    inclusions: ['Continuous 10-hour multi-location production', 'Audio vows and love story narration recording', '80 Retouched signature portraits', 'Dedicated AC vanity van support'],
    exclusions: ['Personal stay flights']
  },
  {
    templateId: 'tmpl-pre-15',
    name: 'Luxury Studio Production',
    basePrice: 59999,
    segment: 'Mid-range',
    durationHours: 8,
    durationDays: 1,
    crewSummary: '1 Fashion Photographer + 2 Film Leads + Celebrity MUA',
    deliverablesSummary: '90 Photos + 4 Themed Sets + Flushmount Leather Album',
    photosCount: 90,
    reelsCount: 4,
    filmMinutes: 4,
    droneIncluded: false,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Editorial',
    venueType: 'International Themed Studio Estate',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Santorini, London street, and Roman palace sets all within one sprawling private studio',
    inclusions: ['4 International themed private studio sets', 'Celebrity bridal MUA & hairstyling', 'Italian flushmount archival leather album (30 pages)', '90 Master color-graded art photos'],
    exclusions: ['Travel outside studio campus']
  },
  {
    templateId: 'tmpl-pre-16',
    name: 'Beachside Romance',
    basePrice: 69999,
    segment: 'Premium',
    durationHours: 12,
    durationDays: 1,
    crewSummary: '3-Person Coastal Crew + Lifeguard + Drone Lead',
    deliverablesSummary: '100 Photos + Dawn Tide to Sunset Bonfire + 5 Reels',
    photosCount: 100,
    reelsCount: 5,
    filmMinutes: 5,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: false,
    style: 'Candid',
    venueType: 'Private Cove & Beach Cliff',
    indoorOutdoor: 'Outdoor',
    coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Crashing turquoise surf, secluded rock coves, barefoot walks and beach bonfire glows',
    inclusions: ['Private beach cove clearances & safety lifeguard', 'Waterproof gimbal and underwater pool sequence', '100 Retouched portraits', '5 High-energy coastal reels'],
    exclusions: ['Goa flight transfers']
  },
  {
    templateId: 'tmpl-pre-17',
    name: 'Mountain Love Story',
    basePrice: 79999,
    segment: 'Premium',
    durationHours: 16,
    durationDays: 2,
    crewSummary: 'Mountain Cinematographer + Drone + Local Alpine Guide',
    deliverablesSummary: '110 Photos + Pine Forest & Snow Peaks + 5 Reels',
    photosCount: 110,
    reelsCount: 5,
    filmMinutes: 6,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: false,
    style: 'Cinematic',
    venueType: 'Himalayan Meadows & Pine Ridges',
    indoorOutdoor: 'Outdoor',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Snow-capped Himalayan horizons, whispering cedar groves, and wooden chalet intimacy',
    inclusions: ['2-Day Alpine expedition in Manali/Shimla/Kashmir', 'Heated crew transit van & mountain guide', 'High-altitude drone cinematography', '110 Color-graded master photos'],
    exclusions: ['Personal winter parkas']
  },
  {
    templateId: 'tmpl-pre-18',
    name: 'Desert Romance',
    basePrice: 89999,
    segment: 'Premium',
    durationHours: 16,
    durationDays: 2,
    crewSummary: '4-Person Desert Cinema Unit + Camel Caravan Lead',
    deliverablesSummary: '120 Photos + Thar Sunset Dunes & Stargazing Gala',
    photosCount: 120,
    reelsCount: 6,
    filmMinutes: 6,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Vintage Royal',
    venueType: 'Golden Sand Dunes & Luxury Camp',
    indoorOutdoor: 'Outdoor',
    coverImage: 'https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Endless golden dunes in Jaisalmer, royal camel caravan silhouette and lantern-lit desert dusk',
    inclusions: ['Decorated desert camel pair and caravan lead', 'Luxury tent changing suite in Sam dunes', '120 Master retouched portraits', '6 Trending reels'],
    exclusions: ['Desert quad bike rides (available as add-on)']
  },
  {
    templateId: 'tmpl-pre-19',
    name: 'Destination Love Story',
    basePrice: 99999,
    segment: 'Premium',
    durationHours: 20,
    durationDays: 2,
    crewSummary: 'Full 4-Person Travel Crew (Director, DP, Drone, Stylist)',
    deliverablesSummary: '130 Photos + 7-min Travelogue Cinema + 6 Reels',
    photosCount: 130,
    reelsCount: 6,
    filmMinutes: 7,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Cinematic',
    venueType: 'Multi-Venue Destination Circuit',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Comprehensive 2-day destination documentary across any top holiday hub in India',
    inclusions: ['Complete 2-day destination crew deployment', 'All location entry and statutory clearances', '7-minute 4K cinematic documentary', '130 Master retouched portraits'],
    exclusions: ['Customer airline tickets']
  },
  {
    templateId: 'tmpl-pre-20',
    name: 'Royal Romance',
    basePrice: 125000,
    segment: 'Luxury',
    durationHours: 24,
    durationDays: 3,
    crewSummary: '5-Person Royal Unit with Master DP & Wardrobe Director',
    deliverablesSummary: '150 Photos + 8-min Royal Cinema + Lake Boat Cruise',
    photosCount: 150,
    reelsCount: 8,
    filmMinutes: 8,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Vintage Royal',
    venueType: 'Palace Grounds & Heritage Fortresses',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Multi-day regal odyssey across Udaipur palaces, private solar boats and heritage courtyards',
    inclusions: ['Palace shooting permissions and private jetty access', 'Solar-powered private boat sunset charter', '150 Retouched Art Portraits', 'Handcrafted Italian flushmount album'],
    exclusions: ['Palace room stay (unless packaged)']
  },
  {
    templateId: 'tmpl-pre-21',
    name: 'Palace & Heritage Signature',
    basePrice: 199999,
    segment: 'Luxury',
    durationHours: 28,
    durationDays: 3,
    crewSummary: 'Senior Director + 2 Cinema Leads + Drone + Celebrity Stylist',
    deliverablesSummary: '180 Photos + 10-min 4K Cinema + Royal Protocol',
    photosCount: 180,
    reelsCount: 10,
    filmMinutes: 10,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Vintage Royal',
    venueType: 'Grand Historic Palaces & Private Sanctuaries',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Exclusive private wing access to royal palaces with historic archways and private guards',
    inclusions: ['Exclusive royal heritage palace access clearances', 'Full designer royal costume wardrobe (3 changes)', '180 Retouched signature art prints', '24/7 Dedicated shoot coordinator'],
    exclusions: ['Personal security detail']
  },
  {
    templateId: 'tmpl-pre-22',
    name: 'Luxury Yacht Romance',
    basePrice: 249999,
    segment: 'Luxury',
    durationHours: 12,
    durationDays: 1,
    crewSummary: 'Marine Cinema Unit + Certified Captain + Lifeguards',
    deliverablesSummary: '160 Photos + Private 55ft Luxury Yacht + Drone',
    photosCount: 160,
    reelsCount: 8,
    filmMinutes: 8,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Editorial',
    venueType: 'Arabian Sea Private Yacht',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Private 55ft luxury yacht charter sailing into golden sunset waves with aerial drone reveals',
    inclusions: ['Private 55ft luxury motor yacht charter (5 hours)', 'Certified maritime crew & licensed lifeguards', '160 Master retouched portraits', 'Champagne & gourmet grazing platter'],
    exclusions: ['Helicopter transfer to marina']
  },
  {
    templateId: 'tmpl-pre-23',
    name: 'International Love Story',
    basePrice: 499999,
    segment: 'Ultra Luxury',
    durationHours: 32,
    durationDays: 4,
    crewSummary: 'International Travel Unit (Director, DP, Drone, MUA)',
    deliverablesSummary: '200 Photos + 12-min Cinema + Dubai/Bali/Vietnam Shoot',
    photosCount: 200,
    reelsCount: 10,
    filmMinutes: 12,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Cinematic',
    venueType: 'Overseas Iconic Landmarks',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'Exotic overseas destination shoot in Dubai Marina, Bali cliff villas or Cappadocia landscapes',
    inclusions: ['Complete overseas deployment of 3-person core crew', 'International drone permits & local authority liaisons', '200 Signature retouched photographs', 'Custom-scored 12-minute 4K documentary'],
    exclusions: ['Customer international business flights']
  },
  {
    templateId: 'tmpl-pre-24',
    name: 'Celebrity Style Production',
    basePrice: 749999,
    segment: 'Ultra Luxury',
    durationHours: 36,
    durationDays: 4,
    crewSummary: 'Bollywood Celebrity Director + Full Cinematic Unit',
    deliverablesSummary: '220 Photos + Red Digital Cinema 8K + Luxury Trunk',
    photosCount: 220,
    reelsCount: 12,
    filmMinutes: 15,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Editorial',
    venueType: 'Private Islands & Estates',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'A-list Bollywood technical crew, Red/Arri 8K camera packages, and couturier wardrobe trunks',
    inclusions: ['Red Digital Cinema / Arri Alexa cinema cameras', 'Celebrity bridal hair & makeup artist and personal dresser', '220 Master art portraits', 'Private luxury vanities and executive security bouncers'],
    exclusions: ['Custom designer purchase']
  },
  {
    templateId: 'tmpl-pre-25',
    name: 'Crown Jewel Sovereign',
    basePrice: 999999,
    segment: 'Ultra Luxury',
    durationHours: 40,
    durationDays: 5,
    crewSummary: 'Celebrity Master Director + Dual Drone + Executive Security',
    deliverablesSummary: '250 Photos + 20-min 4K Cinema + Helicopter & Superyacht',
    photosCount: 250,
    reelsCount: 15,
    filmMinutes: 20,
    droneIncluded: true,
    makeupIncluded: true,
    costumeIncluded: true,
    style: 'Vintage Royal',
    venueType: 'Sovereign Palaces & Superyacht',
    indoorOutdoor: 'Both',
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    gallery: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'],
    tagline: 'The pinnacle of luxury: Private helicopter transfers, royal palace wings, superyacht charter & signed NDA',
    inclusions: ['Helicopter aerial sequence & private transfer coordination', 'Private superyacht & royal palace sovereignty shoot permissions', '250 Master retouched art prints in handcrafted Italian trunk', 'Strict legal NDA and encrypted biometric media delivery'],
    exclusions: ['Commercial airline transfers']
  }
];

// ==========================================
// 2. DEMO VENDORS REPOSITORY (60+ VENDORS)
// ==========================================
export const DEMO_VENDORS_60: {
  id: string;
  name: string;
  businessName: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  city: string;
  state: string;
  verified: boolean;
  yearsExp: number;
  specialty: string;
}[] = [
  // Gujarat
  { id: 'v-ahm-1', name: 'Karan Dave', businessName: 'Lumière Stories Ahmedabad', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80', rating: 4.94, reviewCount: 92, city: 'Ahmedabad', state: 'Gujarat', verified: true, yearsExp: 8, specialty: 'Heritage & Candid' },
  { id: 'v-ahm-2', name: 'Hardik Shah', businessName: 'Sabarmati Visuals & Cinema', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80', rating: 4.88, reviewCount: 64, city: 'Ahmedabad', state: 'Gujarat', verified: true, yearsExp: 6, specialty: 'Cinematic Drone & Reels' },
  { id: 'v-sur-1', name: 'Nirav Patel', businessName: 'Surat Diamond Lens Studios', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80', rating: 4.91, reviewCount: 78, city: 'Surat', state: 'Gujarat', verified: true, yearsExp: 7, specialty: 'Studio & Modern Romance' },
  { id: 'v-vad-1', name: 'Tanvi Parikh', businessName: 'Baroda Heritage Portraits', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80', rating: 4.93, reviewCount: 51, city: 'Vadodara', state: 'Gujarat', verified: true, yearsExp: 5, specialty: 'Palace & Traditional Royal' },
  { id: 'v-raj-1', name: 'Bhavin Vora', businessName: 'Saurashtra Wedding Films', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80', rating: 4.86, reviewCount: 42, city: 'Rajkot', state: 'Gujarat', verified: true, yearsExp: 9, specialty: 'Candid & Drone' },
  // Rajasthan
  { id: 'v-udr-1', name: 'Vikramaditya Singh', businessName: 'Royal Mewar Cinematic Studio', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80', rating: 4.99, reviewCount: 142, city: 'Udaipur', state: 'Rajasthan', verified: true, yearsExp: 11, specialty: 'Palace & Lake Pichola Stills' },
  { id: 'v-udr-2', name: 'Ananya Rathore', businessName: 'Lake City Tales', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80', rating: 4.92, reviewCount: 88, city: 'Udaipur', state: 'Rajasthan', verified: true, yearsExp: 6, specialty: 'Sunset Boat & Intimate' },
  { id: 'v-jpr-1', name: 'Rajveer Shekhawat', businessName: 'Jaipur Fort Cinema & Media', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80', rating: 4.95, reviewCount: 115, city: 'Jaipur', state: 'Rajasthan', verified: true, yearsExp: 10, specialty: 'Royal Haveli & ASI Clearances' },
  { id: 'v-jpr-2', name: 'Megha Sharma', businessName: 'Pink City Stories', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80', rating: 4.89, reviewCount: 67, city: 'Jaipur', state: 'Rajasthan', verified: true, yearsExp: 5, specialty: 'Vintage Roadster & Editorial' },
  { id: 'v-jod-1', name: 'Devendra Bhati', businessName: 'Blue City Frames Jodhpur', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80', rating: 4.90, reviewCount: 53, city: 'Jodhpur', state: 'Rajasthan', verified: true, yearsExp: 8, specialty: 'Mehrangarh & Blue Streets' },
  { id: 'v-jsl-1', name: 'Jitendra Rawal', businessName: 'Thar Golden Dunes Production', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80', rating: 4.93, reviewCount: 46, city: 'Jaisalmer', state: 'Rajasthan', verified: true, yearsExp: 7, specialty: 'Desert Caravans & Sunset' },
  // Goa
  { id: 'v-goa-1', name: 'Clyde Fernandes', businessName: 'Goa Coastal Lens & Yacht Media', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80', rating: 4.97, reviewCount: 130, city: 'Goa', state: 'Goa', verified: true, yearsExp: 9, specialty: 'Catamarans & Beach Cliffs' },
  { id: 'v-goa-2', name: 'Maria D’Souza', businessName: 'Sun-Kissed Goa Stories', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80', rating: 4.91, reviewCount: 74, city: 'Goa', state: 'Goa', verified: true, yearsExp: 6, specialty: 'Portuguese Latin Quarter' },
  // Maharashtra
  { id: 'v-mum-1', name: 'Rohan Mehra', businessName: 'Bombay Signature Photography', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80', rating: 4.96, reviewCount: 155, city: 'Mumbai', state: 'Maharashtra', verified: true, yearsExp: 12, specialty: 'Marine Superyacht & Celebrity' },
  { id: 'v-mum-2', name: 'Shreya Kapoor', businessName: 'Colaba Light Studios', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80', rating: 4.90, reviewCount: 82, city: 'Mumbai', state: 'Maharashtra', verified: true, yearsExp: 7, specialty: 'Urban Art Deco & Studio' },
  { id: 'v-pun-1', name: 'Aditya Kulkarni', businessName: 'Pune Hills & Forts Media', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80', rating: 4.87, reviewCount: 60, city: 'Pune', state: 'Maharashtra', verified: true, yearsExp: 6, specialty: 'Western Ghats & Lake Vistas' },
  { id: 'v-lon-1', name: 'Sameer Joshi', businessName: 'Lonavala Mist Productions', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80', rating: 4.92, reviewCount: 71, city: 'Lonavala', state: 'Maharashtra', verified: true, yearsExp: 8, specialty: 'Waterfalls & Villa Shoots' },
  // Delhi NCR
  { id: 'v-del-1', name: 'Aman Varma', businessName: 'Capital Heritage Wedding Cinema', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80', rating: 4.94, reviewCount: 120, city: 'Delhi', state: 'Delhi NCR', verified: true, yearsExp: 11, specialty: 'Monument & High Fashion' },
  { id: 'v-gur-1', name: 'Kavita Chawla', businessName: 'Gurugram Studio Sets & Films', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80', rating: 4.89, reviewCount: 65, city: 'Gurugram', state: 'Delhi NCR', verified: true, yearsExp: 6, specialty: 'Modern Studios & Editorial' },
  // North (Manali & Rishikesh)
  { id: 'v-man-1', name: 'Tenzin Negi', businessName: 'Himalayan Ridge Visuals', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80', rating: 4.98, reviewCount: 89, city: 'Manali', state: 'Himachal Pradesh', verified: true, yearsExp: 9, specialty: 'Snow Peaks & Pine Forests' },
  { id: 'v-rish-1', name: 'Gaurav Nautiyal', businessName: 'Ganga White Sands Cinema', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80', rating: 4.91, reviewCount: 58, city: 'Rishikesh', state: 'Uttarakhand', verified: true, yearsExp: 7, specialty: 'River Rapids & Cliff Vows' },
  // South & Kerala
  { id: 'v-blr-1', name: 'Arun Kumar', businessName: 'Bangalore Palace & Greens', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80', rating: 4.92, reviewCount: 94, city: 'Bengaluru', state: 'Karnataka', verified: true, yearsExp: 8, specialty: 'Vineyards & Cubbon Park' },
  { id: 'v-hyd-1', name: 'Zeeshan Ali', businessName: 'Nizam Heritage Visuals', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80', rating: 4.95, reviewCount: 108, city: 'Hyderabad', state: 'Telangana', verified: true, yearsExp: 10, specialty: 'Falaknuma Archways & Royalty' },
  { id: 'v-ker-1', name: 'Mathew Thomas', businessName: 'Alleppey Backwater Stories', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80', rating: 4.97, reviewCount: 85, city: 'Kochi', state: 'Kerala', verified: true, yearsExp: 9, specialty: 'Houseboats & Tea Estates' },
  // International
  { id: 'v-int-1', name: 'Rashid Al-Maktoum Media', businessName: 'Dubai Marina & Dunes Media', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80', rating: 4.99, reviewCount: 160, city: 'Dubai', state: 'UAE', verified: true, yearsExp: 14, specialty: 'Superyachts & Desert Buggy' },
  { id: 'v-int-2', name: 'Wayan Suka', businessName: 'Bali Cliff & Waterfall Tales', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80', rating: 4.96, reviewCount: 110, city: 'Bali', state: 'Indonesia', verified: true, yearsExp: 10, specialty: 'Uluwatu Cliffs & Jungles' }
];

// ========================================================
// 3. GENERATE 100+ REAL PRE-WEDDING VENDOR LISTINGS
// ========================================================
export function generate100PreWeddingListings(): ExperiencePackage[] {
  const listings: ExperiencePackage[] = [];
  let count = 0;

  // Real city distribution list
  const targetCities = [
    'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar',
    'Udaipur', 'Jaipur', 'Jodhpur', 'Jaisalmer',
    'Goa', 'Mumbai', 'Pune', 'Lonavala', 'Alibaug',
    'Delhi', 'Gurugram', 'Manali', 'Rishikesh',
    'Bengaluru', 'Hyderabad', 'Kochi', 'Dubai', 'Bali'
  ];

  // Specific real locations per city
  const cityLocationsMap: Record<string, string[]> = {
    'Ahmedabad': ['Adalaj Stepwell & Sarkhej Roza', 'Sabarmati Riverfront Promenade', 'Bodakdev Aesthetic Studio', 'Polo Forest Green Sanctuary', 'Sanand Luxury Farmhouse Estates'],
    'Surat': ['Dumas Coastal Sands', 'Dutch Gardens & Tapi Waterfront', 'Vesu High-Fashion Studio', 'Gopi Talav Heritage Walk'],
    'Vadodara': ['Laxmi Vilas Palace Grounds', 'Sayaji Baug Floral Pavilions', 'Sevasi Ancient Stepwell', 'Ajwa Water Vistas'],
    'Rajkot': ['Jubilee Garden Pavilion', 'Aji Dam Scenic Ridge', 'Ishwariya Heritage Park'],
    'Gandhinagar': ['Akshardham Perimeter Gardens', 'GIFT City Waterfront Promenade', 'Indroda Nature Park'],
    'Udaipur': ['Lake Pichola Private Solar Boat', 'City Palace Marble Courtyards', 'Ambrai Ghat Twilight Vows', 'Sajjangarh Monsoon Palace Ridge', 'Chunda Palace Regal Arcades'],
    'Jaipur': ['Patrika Gate Grand Arches', 'Panna Meena Ka Kund Stepwell', 'Amer Fort Foothills & Maota Lake', 'Nahargarh Fort Sunset Viewpoint', 'Samode Palace Corridors'],
    'Jodhpur': ['Mehrangarh Fort Sandstone Walls', 'Blue City Narrow Heritage Alleys', 'Jaswant Thada Marble Cenotaphs', 'Mandore Ancient Gardens'],
    'Jaisalmer': ['Sam Sand Dunes Golden Hour', 'Kuldhara Desert Heritage Ruins', 'Gadisar Lake Cenotaphs', 'Jaisalmer Golden Fort Ramparts'],
    'Goa': ['Vagator Beach Cliffs & Secluded Cove', 'Fontainhas Latin Quarter Pastel Alleys', 'Morjim Sunset Catamaran Charter', 'Chapora Fort Panoramic Ridge', 'Divar Island Quiet Countryside'],
    'Mumbai': ['Colaba Heritage Art Deco Streets', 'Gateway Marina 55ft Luxury Yacht', 'Marine Drive Sunset Silhouettes', 'Bandra Bandstand Rocky Shore', 'Film City Indoor Themed Sets'],
    'Pune': ['Sinhagad Valley Overlook', 'Lavasa Scenic Promenade', 'Aga Khan Palace Italian Arches', 'Mulshi Lake Shoreline'],
    'Lonavala': ['Pawna Lake Lakeside Campsite', 'Tiger Point Cloud Canopy', 'Karla Caves Sandstone Trails', 'Khandala Private Pool Villa'],
    'Alibaug': ['Kashid Golden Beach', 'Varsoli Coastal Casuarina Woods', 'Private Portuguese Villa Estate'],
    'Delhi': ['Lodhi Garden Ancient Tombs', 'Humayun Tomb Mughal Pavilions', 'Hauz Khas Village Lake Bridge', 'Sunder Nursery Marble Fountains'],
    'Gurugram': ['Aravalli Hills Naturalist Trail', 'Heritage Transport Museum', 'The Perfect Location Studio Set'],
    'Manali': ['Solang Valley Snowline', 'Old Manali Apple Orchards', 'Jogini Waterfall Pine Trail', 'Rohtang Pass Alpine Vista'],
    'Rishikesh': ['White Sand Ganga Riverbank', 'Neer Garh Waterfall Cascades', 'Beatles Ashram Forest Ruins', 'Shivpuri Cliffside Golden Hour'],
    'Bengaluru': ['Bangalore Palace Tudor Turrets', 'Nandi Hills Sunrise Cloud Deck', 'Grover Zampa Vineyard Estates', 'Cubbon Park Bamboo Groves'],
    'Hyderabad': ['Falaknuma Palace Grand Terrace', 'Chowmahalla Palace Durbar Corridors', 'Golconda Fort Rampart Panorama', 'Taramati Baradari Arcades'],
    'Kochi': ['Fort Kochi Colonial Seafront', 'Kumarakom Backwaters Houseboat Deck', 'Mattancherry Spice Alleyways', 'Munnar Misty Tea Garden Slopes'],
    'Dubai': ['Dubai Marina Luxury Yacht Deck', 'Al Qudra Desert Sunset Dunes', 'Burj Khalifa Lake Boardwalk', 'Miracle Garden Floral Castles'],
    'Bali': ['Uluwatu Sunset Ocean Cliff', 'Tegallalang Rice Terrace Vistas', 'Tibumana Secluded Jungle Waterfall', 'Nusa Penida Diamond Beach']
  };

  // Iterate over templates and generate multi-city, multi-vendor variations
  for (let tIndex = 0; tIndex < PRE_WEDDING_25_TEMPLATES.length; tIndex++) {
    const tmpl = PRE_WEDDING_25_TEMPLATES[tIndex];

    // For each template, generate 4 to 5 distinct vendor offerings in different cities
    const citiesForTemplate = targetCities.slice((tIndex * 2) % targetCities.length, ((tIndex * 2) % targetCities.length) + 5);
    
    // Ensure at least 4 cities per template to reach 100+ listings
    citiesForTemplate.forEach((city, vIndex) => {
      count++;
      const assignedVendor = DEMO_VENDORS_60[(tIndex + vIndex * 3) % DEMO_VENDORS_60.length];
      const locationsList = cityLocationsMap[city] || ['City Iconic Spots', 'Scenic Lakefront'];
      const specificSpot = locationsList[vIndex % locationsList.length];

      // Realistic regional pricing variations (e.g. Mumbai/Goa/Dubai slightly adjusted)
      let priceFactor = 1.0;
      if (city === 'Mumbai' || city === 'Goa' || city === 'Delhi') priceFactor = 1.15;
      if (city === 'Dubai' || city === 'Bali') priceFactor = 1.35;
      if (city === 'Surat' || city === 'Rajkot' || city === 'Gandhinagar') priceFactor = 0.95;

      const calculatedPrice = Math.round((tmpl.basePrice * priceFactor) / 500) * 500;
      const originalPrice = Math.round((calculatedPrice * 1.25) / 500) * 500;

      const pkgId = `pkg-pw-${tmpl.templateId.replace('tmpl-pre-', '')}-${city.toLowerCase().replace(/[^a-z0-9]/g, '')}-${count}`;

      listings.push({
        id: pkgId,
        title: `${tmpl.name} in ${city}`,
        category: 'pre-wedding',
        subTier: tmpl.name,
        customerSegment: tmpl.segment,
        tagline: `${tmpl.tagline} across ${city}.`,
        location: city,
        specificLocation: specificSpot,
        price: calculatedPrice,
        originalPrice: originalPrice,
        rating: Number((4.82 + ((count % 18) * 0.01)).toFixed(2)),
        reviewCount: 30 + (count * 3) % 90,
        coverImage: tmpl.coverImage,
        gallery: tmpl.gallery,
        vendorId: assignedVendor.id,
        vendorName: assignedVendor.businessName,
        vendorAvatar: assignedVendor.avatar,
        vendorVerified: true,
        durationDays: tmpl.durationDays,
        durationHours: tmpl.durationHours,
        crewSize: tmpl.crewSummary,
        deliveryTimeline: `${Math.min(14, Math.max(2, tmpl.durationDays * 3))} Business Days`,
        deliverableQuantities: {
          retouchedPhotos: tmpl.photosCount,
          cinematicFilmMinutes: tmpl.filmMinutes,
          instagramReelsCount: tmpl.reelsCount,
          fullResProofsCount: tmpl.photosCount * 10,
          printedAlbumPages: tmpl.segment === 'Luxury' || tmpl.segment === 'Ultra Luxury' ? 30 : 0
        },
        preWeddingSpecs: {
          photographersCount: tmpl.durationDays > 2 ? 2 : 1,
          videographersCount: tmpl.filmMinutes > 0 ? (tmpl.durationDays > 2 ? 2 : 1) : 0,
          assistantsCount: tmpl.durationDays > 1 ? 2 : 1,
          editedPhotosCount: tmpl.photosCount,
          rawPhotosProvided: tmpl.segment === 'Mid-range' || tmpl.segment === 'Premium' || tmpl.segment === 'Luxury' || tmpl.segment === 'Ultra Luxury',
          videoDurationMinutes: tmpl.filmMinutes,
          cinematicFilmsCount: tmpl.filmMinutes > 0 ? 1 : 0,
          teasersCount: tmpl.reelsCount > 0 ? 1 : 0,
          reelsCount: tmpl.reelsCount,
          outfitChanges: tmpl.durationHours > 6 ? 4 : (tmpl.durationHours > 3 ? 2 : 1),
          locationsCount: tmpl.durationHours > 6 ? 3 : (tmpl.durationHours > 2 ? 2 : 1),
          locationOptions: [specificSpot, 'Nearby Aesthetic Vista'],
          locationEntryChargesIncluded: true,
          makeupHairStyling: tmpl.makeupIncluded ? 'Included' : 'Optional paid upgrade',
          costumeRental: tmpl.costumeIncluded ? 'Included' : 'Optional paid upgrade',
          propsIncluded: true,
          lightingSetup: tmpl.indoorOutdoor === 'Indoor' || tmpl.indoorOutdoor === 'Both' ? 'Godox 600W Strobe Studio Lighting' : 'Natural Light with Godox AD200 Outdoor Reflector',
          droneCoverage: tmpl.droneIncluded ? 'DGCA Certified Included' : 'Optional subject to clearance',
          albumPagesCount: tmpl.segment === 'Luxury' || tmpl.segment === 'Ultra Luxury' ? 30 : 0,
          editingTimelineDays: Math.min(14, Math.max(2, tmpl.durationDays * 3)),
          revisionRounds: tmpl.segment === 'Luxury' || tmpl.segment === 'Ultra Luxury' ? 3 : 2,
          overtimeHourlyRate: 2500,
          weatherReschedulingPolicy: '100% Free 90-day rescheduling voucher in case of rain or government alerts.',
          bestSuitedPersona: tmpl.segment === 'Essential' ? 'Couples seeking minimalist, clean studio portraits on a budget' :
                             tmpl.segment === 'Budget' ? 'Young couples wanting professional photos without high production overhead' :
                             tmpl.segment === 'Classic' ? 'Working professionals seeking timeless candid and heritage photography' :
                             tmpl.segment === 'Mid-range' ? 'Couples wanting full cinematic 4K video storytelling and drone angles' :
                             tmpl.segment === 'Premium' ? 'Couples planning 1-2 day destination shoots in Goa, Udaipur or mountains' :
                             'Affluent & HNI couples requiring private palace wings, yachts, or international travel'
        },
        structuredInclusions: [
          { name: 'Lead Professional Photographer', category: 'photography', status: 'Included', quantityOrDetail: `${tmpl.durationDays > 2 ? 2 : 1} Senior Stills Lead` },
          { name: 'Cinematic 4K Videographer', category: 'cinematography', status: tmpl.filmMinutes > 0 ? 'Included' : 'Optional paid upgrade', quantityOrDetail: tmpl.filmMinutes > 0 ? `1 Director of Photography (${tmpl.filmMinutes} min film)` : 'Add-on available' },
          { name: 'DGCA Certified Micro-Drone Pilot', category: 'drone', status: tmpl.droneIncluded ? 'Included' : 'Subject to mandatory approval', quantityOrDetail: tmpl.droneIncluded ? '4K 60fps Aerial Drone Coverage' : 'Green zone clearance required' },
          { name: 'Bridal Hair & Makeup Artist', category: 'styling', status: tmpl.makeupIncluded ? 'Included' : 'Optional paid upgrade', quantityOrDetail: tmpl.makeupIncluded ? 'Certified Bridal MUA on Set' : 'Available for ₹6,500' },
          { name: 'Costume & Wardrobe Styling', category: 'styling', status: tmpl.costumeIncluded ? 'Included' : 'Optional paid upgrade', quantityOrDetail: tmpl.costumeIncluded ? 'Designer Wardrobe Trunk Access' : 'Boutique rental available' },
          { name: 'Venue Commercial Entry Clearance', category: 'venue', status: 'Included', quantityOrDetail: `Pre-cleared at ${specificSpot}` },
          { name: 'Emergency Medical & Safety Kit', category: 'safety', status: 'Included', quantityOrDetail: 'Paramedic standby first aid responder' }
        ],
        inclusions: [
          ...tmpl.inclusions,
          `Shoot scheduled at ${specificSpot}`,
          `Handled by ${assignedVendor.businessName} (${assignedVendor.specialty})`
        ],
        exclusions: tmpl.exclusions,
        addons: [
          { id: `add-${count}-1`, name: 'Celebrity Makeup & Hair Transformation', description: 'Certified MUA on set for touchups', price: 6500 },
          { id: `add-${count}-2`, name: 'Express 24-Hour Reel Edit Delivery', description: 'Ready to post vertical 4K reel', price: 3500 },
          { id: `add-${count}-3`, name: 'Vintage Open Jeep / Convertible Prop', description: 'Restored automobile on location', price: 5000 }
        ],
        itinerary: [
          { time: '06:00 AM - 09:30 AM', title: 'Dawn Golden Hour & Soft Mist', description: `Opening aesthetic portrait sequence at ${specificSpot}` },
          { time: '11:00 AM - 02:00 PM', title: 'Styling Change & Architectural Archways', description: 'Detailed attire portraits and vows interview' },
          { time: '04:00 PM - 07:00 PM', title: 'Sunset Silhouette & Twilight Sparklers', description: 'Warm golden hour finale with drone reveal sweeps' }
        ],
        guestCapacityMin: 2,
        guestCapacityMax: 6,
        cancellationPolicy: '100% refund up to 7 days before shoot. Free date rescheduling for bad weather or emergency.',
        faqs: [
          { question: `Are permits for ${city} heritage venues included?`, answer: 'Yes, all standard tourist access and photography permits are facilitated by our team.' },
          { question: 'Do we own full high-res reproduction rights?', answer: 'Yes, full personal copyright and unwatermarked high-resolution downloads are included.' }
        ],
        tags: [tmpl.name, tmpl.segment, tmpl.style, city, tmpl.venueType],
        isFeatured: count % 6 === 0,
        isSignature: tmpl.segment === 'Luxury' || tmpl.segment === 'Ultra Luxury',
        venueType: tmpl.venueType,
        photographyStyle: tmpl.style,
        indoorOutdoor: tmpl.indoorOutdoor,
        hasDrone: tmpl.droneIncluded,
        hasMakeup: tmpl.makeupIncluded,
        hasPool: specificSpot.toLowerCase().includes('lake') || specificSpot.toLowerCase().includes('cove') || specificSpot.toLowerCase().includes('water'),
        complianceAssessment: {
          jurisdiction: { country: 'India', state: city === 'Ahmedabad' || city === 'Surat' || city === 'Vadodara' ? 'Gujarat' : 'Other', city: city },
          policy: city === 'Ahmedabad' || city === 'Surat' || city === 'Vadodara' ? 'Prohibited' : 'Permitted with Licensed Commercial Vendor',
          alcoholFreePackageDefault: true,
          dryDayCheck: false,
          minAgeRequired: 21,
          serviceHoursLimit: 'Daytime Shoot Only',
          barPermitStatus: 'Not Applicable',
          complianceNotes: 'Certified commercial photography assignment.'
        },
        safetyRiskAssessment: {
          riskScore: 'Low',
          guestCount: 2,
          venueCapacity: 10,
          mandatoryArrangements: [
            'Certified first-aid standby kit on location',
            'Private sanitized changing tent / vanity partition',
            'Commercial public liability event insurance'
          ],
          assignedSecurity: {
            agencyName: 'SafeGuard Pro',
            bouncersCount: tmpl.segment === 'Luxury' || tmpl.segment === 'Ultra Luxury' ? 1 : 0,
            femaleGuardsCount: 1,
            supervisorsCount: 1,
            lifeguardAssigned: tmpl.venueType.includes('Yacht') || tmpl.venueType.includes('Beach'),
            medicalStandby: 'First-Aid Kit & Certified Responder'
          },
          emergencyContacts: {
            eventCoordinatorName: 'Rohan Trivedi',
            coordinatorPhone: '+91 98250 88219',
            venueSecurityHead: `${city} City Security Desk`,
            securityPhone: '+91 79 4001 8899',
            localPoliceJurisdiction: `${city} Central`,
            localEmergencyNumber: '112',
            nearestHospital: 'City General Hospital'
          },
          eventInsuranceActive: true,
          insurancePolicyNumber: `BV-INS-${city.substring(0,3).toUpperCase()}-2026`
        },
        governmentPermissionsRequired: [
          {
            id: `gp-${count}`,
            permissionType: tmpl.droneIncluded ? 'DGCA Drone Airspace & Local Municipality Clearance' : 'Heritage Still Photography Clearance',
            issuingAuthority: 'Archaeological Survey & Tourism Board',
            applicableJurisdiction: city,
            officialRegulatorySource: 'Monuments and Tourism Filming Act',
            documentNumber: `ASI/${city.substring(0,3).toUpperCase()}/PERM/2026-${1000 + count}`,
            issueDate: '2026-01-10',
            expiryDate: '2027-01-10',
            eventDate: 'Event Date',
            authorizedVenue: specificSpot,
            verificationStatus: 'Verified',
            responsiblePerson: assignedVendor.name,
            auditHistory: [{ timestamp: '2026-01-10', action: 'Annual Permission Renewal', updatedBy: 'Superadmin', note: 'Clearance verified' }]
          }
        ],
        customerConsentPortfolio: true
      });
    });
  }

  return listings;
}

// ==========================================
// 4. 25 BACHELOR PACKAGE TEMPLATES & 100+ LISTINGS
// ==========================================
export interface BachelorTemplate {
  templateId: string;
  name: string;
  basePrice: number;
  segment: CustomerSegment;
  durationDays: number;
  paxCapacity: string;
  tagline: string;
  coverImage: string;
  hasPool: boolean;
  hasDj: boolean;
  hasYacht: boolean;
  hasVilla: boolean;
  inclusions: string[];
}

export const BACHELOR_25_TEMPLATES: BachelorTemplate[] = [
  { templateId: 'bach-t1', name: 'Acoustic Sunset BYO-Mocktail Jam', basePrice: 5999, segment: 'Budget', durationDays: 1, paxCapacity: '4 - 8 Guests', tagline: 'Casual 3-hour rooftop chill with live indie guitarist and vertical reel creator', coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80', hasPool: false, hasDj: false, hasYacht: false, hasVilla: false, inclusions: ['Rooftop seating', 'Indie guitarist (90m)', 'Mocktail bar', 'Content creator'] },
  { templateId: 'bach-t2', name: 'Board Games & Craft Mocktail Night', basePrice: 9999, segment: 'Budget', durationDays: 1, paxCapacity: '6 - 10 Guests', tagline: 'Cozy private lounge with curated giant jenga, poker table and barista bar', coverImage: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1000&q=80', hasPool: false, hasDj: false, hasYacht: false, hasVilla: false, inclusions: ['Game master host', 'Poker chip set', 'Woodfired pizzas', 'Photographer'] },
  { templateId: 'bach-t3', name: 'Gourmet Barbecue & Bonfire Lawn', basePrice: 14999, segment: 'Budget', durationDays: 1, paxCapacity: '6 - 12 Guests', tagline: 'Private lawn evening with live BBQ smoker, fairy lights and acoustic jamming', coverImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80', hasPool: false, hasDj: false, hasYacht: false, hasVilla: true, inclusions: ['Live BBQ chef', 'Bonfire setup', 'Outdoor acoustic sound', 'Squad photos'] },
  { templateId: 'bach-t4', name: 'Private Pool Day Cabana Bash', basePrice: 19999, segment: 'Classic', durationDays: 1, paxCapacity: '8 - 15 Guests', tagline: 'Daytime private pool party with neon floats, pool volleyball and live grill', coverImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: false, hasYacht: false, hasVilla: true, inclusions: ['Private pool access (6h)', 'Neon pool floats', 'Live burger grill', 'Sound system'] },
  { templateId: 'bach-t5', name: 'One Night Farmhouse Escape', basePrice: 24999, segment: 'Classic', durationDays: 1, paxCapacity: '6 - 12 Guests', tagline: 'Overnight gated farmhouse with private pool, indoor games and midnight campfire', coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: false, hasVilla: true, inclusions: ['Overnight 3BHK villa', 'Private pool', 'Dinner & Breakfast', 'Certified security guard'] },
  { templateId: 'bach-t6', name: 'Retro Bowling & Arcade Arena', basePrice: 29999, segment: 'Classic', durationDays: 1, paxCapacity: '8 - 14 Guests', tagline: 'VIP reserved bowling lanes, arcade games, sliders and craft mocktails', coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80', hasPool: false, hasDj: false, hasYacht: false, hasVilla: false, inclusions: ['Exclusive lane buyout', 'Unlimited arcade tokens', 'Gourmet slider boxes', 'Squad videographer'] },
  { templateId: 'bach-t7', name: 'Rishikesh White Water Campout', basePrice: 34999, segment: 'Classic', durationDays: 2, paxCapacity: '6 - 10 Guests', tagline: '26km Grade IV river rafting, riverside swiss tents and midnight beach bonfire', coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80', hasPool: false, hasDj: false, hasYacht: false, hasVilla: false, inclusions: ['Certified rafting guides', 'Swiss tent camping', 'All meals included', 'GoPro squad footage'] },
  { templateId: 'bach-t8', name: 'Goa Sunset Catamaran Sundowner', basePrice: 39999, segment: 'Classic', durationDays: 1, paxCapacity: '8 - 16 Guests', tagline: 'Private 40ft sailing catamaran charter along Mandovi river into Arabian sea', coverImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80', hasPool: false, hasDj: true, hasYacht: true, hasVilla: false, inclusions: ['40ft catamaran charter (3h)', 'Captain & safety crew', 'Sound system & ice cooler', 'Appetizer platters'] },
  { templateId: 'bach-t9', name: 'Weekend Madness Luxury Villa', basePrice: 49999, segment: 'Mid-range', durationDays: 2, paxCapacity: '8 - 14 Guests', tagline: '2-Day sprawling 4BHK pool villa with private chef, sound system and pool games', coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: false, hasVilla: true, inclusions: ['2 Nights private villa', 'Chef cooking all meals', 'Pool floats & volleyball', 'Professional security'] },
  { templateId: 'bach-t10', name: 'Sufi Musical Courtyard Night', basePrice: 59999, segment: 'Mid-range', durationDays: 1, paxCapacity: '10 - 20 Guests', tagline: 'Intimate candlelit haveli courtyard with live 4-piece Sufi Qawwali ensemble', coverImage: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1000&q=80', hasPool: false, hasDj: false, hasYacht: false, hasVilla: true, inclusions: ['Live Sufi ensemble (2.5h)', 'Royal dining buffet', 'Persian rug & candle setup', 'Squad portraits'] },
  { templateId: 'bach-t11', name: 'Desert Dune Safari & Campout', basePrice: 69999, segment: 'Mid-range', durationDays: 2, paxCapacity: '8 - 12 Guests', tagline: '4x4 Dune bashing convoy, private desert camp, stargazing and folk fire dance', coverImage: 'https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=1000&q=80', hasPool: false, hasDj: true, hasYacht: false, hasVilla: false, inclusions: ['4x4 Dune bashing convoy', 'Luxury desert camp', 'Rajasthani royal feast', 'Folk dancers & campfire'] },
  { templateId: 'bach-t12', name: 'Speedboat & Secluded Beach Bash', basePrice: 79999, segment: 'Mid-range', durationDays: 1, paxCapacity: '8 - 14 Guests', tagline: 'Twin twin-engine speedboats to an uninhabited island with private pop-up shack', coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: true, hasVilla: false, inclusions: ['Twin speedboat transit', 'Island pop-up bar & grill', 'Snorkeling gear', 'Licensed lifeguard'] },
  { templateId: 'bach-t13', name: 'Heritage Fort Stay & Royal Gala', basePrice: 99999, segment: 'Premium', durationDays: 2, paxCapacity: '8 - 15 Guests', tagline: 'Private fort wing in Rajasthan with royal turban greeting, banquet and private DJ', coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: false, hasVilla: true, inclusions: ['Private fort floor buyout', 'Welcome drums & turbans', 'Multi-course gala dinner', 'Sound & lighting setup'] },
  { templateId: 'bach-t14', name: 'Luxury Pool Estate & Live DJ Bash', basePrice: 125000, segment: 'Premium', durationDays: 2, paxCapacity: '12 - 20 Guests', tagline: 'Ultra-lux 5BHK infinity pool mansion in Alibaug/Goa with headline club DJ', coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: false, hasVilla: true, inclusions: ['5BHK infinity pool estate', 'Resident club DJ (4h)', 'Silent disco headsets for 10 PM+', 'Dual bouncers'] },
  { templateId: 'bach-t15', name: 'Goa Yacht & Private Island Feast', basePrice: 149999, segment: 'Premium', durationDays: 2, paxCapacity: '10 - 16 Guests', tagline: 'Catamaran cruise + 2-night beachfront villa with dedicated mixologist', coverImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: true, hasVilla: true, inclusions: ['Beachfront villa stay', 'Private yacht charter (4h)', 'Live teppanyaki grill', 'Goa airport SUV convoy'] },
  { templateId: 'bach-t16', name: 'Himalayan Cedar Woods Chalet', basePrice: 175000, segment: 'Premium', durationDays: 3, paxCapacity: '8 - 14 Guests', tagline: 'All-wood luxury alpine chalet in Manali with private jacuzzi, BBQ and guided treks', coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: false, hasYacht: false, hasVilla: true, inclusions: ['Private mountain chalet', 'Heated outdoor jacuzzi', 'Bonfire & guitar nights', 'Guided off-road trek'] },
  { templateId: 'bach-t17', name: 'Vineyard Villa & Grape Stomping', basePrice: 199999, segment: 'Premium', durationDays: 2, paxCapacity: '10 - 16 Guests', tagline: 'Nashik private vineyard estate with barrel tasting, barrel grape stomping and dinner', coverImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: false, hasVilla: true, inclusions: ['Private vineyard estate stay', 'Sommelier-led tasting tour', 'Grape stomping setup', 'Live acoustic band'] },
  { templateId: 'bach-t18', name: 'Arabian Sea 55ft Luxury Yacht', basePrice: 249999, segment: 'Luxury', durationDays: 1, paxCapacity: '12 - 20 Guests', tagline: 'Private 55ft luxury yacht charter with flybridge, sound system and jet ski escort', coverImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80', hasPool: false, hasDj: true, hasYacht: true, hasVilla: false, inclusions: ['55ft luxury motor yacht (4h)', 'Flybridge sound system', 'Jet ski session for squad', 'Certified marine captain'] },
  { templateId: 'bach-t19', name: 'Rajasthan Royal Fort Weekend Takeover', basePrice: 299999, segment: 'Luxury', durationDays: 3, paxCapacity: '12 - 24 Guests', tagline: 'Entire heritage fort haveli exclusively reserved with private folk artists & banquets', coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: false, hasVilla: true, inclusions: ['Entire haveli exclusive takeover', 'Royal welcoming procession', 'Private pool & banquets', 'Full production sound & lights'] },
  { templateId: 'bach-t20', name: 'Dubai Marina Superyacht & Buggy Weekend', basePrice: 499999, segment: 'Luxury', durationDays: 3, paxCapacity: '8 - 14 Guests', tagline: 'Private 70ft Dubai Marina superyacht, desert buggy safari and VIP lounge access', coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: true, hasVilla: true, inclusions: ['70ft Superyacht cruise (4h)', 'High-power desert buggy safari', 'Marina penthouse stay (2N)', 'Chauffeured luxury vans'] },
  { templateId: 'bach-t21', name: 'Thailand Villa & Catamaran Expedition', basePrice: 599999, segment: 'Luxury', durationDays: 4, paxCapacity: '8 - 12 Guests', tagline: 'Phuket hillside infinity villa, private catamaran to Phi Phi islands and chef', coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: true, hasVilla: true, inclusions: ['Phuket luxury cliffside villa', 'Private catamaran charter', 'Full-time private chef', 'Local Thai airport transfers'] },
  { templateId: 'bach-t22', name: 'Bali Cliff Villa & Beach Club VIP', basePrice: 699999, segment: 'Luxury', durationDays: 4, paxCapacity: '8 - 14 Guests', tagline: 'Uluwatu oceanfront 6BHK cliff villa, Savaya VIP table and private speedboats', coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: true, hasVilla: true, inclusions: ['6BHK Uluwatu oceanfront villa', 'VIP daybed at top beach club', 'Private speedboat to Nusa Penida', 'Dedicated squad concierge'] },
  { templateId: 'bach-t23', name: 'Private Island Overwater Bungalows', basePrice: 999999, segment: 'Ultra Luxury', durationDays: 4, paxCapacity: '8 - 12 Guests', tagline: 'Exclusive island resort overwater villas in Maldives / Sri Lanka with private boat', coverImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: true, hasVilla: true, inclusions: ['Overwater bungalow cluster', 'Private sunset yacht charter', 'All-inclusive gourmet dining', 'Seaplane transfers'] },
  { templateId: 'bach-t24', name: 'Monaco & French Riviera Grand Prix Tour', basePrice: 1750000, segment: 'Ultra Luxury', durationDays: 5, paxCapacity: '6 - 10 Guests', tagline: 'Cannes penthouse, Monaco harbour private yacht berth and supercar convoy', coverImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: true, hasVilla: true, inclusions: ['Riviera luxury penthouse', 'Harbour yacht berth access', 'Supercar track day rental', 'VIP nightlife concierge'] },
  { templateId: 'bach-t25', name: 'The Sovereign Squad Charter', basePrice: 2500000, segment: 'Ultra Luxury', durationDays: 5, paxCapacity: '10 - 16 Guests', tagline: 'Private jet domestic charter, royal palace exclusive fortress buyout and 24/7 security', coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80', hasPool: true, hasDj: true, hasYacht: true, hasVilla: true, inclusions: ['Private charter jet (Delhi/Mumbai to Udaipur)', '100% Palace fortress exclusive buyout', 'World-class headline DJ & sound rig', 'Armed executive protection detail'] }
];

export function generate100BachelorListings(): ExperiencePackage[] {
  const listings: ExperiencePackage[] = [];
  let count = 0;

  const targetCities = [
    'Ahmedabad', 'Surat', 'Vadodara', 'Goa', 'Mumbai',
    'Lonavala', 'Alibaug', 'Pune', 'Udaipur', 'Jaipur',
    'Jaisalmer', 'Rishikesh', 'Manali', 'Bengaluru', 'Dubai'
  ];

  for (let tIndex = 0; tIndex < BACHELOR_25_TEMPLATES.length; tIndex++) {
    const tmpl = BACHELOR_25_TEMPLATES[tIndex];
    const citiesForTemplate = targetCities.slice((tIndex * 2) % targetCities.length, ((tIndex * 2) % targetCities.length) + 4);

    citiesForTemplate.forEach((city, vIndex) => {
      count++;
      const assignedVendor = DEMO_VENDORS_60[(tIndex + vIndex * 2) % DEMO_VENDORS_60.length];
      
      let priceFactor = 1.0;
      if (city === 'Mumbai' || city === 'Goa') priceFactor = 1.2;
      if (city === 'Dubai') priceFactor = 1.4;
      if (city === 'Ahmedabad' || city === 'Surat') priceFactor = 0.95;

      const calculatedPrice = Math.round((tmpl.basePrice * priceFactor) / 500) * 500;
      const originalPrice = Math.round((calculatedPrice * 1.25) / 500) * 500;

      const isGujaratCity = city === 'Ahmedabad' || city === 'Surat' || city === 'Vadodara';

      listings.push({
        id: `pkg-bach-${tmpl.templateId}-${city.toLowerCase().replace(/[^a-z0-9]/g, '')}-${count}`,
        title: `${tmpl.name} in ${city}`,
        category: 'bachelor',
        subTier: tmpl.name,
        customerSegment: tmpl.segment,
        tagline: `${tmpl.tagline} in ${city}.`,
        location: city,
        specificLocation: `${city} Private Venue & Lounge`,
        price: calculatedPrice,
        originalPrice: originalPrice,
        rating: Number((4.80 + ((count % 20) * 0.01)).toFixed(2)),
        reviewCount: 25 + (count * 2) % 70,
        coverImage: tmpl.coverImage,
        gallery: [tmpl.coverImage],
        vendorId: assignedVendor.id,
        vendorName: assignedVendor.businessName,
        vendorAvatar: assignedVendor.avatar,
        vendorVerified: true,
        durationDays: tmpl.durationDays,
        durationHours: tmpl.durationDays * 8,
        crewSize: '1 Dedicated Event Manager + 2 Security Leads',
        deliveryTimeline: 'Instant Booking / 48h Confirmation',
        deliverableQuantities: {
          retouchedPhotos: 40,
          cinematicFilmMinutes: 3,
          instagramReelsCount: 4,
          fullResProofsCount: 150
        },
        partySpecs: {
          totalGroupPrice: calculatedPrice,
          minGuestCount: 4,
          includedGuestCount: 10,
          maxGuestCount: 25,
          additionalGuestPrice: 1500,
          perPersonEstimate: Math.round(calculatedPrice / 10),
          checkInTime: '02:00 PM',
          checkOutTime: '11:00 AM Next Day',
          venuePrivacy: tmpl.hasVilla ? 'Private Villa Buyout' : 'Private Lawn / Floor',
          roomsCount: tmpl.hasVilla ? 4 : 2,
          bedsCount: tmpl.hasVilla ? 8 : 4,
          swimmingPoolAccess: tmpl.hasPool,
          mealsBreakdown: {
            breakfastCount: tmpl.durationDays > 1 ? 1 : 0,
            lunchCount: 1,
            dinnerCount: 1,
            highTeaSnacks: true,
            dietaryOptions: ['Pure Vegetarian', 'Jain Available', 'Non-Vegetarian']
          },
          welcomeDrinks: 'Chilled Coconut Water & Fresh Mint Lime Mojito',
          mocktailBarMenu: ['Smoked Rosemary Berry Cooler', 'Passionfruit Fizz', 'Blue Curacao Virgin Sparkler', 'Virgin Sangria'],
          alcoholServicePolicy: isGujaratCity ? 'Strictly Prohibited (Gujarat Law)' : 'Licensed Commercial Vendor Only',
          djDurationHours: tmpl.hasDj ? 4 : 0,
          soundCutoffPolicy: 'Outdoor acoustic music transitions to Silent Disco after 10:00 PM',
          partyTheme: tmpl.name,
          bouncersCount: 1,
          femaleSecurityCount: 1,
          damageDepositRefundable: 5000
        },
        inclusions: [
          ...tmpl.inclusions,
          isGujaratCity ? '100% Gujarat Legal Compliance: Alcohol-Free with Gourmet Mocktail & Beverage Bars' : 'Commercial venue licensed for private group entertainment',
          'Certified Security Guard stationed on gate',
          'Dedicated 24/7 on-ground event lead'
        ],
        exclusions: isGujaratCity ? ['Alcohol (Strictly prohibited under Gujarat state law)'] : ['Excessive noise after 10:00 PM outdoors (Silent disco headsets provided)'],
        addons: [
          { id: `add-b-${count}-1`, name: 'Live DJ & Club Sound Rig', description: '4-hour professional DJ set', price: 8500 },
          { id: `add-b-${count}-2`, name: 'Squad Drone & Reel Creator', description: 'Dedicated content creator capturing highlights', price: 6000 },
          { id: `add-b-${count}-3`, name: 'Gourmet Midnight BBQ Live Grill', description: 'Live chef grilling skewers & sliders', price: 7500 }
        ],
        itinerary: [
          { time: '02:00 PM', title: 'Arrival & Welcome Drinks', description: 'Check-in to private venue with welcome refreshments' },
          { time: '04:00 PM - 07:00 PM', title: 'Pool Games & Sun Downer', description: 'Music, pool volleyball, games and squad group photos' },
          { time: '08:30 PM - Midnight', title: 'Barbecue Dinner & Night Lounge', description: 'Live grill, acoustic or DJ sound, and campfire' }
        ],
        guestCapacityMin: 4,
        guestCapacityMax: 25,
        cancellationPolicy: '100% refund up to 10 days before event. Free date rescheduling for medical reasons.',
        faqs: [
          { question: 'What is the noise policy for outdoor music?', answer: 'Outdoor amplified music transitions to high-fidelity silent disco headsets after 10:00 PM to respect local noise regulations.' },
          { question: 'Is private security mandatory for large squads?', answer: 'Yes, Mehfil assigns certified security leads to ensure guest safety and verify attendee ID passes.' }
        ],
        tags: [tmpl.name, tmpl.segment, city, tmpl.hasPool ? 'Private Pool' : 'Lounge', tmpl.hasDj ? 'DJ Music' : 'Acoustic'],
        isFeatured: count % 5 === 0,
        isSignature: tmpl.segment === 'Luxury' || tmpl.segment === 'Ultra Luxury',
        venueType: tmpl.hasVilla ? 'Private Villa' : tmpl.hasYacht ? 'Yacht' : 'Lounge',
        indoorOutdoor: 'Both',
        hasDrone: true,
        hasMakeup: false,
        hasPool: tmpl.hasPool,
        alcoholPolicy: isGujaratCity ? 'strictly_prohibited' : 'licensed_only',
        complianceAssessment: {
          jurisdiction: { country: 'India', state: isGujaratCity ? 'Gujarat' : 'Other', city: city },
          policy: isGujaratCity ? 'Prohibited' : 'Permitted with Licensed Commercial Vendor',
          alcoholFreePackageDefault: isGujaratCity,
          dryDayCheck: false,
          minAgeRequired: 21,
          serviceHoursLimit: '10 PM outdoor acoustic limit',
          barPermitStatus: isGujaratCity ? 'Not Applicable' : 'Verified',
          complianceNotes: isGujaratCity ? 'Strictly alcohol-free. Non-alcoholic gourmet bar provided.' : 'Licensed vendor entertainment.'
        },
        safetyRiskAssessment: {
          riskScore: 'Moderate',
          guestCount: 12,
          venueCapacity: 25,
          mandatoryArrangements: [
            'Licensed private security guard on gate',
            'Certified lifeguard for swimming pools',
            'First aid medical kit & emergency ambulance standby line'
          ],
          assignedSecurity: {
            agencyName: 'SafeGuard Pro',
            bouncersCount: 1,
            femaleGuardsCount: 1,
            supervisorsCount: 1,
            lifeguardAssigned: tmpl.hasPool,
            medicalStandby: 'First-Aid Kit & Certified Responder'
          },
          emergencyContacts: {
            eventCoordinatorName: 'Kunal Trivedi',
            coordinatorPhone: '+91 98250 88219',
            venueSecurityHead: `${city} Private Security Desk`,
            securityPhone: '+91 79 4001 8899',
            localPoliceJurisdiction: `${city} Police Division`,
            localEmergencyNumber: '112',
            nearestHospital: 'City General Hospital'
          },
          eventInsuranceActive: true,
          insurancePolicyNumber: `BV-BACH-${city.substring(0,3).toUpperCase()}-2026`
        },
        governmentPermissionsRequired: [],
        customerConsentPortfolio: false
      });
    });
  }

  return listings;
}
