import { 
  ExperiencePackage, 
  Vendor, 
  Destination, 
  BookingRequest, 
  Review, 
  PhotoshootLocation,
  GovernmentPermission,
  AlcoholComplianceAssessment,
  SafetyRiskAssessment
} from '../types';

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    tagline: 'Heritage stepwells, serene Sabarmati riverfront & opulent private farmhouses',
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=800&q=80',
    packagesCount: 22,
    popularFor: ['Adalaj Stepwell', 'Polo Forest', 'SG Highway Luxury Farmhouses', 'Riverfront Promenade'],
    jurisdictionRules: 'Gujarat Prohibition Act 1949: Strict alcohol-free standard packages. GIFT City special permit zone.'
  },
  {
    id: 'udaipur',
    name: 'Udaipur',
    state: 'Rajasthan',
    tagline: 'The City of Lakes with majestic royal palaces and heritage grandeur',
    image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=800&q=80',
    packagesCount: 30,
    popularFor: ['Lake Pichola', 'Fateh Sagar', 'Jagmandir', 'Royal Heritage Havelis'],
    jurisdictionRules: 'Rajasthan Tourism & Heritage Monarchy clearances required for boat and palace drone permissions.'
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    tagline: 'The Pink City offering timeless fortresses, royal havelis & vintage roadsters',
    image: 'https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=800&q=80',
    packagesCount: 28,
    popularFor: ['Amer Fort', 'Hawa Mahal', 'Patrika Gate', 'Nahargarh Sunset'],
    jurisdictionRules: 'Archaeological Survey of India (ASI) shoot permit mandatory. Licensed banquet entertainment regulations.'
  },
  {
    id: 'goa',
    name: 'Goa',
    state: 'Goa',
    tagline: 'Sun-kissed beaches, private catamaran sundowners & Portuguese pool villas',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    packagesCount: 36,
    popularFor: ['Vagator Private Villas', 'Fontainhas', 'Yacht Sundowners', 'South Goa Sands'],
    jurisdictionRules: 'Goa Excise & Coastal Regulation Zone (CRZ) water-sports and licensed nightlife compliance.'
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    tagline: 'Colonial gothic architecture, Marine Drive skyline & Alibaug retreats',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80',
    packagesCount: 25,
    popularFor: ['Ballard Estate', 'Marine Drive', 'Alibaug Private Speedboat Villa', 'Bandra Fort'],
    jurisdictionRules: 'Mumbai Port Trust (MbPT) maritime speedboat clearances & BMC outdoor filming permits.'
  },
  {
    id: 'dubai',
    name: 'Dubai & UAE',
    state: 'International',
    tagline: 'Ultra-luxury desert glamping, private Gulf yachts & penthouse skyline shoots',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    packagesCount: 8,
    popularFor: ['Dubai Marina Yacht', 'Bab Al Shams Dunes', 'Downtown Luxury Penthouse'],
    jurisdictionRules: 'UAE Department of Economy & Tourism (DET) commercial filming permits & DTCM compliance.'
  }
];

export const PHOTOSHOOT_LOCATIONS: PhotoshootLocation[] = [
  {
    id: 'loc-1',
    name: 'Royal Mewar Palace Courtyard & Lake Jetty',
    category: 'Royal Palaces',
    city: 'Udaipur',
    state: 'Rajasthan',
    address: 'Lake Palace Road, Pichola, Udaipur, Rajasthan 313001',
    mapCoordinates: '24.5764° N, 73.6835° E',
    hourlyPrice: 4500,
    fullDayPrice: 32000,
    rating: 4.97,
    reviewCount: 88,
    coverImage: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=1200&q=80'
    ],
    availableSlots: ['06:00 AM - 10:00 AM (Sunrise & Lake Mist)', '03:30 PM - 07:30 PM (Golden Hour Sunset)', 'Full Day (06:00 AM - 07:00 PM)'],
    photographyPermissions: 'Formal commercial shoot permit included with booking slip. Access to grand archways, marble corridors & private jetty.',
    droneRestrictions: 'DGCA Certified Drone permitted with 48h prior police NOC and flight controller tag.',
    facilities: {
      changingRooms: true,
      makeupRooms: true,
      parkingAvailable: true,
      washrooms: true,
      propsKitAvailable: true,
      airConditionedRooms: true,
      powerBackup: true
    },
    maxCrewCapacity: 12,
    weatherRestrictions: 'Monsoon covered arcades available; outdoor jetty subject to lake winds during storms.',
    safetyRequirements: 'Mandatory life-vests during boat boarding; private security escort provided by palace management.',
    cancellationPolicy: '100% refund up to 7 days before shoot date; 50% refund up to 48 hours.'
  },
  {
    id: 'loc-2',
    name: 'Adalaj Ancient Stepwell & Sandstone Arcades',
    category: 'Heritage Properties',
    city: 'Ahmedabad',
    state: 'Gujarat',
    address: 'Adalaj Road, Gandhinagar - Ahmedabad Border, Gujarat 382421',
    mapCoordinates: '23.1667° N, 72.5833° E',
    hourlyPrice: 2000,
    fullDayPrice: 14000,
    rating: 4.91,
    reviewCount: 114,
    coverImage: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'
    ],
    availableSlots: ['06:30 AM - 09:30 AM (Minimal Crowd Sunrise)', '04:00 PM - 06:30 PM (Soft Twilight Rays)'],
    photographyPermissions: 'ASI & State Tourism verified commercial still photography permit pre-cleared.',
    droneRestrictions: 'Strictly No-Fly Zone directly over the stepwell sanctum; perimeter ground drone allowed.',
    facilities: {
      changingRooms: true,
      makeupRooms: false,
      parkingAvailable: true,
      washrooms: true,
      propsKitAvailable: false,
      airConditionedRooms: false,
      powerBackup: false
    },
    maxCrewCapacity: 8,
    weatherRestrictions: 'Subterranean stepwell remains 5°C cooler than ambient outdoor temperature.',
    safetyRequirements: 'Non-slip footwear required on ancient steps; caution barriers strictly enforced.',
    cancellationPolicy: 'Full refund up to 72 hours prior to scheduled shoot window.'
  },
  {
    id: 'loc-3',
    name: 'Studio CineTerra & Artificial European Sets',
    category: 'Artificial & Themed Sets',
    city: 'Ahmedabad',
    state: 'Gujarat',
    address: 'Sanand - Sarkhej Highway, Near Club O7, Ahmedabad 382115',
    mapCoordinates: '22.9868° N, 72.4344° E',
    hourlyPrice: 2500,
    fullDayPrice: 18000,
    rating: 4.88,
    reviewCount: 96,
    coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80'
    ],
    availableSlots: ['Morning Slot (07:00 AM - 01:00 PM)', 'Afternoon / Night Lights (02:00 PM - 09:00 PM)', 'Full 12 Hours'],
    photographyPermissions: 'Full private commercial use across 22 built backdrops (Santorini, Paris Bistro, Royal Haveli, Neon Alley).',
    droneRestrictions: 'Indoor micro-drone allowed; outdoor drone allowed up to 120ft altitude.',
    facilities: {
      changingRooms: true,
      makeupRooms: true,
      parkingAvailable: true,
      washrooms: true,
      propsKitAvailable: true,
      airConditionedRooms: true,
      powerBackup: true
    },
    maxCrewCapacity: 15,
    weatherRestrictions: 'All-weather fully covered studios with studio strobe lighting grids.',
    safetyRequirements: 'Fire retardant sets, emergency exits marked and first-aid kits on site.',
    cancellationPolicy: 'Reschedule anytime with 24h notice; 80% refund up to 48 hours.'
  },
  {
    id: 'loc-4',
    name: 'Polo Forest Riverbed & Ancient Temple Ruins',
    category: 'Gardens & Groves',
    city: 'Ahmedabad',
    state: 'Gujarat',
    address: 'Polo Forest Reserve, Vijayanagar, Sabarkantha District 383280',
    mapCoordinates: '23.9575° N, 73.2356° E',
    hourlyPrice: 1800,
    fullDayPrice: 12000,
    rating: 4.93,
    reviewCount: 72,
    coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80'
    ],
    availableSlots: ['Sunrise to Midday (06:00 AM - 12:00 PM)', 'Full Day Nature Session (06:00 AM - 06:00 PM)'],
    photographyPermissions: 'Forest Department eco-tourism photography transit clearance included.',
    droneRestrictions: 'Forest department approved drone zones only; forbidden near wild bird nesting groves.',
    facilities: {
      changingRooms: true,
      makeupRooms: false,
      parkingAvailable: true,
      washrooms: true,
      propsKitAvailable: false,
      airConditionedRooms: false,
      powerBackup: false
    },
    maxCrewCapacity: 10,
    weatherRestrictions: 'Lush greenery post-monsoon; riverbed accessible October through March.',
    safetyRequirements: 'Certified local forest guide accompanies crew; snake-bite medical standby kit carried.',
    cancellationPolicy: '100% refund in case of heavy unseasonal rain alerts.'
  },
  {
    id: 'loc-5',
    name: 'Vagator Cliff & Private Beach Cove',
    category: 'Beaches & Coastal',
    city: 'Goa',
    state: 'Goa',
    address: 'Vagator Beach Road, Bardez, North Goa 403509',
    mapCoordinates: '15.5975° N, 73.7439° E',
    hourlyPrice: 3500,
    fullDayPrice: 24000,
    rating: 4.94,
    reviewCount: 65,
    coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80'
    ],
    availableSlots: ['Dawn Tide (06:00 AM - 09:30 AM)', 'Golden Hour & Twilight (04:00 PM - 07:00 PM)'],
    photographyPermissions: 'Goa Tourism Development Corporation (GTDC) beach commercial shoot clearance.',
    droneRestrictions: 'Open coastal drone clearance active; maintain 50m distance from swimming tourists.',
    facilities: {
      changingRooms: true,
      makeupRooms: true,
      parkingAvailable: true,
      washrooms: true,
      propsKitAvailable: true,
      airConditionedRooms: true,
      powerBackup: true
    },
    maxCrewCapacity: 12,
    weatherRestrictions: 'High tide alert times strictly avoided for water portraits.',
    safetyRequirements: 'Professional lifeguard stationed during coastal water portrait sequences.',
    cancellationPolicy: 'Full refund if marine weather advisory is issued.'
  }
];

export const VENDORS: Vendor[] = [
  {
    id: 'v-1',
    name: 'Karan & Shruti',
    businessName: 'Lumière Stories Ahmedabad',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    rating: 4.96,
    reviewCount: 84,
    experienceYears: 8,
    city: 'Ahmedabad',
    verified: true,
    tagline: 'Award-winning cinematic pre-wedding storytellers across Gujarat & Rajasthan',
    bio: 'We believe your pre-wedding story should feel like a timeless film. Over 350+ couple shoots captured across stepwells, heritage forts, and luxury farmhouses.',
    servicesOffered: ['Cinematography', 'Drone Photography', 'Editorial Photography', 'Album Design'],
    startingPrice: 15000,
    portfolioImages: [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80'
    ],
    phone: '+91 98250 12345',
    email: 'karan@lumiereahmedabad.com',
    status: 'active',
    completedBookingsCount: 142,
    responseTime: '< 15 mins',
    cancellationRate: '0.4%',
    isSponsored: true,
    categoryRatings: {
      serviceQuality: 5.0,
      professionalism: 4.9,
      punctuality: 5.0,
      valueForMoney: 4.8,
      communication: 5.0,
      safety: 5.0,
      deliveryExperience: 4.9
    },
    kycDocuments: {
      gstNumber: '24AAACL8912P1ZM',
      tradeLicense: 'TRD-GUJ-AHM-99120',
      insurancePolicy: 'ICICI-LOMB-EVENT-4421',
      policeClearance: 'PCC-AHM-CITY-2026',
      dronePilotLicense: 'DGCA-UIN-7781-IND'
    },
    licenceExpiryDate: '2027-10-31'
  },
  {
    id: 'v-2',
    name: 'Vikramaditya Rathore',
    businessName: 'Royal Mewar Visuals',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    rating: 4.98,
    reviewCount: 112,
    experienceYears: 12,
    city: 'Udaipur',
    verified: true,
    tagline: 'Royal lakefront & heritage palace pre-wedding photography specialist',
    bio: 'Exclusive permissions in heritage properties and private boat shoots on Lake Pichola. Featured in Vogue Weddings & WedMeGood.',
    servicesOffered: ['Royal Palace Photoshoot', 'Vintage Car Shoots', 'Underwater & Yacht Stills', 'Cinematic Teasers'],
    startingPrice: 40000,
    portfolioImages: [
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80'
    ],
    phone: '+91 98290 88776',
    email: 'vikram@royalmewar.com',
    status: 'active',
    completedBookingsCount: 188,
    responseTime: '< 30 mins',
    cancellationRate: '0.0%',
    isSponsored: false,
    categoryRatings: {
      serviceQuality: 5.0,
      professionalism: 5.0,
      punctuality: 4.9,
      valueForMoney: 4.9,
      communication: 4.9,
      safety: 5.0,
      deliveryExperience: 5.0
    },
    kycDocuments: {
      gstNumber: '08AABCR4412Q1ZX',
      tradeLicense: 'TRD-RAJ-UD-55210',
      insurancePolicy: 'TATA-AIG-EVENT-8812',
      policeClearance: 'PCC-UD-POLICE-2026',
      dronePilotLicense: 'DGCA-UIN-9912-IND'
    },
    licenceExpiryDate: '2027-12-15'
  },
  {
    id: 'v-3',
    name: 'Ananya Sharma',
    businessName: 'The Bride Squad & Co.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=80',
    rating: 4.92,
    reviewCount: 68,
    experienceYears: 6,
    city: 'Ahmedabad',
    verified: true,
    tagline: 'Curating luxury bachelorette getaways, bohemian picnics & spa days',
    bio: 'Crafting non-stop laughter and aesthetic bachelorette celebrations with customized decor, mocktail bars, personalized robes and professional photography.',
    servicesOffered: ['Bachelorette Party Decor', 'Boho Picnics', 'Spa & Glamour Stations', 'Celebration Coordination'],
    startingPrice: 20000,
    portfolioImages: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80'
    ],
    phone: '+91 98791 44332',
    email: 'ananya@bridesquad.in',
    status: 'active',
    completedBookingsCount: 94,
    responseTime: '< 10 mins',
    cancellationRate: '0.8%',
    isSponsored: false,
    categoryRatings: {
      serviceQuality: 4.9,
      professionalism: 4.9,
      punctuality: 4.9,
      valueForMoney: 4.9,
      communication: 5.0,
      safety: 4.8,
      deliveryExperience: 4.9
    },
    kycDocuments: {
      gstNumber: '24AAACB9912M1Z8',
      tradeLicense: 'TRD-GUJ-AHM-77112',
      insurancePolicy: 'HDFC-ERGO-LIAB-3310',
      policeClearance: 'PCC-AHM-CITY-2026'
    },
    licenceExpiryDate: '2028-03-31'
  },
  {
    id: 'v-4',
    name: 'Kabir Patel',
    businessName: 'Serene Oasis Luxury Estates & Stays',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    rating: 4.88,
    reviewCount: 53,
    experienceYears: 7,
    city: 'Ahmedabad',
    verified: true,
    tagline: 'Gated luxury villas and pool farmhouses along SG Highway & Sanand',
    bio: 'Sprawling green lawns, Olympic-size private swimming pools, high-end acoustic systems, BBQ setups, and strict family & bachelor party privacy.',
    servicesOffered: ['Private Pool Villas', 'Farmhouse Rentals', 'Sound & Light Equipment', 'Gourmet Catering'],
    startingPrice: 25000,
    portfolioImages: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80'
    ],
    phone: '+91 97277 55660',
    email: 'kabir@sereneoasis.com',
    status: 'active',
    completedBookingsCount: 116,
    responseTime: '< 20 mins',
    cancellationRate: '1.2%',
    isSponsored: false,
    categoryRatings: {
      serviceQuality: 4.8,
      professionalism: 4.8,
      punctuality: 4.9,
      valueForMoney: 4.9,
      communication: 4.8,
      safety: 5.0,
      deliveryExperience: 4.8
    },
    kycDocuments: {
      gstNumber: '24AAACS7712L1ZX',
      tradeLicense: 'TRD-GUJ-SAN-88120',
      insurancePolicy: 'BAJAJ-ALLIANZ-PROP-9912',
      policeClearance: 'PCC-SANAND-2026'
    },
    licenceExpiryDate: '2027-08-30'
  }
];

export const PACKAGES: ExperiencePackage[] = [
  // Phase 3 Extended Packages covering Essential to Ultra-Luxury
  {
    id: 'pkg-pre-mini-2999',
    title: 'Essential Mini Studio Portrait',
    category: 'pre-wedding',
    subTier: 'Essential Studio',
    tagline: 'Affordable, clean, minimalist 90-minute studio portrait session with professional lighting',
    location: 'Ahmedabad',
    specificLocation: 'Bodakdev Professional Studio',
    price: 2999,
    originalPrice: 4500,
    rating: 4.88,
    reviewCount: 42,
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-1',
    vendorName: 'Lumière Stories Ahmedabad',
    vendorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationHours: 2,
    groupSize: '2 (Couple)',
    crewSize: 1,
    inclusions: [
      '1 Professional Portrait Photographer',
      'Studio space & neutral backdrop lighting',
      '10 Retouched High-Resolution Photographs',
      'Online digital gallery delivered in 48 hours'
    ],
    deliverables: {
      editedPhotos: 10,
      cinematicFilms: 'Not included (Photo only)',
      instagramReels: 0,
      rawFootageProvided: false,
      deliveryTimelineDays: 2
    },
    exclusions: ['Makeup artist', 'Drone aerials', 'Costume rental', 'Outdoor transit'],
    isPopular: false,
    featured: false,
    alcoholAllowed: false,
    securityDeposit: 0,
    governmentPermitIncluded: true,
    riskLevel: 'low',
    destinationStatus: 'active'
  },
  {
    id: 'pkg-pre-ultra-999999',
    title: 'Crown Jewel: Royal Palace & Superyacht Sovereign Shoot',
    category: 'pre-wedding',
    subTier: 'Ultra Luxury Sovereign',
    tagline: 'Unmatched 4-day private royal charter with cinematic 4K crew, helicopter transfers & celebrity styling',
    location: 'Udaipur',
    specificLocation: 'Private City Palace Wing & Taj Lake Palace Waterways',
    price: 999999,
    originalPrice: 1250000,
    rating: 5.0,
    reviewCount: 16,
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-2',
    vendorName: 'Royal Mewar Cinematic Studio',
    vendorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 4,
    durationHours: 32,
    groupSize: 'Couple + Personal Entourage',
    crewSize: 8,
    inclusions: [
      'Master Director of Photography + 2 Senior Cinematographers',
      'Dual Licensed DGCA Master Drone Pilots',
      'Celebrity Bollywood Makeup Artist & Hairstylist on set full-time',
      'Exclusive Wardrobe Trunk (3 Couturier Outfits included)',
      '1946 Vintage Rolls Royce & Private Solar Yacht Charter',
      '4K 60fps Documentary Film (15-20 min) + 10 Signature Reels',
      '250 Master Retouched Art Prints + Handcrafted Italian Leather Album',
      '24/7 Dedicated Concierge & Private Security Detail'
    ],
    deliverables: {
      editedPhotos: 250,
      cinematicFilms: '1 Full 20-min 4K Cinema Film + 3 Teaser Cuts',
      instagramReels: 10,
      rawFootageProvided: true,
      deliveryTimelineDays: 14
    },
    exclusions: ['Personal international flights'],
    isPopular: true,
    featured: true,
    alcoholAllowed: false,
    securityDeposit: 100000,
    governmentPermitIncluded: true,
    riskLevel: 'medium',
    destinationStatus: 'active'
  },
  {
    id: 'pkg-bach-mini-5999',
    title: 'Acoustic Sunset BYO-Mocktail Jam',
    category: 'bachelor',
    subTier: 'Budget Squad',
    tagline: 'Casual 3-hour rooftop chill with live indie guitarist and vertical reel creator',
    location: 'Ahmedabad',
    specificLocation: 'Bodakdev Rooftop Terrace',
    price: 5999,
    originalPrice: 8500,
    rating: 4.85,
    reviewCount: 31,
    coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-4',
    vendorName: 'Serene Oasis Luxury Estates',
    vendorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationHours: 3,
    groupSize: '4 - 8 Guests',
    crewSize: 2,
    inclusions: [
      'Private decorated rooftop terrace seating & fairy lights',
      '1 Acoustic indie live guitarist (90 min session)',
      '1 Content creator for viral vertical reels',
      'Gourmet snack platters & craft non-alcoholic mocktail cooler'
    ],
    deliverables: {
      editedPhotos: 25,
      cinematicFilms: 'Not included',
      instagramReels: 3,
      rawFootageProvided: true,
      deliveryTimelineDays: 1
    },
    exclusions: ['Alcohol (Gujarat legal mandate)', 'Overnight stay'],
    isPopular: false,
    featured: false,
    alcoholAllowed: false,
    securityDeposit: 2000,
    governmentPermitIncluded: true,
    riskLevel: 'low',
    destinationStatus: 'active'
  },
  // Pre-Wedding Package in Udaipur across budget & mid-tier
  {
    id: 'pkg-pre-udr-classic-34999',
    title: 'Lake Pichola Sunset Romance',
    category: 'pre-wedding',
    subTier: 'Classic Love Story',
    tagline: 'Timeless 5-hour sunset haveli & boat portrait session with City Palace backdrop',
    location: 'Udaipur',
    specificLocation: 'Ambrai Ghat, Gangaur Ghat & Private Sunset Boat',
    price: 34999,
    originalPrice: 45000,
    rating: 4.95,
    reviewCount: 68,
    coverImage: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-2',
    vendorName: 'Royal Mewar Cinematic Studio',
    vendorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationHours: 5,
    groupSize: '2 (Couple)',
    crewSize: 2,
    inclusions: [
      '1 Senior Candid Photographer + 1 Cinematographer',
      'Private 90-minute sunset boat cruise on Lake Pichola with clearances',
      '35 Color-graded high-resolution portraits',
      '2 Aesthetic vertical Instagram teaser reels',
      'Portable changing tent and styling assistant'
    ],
    deliverables: {
      editedPhotos: 35,
      cinematicFilms: '1-min Teaser',
      instagramReels: 2,
      rawFootageProvided: false,
      deliveryTimelineDays: 5
    },
    exclusions: ['Accommodation', 'Designer wardrobe'],
    isPopular: true,
    featured: true,
    alcoholAllowed: false,
    securityDeposit: 5000,
    governmentPermitIncluded: true,
    riskLevel: 'low',
    destinationStatus: 'active'
  },
  {
    id: 'pkg-pre-udr-heritage-59999',
    title: 'Mewar Royalty Heritage Palace Shoot',
    category: 'pre-wedding',
    subTier: 'Cinematic Love Story',
    tagline: 'Full-day regal palace production with 4K drone cinematography & vintage royal auto',
    location: 'Udaipur',
    specificLocation: 'Chunda Palace & Sajjangarh Monsoon Palace Environs',
    price: 59999,
    originalPrice: 75000,
    rating: 4.98,
    reviewCount: 47,
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-2',
    vendorName: 'Royal Mewar Cinematic Studio',
    vendorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationHours: 10,
    groupSize: '2 (Couple)',
    crewSize: 4,
    inclusions: [
      '2 Senior Cinematographers + 1 Candid Stills Lead + 1 DGCA Drone Pilot',
      'Heritage Palace shoot permissions and marble courtyard access',
      '3-4 minute 4K cinematic film synced to original score',
      '60 Master Retouched Photographs',
      '3 Instagram reels delivered within 72 hours'
    ],
    deliverables: {
      editedPhotos: 60,
      cinematicFilms: '4-min 4K Cinema Cut',
      instagramReels: 3,
      rawFootageProvided: true,
      deliveryTimelineDays: 10
    },
    exclusions: ['Hotel stay'],
    isPopular: true,
    featured: true,
    alcoholAllowed: false,
    securityDeposit: 10000,
    governmentPermitIncluded: true,
    riskLevel: 'low',
    destinationStatus: 'active'
  },
  // Pre-Wedding Package in Jaipur
  {
    id: 'pkg-pre-jpr-royal-45000',
    title: 'Pink City Royal Fortress & Stepwell Expedition',
    category: 'pre-wedding',
    subTier: 'Cinematic Love Story',
    tagline: '1-Day grand architectural shoot across Patrika Gate, Amer foothills and Panna Meena Kund',
    location: 'Jaipur',
    specificLocation: 'Patrika Gate, Nahargarh Ridge & Panna Meena Stepwell',
    price: 45000,
    originalPrice: 55000,
    rating: 4.93,
    reviewCount: 56,
    coverImage: 'https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-2',
    vendorName: 'Royal Mewar Cinematic Studio',
    vendorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationHours: 8,
    groupSize: '2 (Couple)',
    crewSize: 3,
    inclusions: [
      '1 Lead Photographer + 1 Cinematographer + 1 Drone Operator',
      'ASI monument access and morning sunrise slot coordination',
      '50 Retouched Art Portraits + 2-3 minute 4K cinematic teaser',
      '3 Viral vertical reels formatted for Instagram'
    ],
    deliverables: {
      editedPhotos: 50,
      cinematicFilms: '3-min 4K film',
      instagramReels: 3,
      rawFootageProvided: true,
      deliveryTimelineDays: 7
    },
    exclusions: ['Travel to Jaipur'],
    isPopular: true,
    featured: false,
    alcoholAllowed: false,
    securityDeposit: 5000,
    governmentPermitIncluded: true,
    riskLevel: 'low',
    destinationStatus: 'active'
  },
  // Pre-Wedding Package in Goa
  {
    id: 'pkg-pre-goa-sunset-39999',
    title: 'Goa Coastal Cliff & Sunset Yacht Romance',
    category: 'pre-wedding',
    subTier: 'Classic Love Story',
    tagline: 'Sun-kissed private catamaran shoot, Vagator cliffs, and Portuguese colonial villas',
    location: 'Goa',
    specificLocation: 'Fontainhas Latin Quarter & Morjim Beach Catamaran',
    price: 39999,
    originalPrice: 52000,
    rating: 4.97,
    reviewCount: 81,
    coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-1',
    vendorName: 'Lumière Stories',
    vendorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationHours: 6,
    groupSize: '2 (Couple)',
    crewSize: 3,
    inclusions: [
      '1 Lead Candid Photographer + 1 4K Drone Pilot',
      'Private 2-hour sunset catamaran charter included',
      '40 Retouched High-Definition Photographs',
      '3 Dynamic beach & boat Instagram reels'
    ],
    deliverables: {
      editedPhotos: 40,
      cinematicFilms: '2-min Highlight Film',
      instagramReels: 3,
      rawFootageProvided: true,
      deliveryTimelineDays: 5
    },
    exclusions: ['Flight tickets'],
    isPopular: true,
    featured: true,
    alcoholAllowed: true,
    securityDeposit: 5000,
    governmentPermitIncluded: true,
    riskLevel: 'low',
    destinationStatus: 'active'
  },
  // 1. PRE-WEDDING STANDARD TIER 1: Classic Love Story
  {
    id: 'pkg-pre-1',
    title: 'Classic Love Story',
    category: 'pre-wedding',
    subTier: 'Classic Love Story',
    tagline: 'Timeless 4 to 6 hour editorial couple shoot with 2 curated heritage & nature locations',
    location: 'Ahmedabad',
    specificLocation: 'Adalaj Stepwell & Sarkhej Roza Grounds',
    price: 19999,
    originalPrice: 25000,
    rating: 4.91,
    reviewCount: 78,
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-1',
    vendorName: 'Lumière Stories Ahmedabad',
    vendorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationHours: 6,
    crewSize: '1 Lead Photographer + 1 Assistant + 1 Stylist',
    deliveryTimeline: '10 Business Days (Sneak peeks in 48h)',
    deliverableQuantities: {
      retouchedPhotos: 45,
      cinematicFilmMinutes: 1,
      instagramReelsCount: 2,
      fullResProofsCount: 300,
      printedAlbumPages: 0
    },
    guestCapacityMin: 2,
    guestCapacityMax: 4,
    inclusions: [
      '1 Senior Lead Candid Photographer + 1 Assistant',
      'Up to 6 hours continuous shoot across 2 Ahmedabad locations',
      '45 meticulously retouched magazine-grade portraits',
      '2 Custom-curated vertical Instagram reels (60s with licensed audio)',
      'Digital cloud vault with lifetime access & instant guest download',
      'Bridal hair & makeup styling artist with on-location touch-ups',
      'Classic props kit (fairy lights, smoke bombs, vintage parasols)'
    ],
    exclusions: [
      'Designer wardrobe rentals (available as add-on)',
      'Inter-city fuel surcharge outside 35km radius'
    ],
    addons: [
      { id: 'add-101', name: '4K Aerial Drone Coverage & Pilot', description: 'FAA/DGCA pilot with 4K drone cinematography', price: 5999 },
      { id: 'add-102', name: 'Panoramic Flushmount 30-Page Album', description: 'Italian leather hardcover album in handcrafted velvet box', price: 6499 },
      { id: 'add-103', name: 'Vintage Open Willys Jeep Prop', description: 'Restored 1960s classic jeep delivered to location', price: 3999 }
    ],
    itinerary: [
      { time: '06:00 AM - 07:30 AM', title: 'Hair & Makeup Styling', description: 'Professional stylist prepares bride & groom at partner studio' },
      { time: '07:30 AM - 10:30 AM', title: 'Architectural Stepwell Session', description: 'Intricate sandstone carvings, soft morning shadows and wide royal portraits' },
      { time: '10:30 AM - 12:30 PM', title: 'Lakefront Grove & Casual Silhouettes', description: 'Natural unposed laughter, outfit change and couple candid sequence' }
    ],
    cancellationPolicy: 'Free cancellation up to 7 days before event. 50% refund up to 48 hours. Flexible rain rescheduling.',
    faqs: [
      { question: 'Who handles monument entry permits?', answer: 'All standard tourist entry and still photography permits for listed heritage spots are handled by our concierge.' },
      { question: 'Can we control portfolio display permissions?', answer: 'Yes, Mehfil allows you to strictly toggle whether your photos can be displayed on vendor social media.' }
    ],
    tags: ['Standard Tier 1', 'Best Seller', 'Candid Romance', 'Reels Included'],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Gujarat', city: 'Ahmedabad' },
      policy: 'Prohibited',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'Daytime Shoot Only (No liquor)',
      barPermitStatus: 'Not Applicable',
      complianceNotes: 'Daytime couple photoshoot in Ahmedabad public/heritage spaces. Strictly alcohol-free.'
    },
    safetyRiskAssessment: {
      riskScore: 'Low',
      guestCount: 2,
      venueCapacity: 10,
      mandatoryArrangements: [
        'Certified First-Aid responder on crew',
        'Private sanitized changing tent / vanity access',
        'Non-slip heritage step safety protocol',
        'Commercial public liability event insurance'
      ],
      assignedSecurity: {
        agencyName: 'SafeGuard Pro Gujarat',
        bouncersCount: 0,
        femaleGuardsCount: 1,
        supervisorsCount: 1,
        lifeguardAssigned: false,
        medicalStandby: 'First-Aid Kit & Certified Responder'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Rohan Trivedi',
        coordinatorPhone: '+91 98250 88771',
        venueSecurityHead: 'Adalaj Monument Security Unit',
        securityPhone: '+91 79 2322 0012',
        localPoliceJurisdiction: 'Adalaj Police Station',
        localEmergencyNumber: '112',
        nearestHospital: 'Apollo Hospitals, Gandhinagar'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-SAFE-POL-2026-9912'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-101',
        permissionType: 'Heritage Still Photography Clearance',
        issuingAuthority: 'Archaeological Survey & Gujarat Tourism',
        applicableJurisdiction: 'Gandhinagar / Ahmedabad',
        officialRegulatorySource: 'Monuments Act Rule 14-B',
        documentNumber: 'ASI/GUJ/PERM/2026-8812',
        issueDate: '2026-01-10',
        expiryDate: '2027-01-10',
        eventDate: 'Flexible',
        authorizedVenue: 'Adalaj Stepwell & Heritage Precincts',
        verificationStatus: 'Verified',
        responsiblePerson: 'Karan Dave (Lumiere Stories)',
        auditHistory: [
          { timestamp: '2026-01-10 11:00 AM', action: 'Annual Permission Renewal', updatedBy: 'Superadmin', note: 'Clearance verified on DigiLocker' }
        ]
      }
    ],
    customerConsentPortfolio: true
  },

  // 2. PRE-WEDDING STANDARD TIER 2: Cinematic Love Story
  {
    id: 'pkg-pre-2',
    title: 'Cinematic Love Story',
    category: 'pre-wedding',
    subTier: 'Cinematic Love Story',
    tagline: '1 Full-day high-end cinematic movie production with 4K drone cinematography & audio vows',
    location: 'Ahmedabad',
    specificLocation: 'Sabarmati Riverfront, Golf Resort & Private Heritage Studio Sets',
    price: 49999,
    originalPrice: 60000,
    rating: 4.96,
    reviewCount: 94,
    coverImage: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-1',
    vendorName: 'Lumière Stories Ahmedabad',
    vendorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationHours: 12,
    crewSize: '2 Cinematographers + 1 Candid Photographer + 1 Drone Pilot + 2 Stylists',
    deliveryTimeline: '14 Business Days (Full 4K Film + Reels)',
    deliverableQuantities: {
      retouchedPhotos: 80,
      cinematicFilmMinutes: 4,
      instagramReelsCount: 4,
      fullResProofsCount: 600,
      printedAlbumPages: 30
    },
    guestCapacityMin: 2,
    guestCapacityMax: 5,
    inclusions: [
      '2 Director-level Cinematographers + 1 Candid Still Photographer',
      'Full 12 hours continuous production across 3 luxury Ahmedabad sets',
      '3 to 4 minute 4K cinematic film synced to custom soundtrack',
      'DGCA Licensed 4K Aerial Drone Coverage with cinematic transitions',
      '80 signature color-graded master art portraits',
      '4 Vertical Instagram teaser reels with licensed typography',
      'Dedicated AC vanity van with full wardrobe change amenities',
      'Microphone audio recording capturing couple love story interview',
      'Italian flushmount hardcover album (30 archival pages) included'
    ],
    exclusions: [
      'Personal designer clothes (rental options available)',
      'Entry tickets to private golf club greens (arranged at cost)'
    ],
    addons: [
      { id: 'add-201', name: 'Celebrity Makeup & Hair Transformation (3 Looks)', description: 'Bridal stylist with high-end luxury cosmetics and look changes', price: 7999 },
      { id: 'add-202', name: 'Underwater Pool Sequence Session', description: 'Waterproof cinema rig for aesthetic poolside floating portraits', price: 8999 }
    ],
    itinerary: [
      { time: '06:00 AM - 09:30 AM', title: 'Riverfront Sunrise Aeriels', description: 'Serene reflections, mist and opening drone reveal sweeps' },
      { time: '11:00 AM - 03:00 PM', title: 'Heritage Haveli Royalty & Vows Interview', description: 'Intricate wooden courtyards, traditional royal attire and vows recording' },
      { time: '04:30 PM - 07:30 PM', title: 'Golf Club Sunset & Night Sparkler Silhouette', description: 'Lush fairways, golden hour waltz and night cold-fire sparklers' }
    ],
    cancellationPolicy: 'Full refund up to 10 days before shoot. 100% free date rescheduling for medical or weather exigencies.',
    faqs: [
      { question: 'Is the drone operator certified?', answer: 'Yes, our drone pilot holds DGCA pilot certification with geo-fenced flight clearance.' }
    ],
    tags: ['Standard Tier 2', 'Full Day Cinema', '4K Drone Included', 'Vanity Van'],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Gujarat', city: 'Ahmedabad' },
      policy: 'Prohibited',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'Full Day Shoot',
      barPermitStatus: 'Not Applicable',
      complianceNotes: 'Zero alcohol policy observed across all outdoor & resort sets.'
    },
    safetyRiskAssessment: {
      riskScore: 'Moderate',
      guestCount: 2,
      venueCapacity: 15,
      mandatoryArrangements: [
        'Dedicated AC vanity van with secure private changing partitions',
        'Certified DGCA Drone safety tether & perimeter buffer',
        'Cold-fire sparkler safety clearance (non-pyro)',
        'Paramedic standby kit on location'
      ],
      assignedSecurity: {
        agencyName: 'SafeGuard Pro Gujarat',
        bouncersCount: 1,
        femaleGuardsCount: 1,
        supervisorsCount: 1,
        lifeguardAssigned: false,
        medicalStandby: 'Dedicated On-Site Paramedic'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Priya Joshi',
        coordinatorPhone: '+91 98251 11223',
        venueSecurityHead: 'Golf Club Security Officer',
        securityPhone: '+91 79 4001 8899',
        localPoliceJurisdiction: 'Bodakdev Police Station',
        localEmergencyNumber: '112',
        nearestHospital: 'Sterling Hospital, Gurukul'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-SAFE-POL-2026-9924'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-102',
        permissionType: 'DGCA Aerial Drone Filming Permit',
        issuingAuthority: 'Directorate General of Civil Aviation / AAI',
        applicableJurisdiction: 'Ahmedabad Airspace (Green Zone)',
        officialRegulatorySource: 'Drone Rules 2021 Notification G.S.R. 589(E)',
        documentNumber: 'DGCA/DRONE/AHM/2026-4412',
        issueDate: '2026-02-15',
        expiryDate: '2027-02-15',
        eventDate: 'Event Day',
        authorizedVenue: 'Approved Greenfield & Golf Corridor',
        verificationStatus: 'Verified',
        responsiblePerson: 'Manish Rawat (Drone Pilot)',
        auditHistory: [
          { timestamp: '2026-02-15', action: 'Flight Plan Uploaded', updatedBy: 'DGCA Portal', note: 'Green zone clearance automated' }
        ]
      }
    ],
    customerConsentPortfolio: true
  },

  // 3. PRE-WEDDING STANDARD TIER 3: Royal Romance
  {
    id: 'pkg-pre-3',
    title: 'Royal Romance',
    category: 'pre-wedding',
    subTier: 'Royal Romance',
    tagline: 'Multi-day destination royal extravaganza across Udaipur palaces, private lake boats & desert forts',
    location: 'Udaipur',
    specificLocation: 'City Palace Grounds, Lake Pichola & Private Heritage Jagmandir Environs',
    price: 125000,
    originalPrice: 160000,
    rating: 4.99,
    reviewCount: 52,
    coverImage: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1603288940300-33ac0597dcbb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-2',
    vendorName: 'Royal Mewar Visuals',
    vendorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 3,
    durationNights: 2,
    crewSize: '6-Person Royal Cinema Crew (Director, 2 Cinematographers, 1 Master Stills, 1 Drone, 1 Stylist)',
    deliveryTimeline: '18 Business Days (Cinema Teaser in 5 Days)',
    deliverableQuantities: {
      retouchedPhotos: 150,
      cinematicFilmMinutes: 7,
      instagramReelsCount: 6,
      fullResProofsCount: 1200,
      printedAlbumPages: 50
    },
    guestCapacityMin: 2,
    guestCapacityMax: 6,
    inclusions: [
      '3-Day royal destination production with 6-person celebrity crew',
      'Private sunset boat chartered session on Lake Pichola',
      '1940s Vintage British Roadster / Austin on-set for 3 hours',
      'Exclusive palace courtyard & rampart permits pre-cleared',
      '7-Minute 4K wedding teaser film + 6 Instagram reels',
      '150 signature heirloom retouched museum prints',
      'Deluxe 50-page panoramic brass-embossed royal album',
      'Inter-location luxury chauffeured SUV transit included',
      '2 Nights luxury heritage haveli suite accommodation for couple'
    ],
    exclusions: ['Commercial airline flights to Udaipur', 'Couple personal bridal royal jewellery'],
    addons: [
      { id: 'add-301', name: 'Desert Dune Sunset Extension (Pushkar)', description: 'Third-day desert dune camel caravan sunset session', price: 24999 }
    ],
    itinerary: [
      { day: 1, time: '04:00 PM - 07:30 PM', title: 'Lake Pichola Royal Boat & Sunset Jagmandir', description: 'Private boat crossing, water palace reflections, and evening lamp silhouettes' },
      { day: 2, time: '07:00 AM - 01:00 PM', title: 'City Palace Grand Courtyard & Vintage Roadster', description: 'Marble archways, peacock mosaics, classic car portraits' },
      { day: 3, time: '04:00 PM - 08:00 PM', title: 'Nahargarh Fort Sunset & Lantern Gala', description: 'Hilltop ramparts, panoramic lake views and royal audio vows' }
    ],
    cancellationPolicy: 'Refundable minus palace permit reservation fee up to 14 days before schedule.',
    faqs: [
      { question: 'Do you arrange royal lehengas and sherwanis?', answer: 'Yes, our concierge connects you with premium royal wardrobe ateliers in Udaipur with Sabyasachi & Manish Malhotra aesthetics.' }
    ],
    tags: ['Standard Tier 3', 'Ultra Luxury', 'Lake Pichola', '3 Days', 'Vintage Cars'],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Rajasthan', city: 'Udaipur' },
      policy: 'Permitted with Licensed Commercial Vendor',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'Subject to Rajasthan Excise Rules',
      barPermitStatus: 'Not Applicable',
      complianceNotes: 'Shoot package is 100% alcohol-free. Any hotel banquet dining beverages billed directly by heritage property.'
    },
    safetyRiskAssessment: {
      riskScore: 'Moderate',
      guestCount: 2,
      venueCapacity: 20,
      mandatoryArrangements: [
        'Certified boat safety escort with twin maritime life rings on Lake Pichola',
        'Dedicated security supervisor accompanying vintage roadster session',
        'Medical standby kit and emergency road vehicle on standby'
      ],
      assignedSecurity: {
        agencyName: 'Rajputana Royal Protection',
        bouncersCount: 2,
        femaleGuardsCount: 1,
        supervisorsCount: 1,
        lifeguardAssigned: true,
        medicalStandby: 'Dedicated On-Site Paramedic'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Vikramaditya Rathore',
        coordinatorPhone: '+91 98290 88776',
        venueSecurityHead: 'City Palace Security Control',
        securityPhone: '+91 294 2419021',
        localPoliceJurisdiction: 'Kotwali Police Station Udaipur',
        localEmergencyNumber: '112',
        nearestHospital: 'Geetanjali Medical College & Hospital'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-SAFE-POL-2026-9938'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-103',
        permissionType: 'Palace Heritage Trust Filming Sanction',
        issuingAuthority: 'Maharana of Mewar Charitable Foundation',
        applicableJurisdiction: 'Udaipur City Palace & Lake Basin',
        officialRegulatorySource: 'MMCF Heritage Access Regulations',
        documentNumber: 'MMCF/FILM/UD/2026-1189',
        issueDate: '2026-03-01',
        expiryDate: '2027-03-01',
        eventDate: 'Scheduled Dates',
        authorizedVenue: 'City Palace & Jagmandir Island Basin',
        verificationStatus: 'Verified',
        responsiblePerson: 'Vikramaditya Rathore',
        auditHistory: [
          { timestamp: '2026-03-01', action: 'Annual Trust Clearance', updatedBy: 'Superadmin', note: 'Heritage boat clearance confirmed' }
        ]
      }
    ],
    customerConsentPortfolio: true
  },

  // 4. BACHELOR STANDARD TIER 1: One Night Escape
  {
    id: 'pkg-bach-1',
    title: 'One Night Escape',
    category: 'bachelor',
    subTier: 'One Night Escape',
    tagline: '1 Day & overnight private pool villa or farmhouse stay with live BBQ grill, sound system & group games',
    location: 'Ahmedabad',
    specificLocation: 'Sanand - SG Highway Luxury Farmhouse Belt',
    price: 34999,
    originalPrice: 45000,
    rating: 4.89,
    reviewCount: 46,
    coverImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-4',
    vendorName: 'Serene Oasis Luxury Estates',
    vendorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationNights: 1,
    guestCapacityMin: 6,
    guestCapacityMax: 10,
    inclusions: [
      'Exclusive private 2-acre gated estate with 4 AC bedroom suites',
      'Pristine private swimming pool with water volleyball & loungers',
      'Lunch, high-tea snacks, live evening woodfire BBQ dinner & morning breakfast',
      'Signature artisan non-alcoholic mocktail bar with live mixologist',
      'High-power Bluetooth acoustic sound system & wireless karaoke mics',
      'Box cricket gear, foosball table, and poker setup',
      'Dedicated on-site estate manager, private chef & cleaning crew',
      'Mandatory professional security guard on premises'
    ],
    exclusions: ['Commercial DJ equipment past 10 PM outdoors (indoor sound available)'],
    addons: [
      { id: 'add-401', name: 'Live DJ Performance & Club Lighting (4 Hours)', description: 'Professional DJ with moving heads and haze machine', price: 7999 },
      { id: 'add-402', name: 'GoPro Squad Videographer (4 Hours)', description: 'Fun handheld raw video footage and edited highlight reel', price: 4999 }
    ],
    itinerary: [
      { time: '12:00 PM', title: 'Check-in & Welcome Mocktails', description: 'Chilled watermelon mint spritz & squad settling in' },
      { time: '02:00 PM - 05:30 PM', title: 'Pool Games & Box Cricket Clash', description: 'Fun lawn challenges, pool volley and acoustic playlist' },
      { time: '07:30 PM - 11:30 PM', title: 'Live Tandoor BBQ & Poker Night', description: 'Gourmet starters, campfire dinner and celebratory toasts' },
      { time: '09:00 AM Next Day', title: 'Morning Breakfast & Check-out', description: 'Fresh breakfast buffet, group photos and 11:00 AM checkout' }
    ],
    cancellationPolicy: '100% refund up to 7 days prior. 50% refund up to 72 hours prior.',
    faqs: [
      { question: 'What is the alcohol policy in Ahmedabad?', answer: 'In strict compliance with Gujarat state laws, our Ahmedabad farmhouses are certified alcohol-free. We specialize in exceptional artisan mocktail menus and luxury dining.' }
    ],
    tags: ['Standard Tier 1', 'Private Pool', 'Alcohol-Free Safe Venue', 'Cricket Turf'],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Gujarat', city: 'Ahmedabad' },
      policy: 'Prohibited',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'Strictly Non-Alcoholic Mocktails Only',
      barPermitStatus: 'Not Applicable',
      complianceNotes: 'Certified alcohol-free premises complying with Gujarat Prohibition Act.'
    },
    safetyRiskAssessment: {
      riskScore: 'Moderate',
      guestCount: 10,
      venueCapacity: 25,
      mandatoryArrangements: [
        'Dedicated on-site estate security guard 24/7',
        'Swimming pool safety equipment & non-slip deck barriers',
        'First-aid medical box & local doctor on call',
        'Zero open electrical cables near water perimeter'
      ],
      assignedSecurity: {
        agencyName: 'ShieldPro Gujarat',
        bouncersCount: 1,
        femaleGuardsCount: 0,
        supervisorsCount: 1,
        lifeguardAssigned: true,
        medicalStandby: 'First-Aid Kit & Certified Responder'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Kabir Patel',
        coordinatorPhone: '+91 97277 55660',
        venueSecurityHead: 'Estate Night Supervisor',
        securityPhone: '+91 97277 55662',
        localPoliceJurisdiction: 'Sanand Rural Police Station',
        localEmergencyNumber: '112',
        nearestHospital: 'Krishna Shalby Hospital, Ghuma'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-PROP-SAFE-2026-7782'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-104',
        permissionType: 'Municipal Farmhouse Hospitality Registration',
        issuingAuthority: 'Sanand Municipal Authority & Health Dept',
        applicableJurisdiction: 'Sanand Rural Belt',
        officialRegulatorySource: 'Gujarat Commercial Establishments Act',
        documentNumber: 'GUJ/SAN/HOSP/2026-9921',
        issueDate: '2026-01-01',
        expiryDate: '2027-01-01',
        eventDate: 'Ongoing',
        authorizedVenue: 'Serene Oasis Estate Sanand',
        verificationStatus: 'Verified',
        responsiblePerson: 'Kabir Patel',
        auditHistory: [
          { timestamp: '2026-01-01', action: 'Annual Health Clearance', updatedBy: 'Superadmin', note: 'Fire safety & water filtration verified' }
        ]
      }
    ],
    customerConsentPortfolio: true
  },

  // 5. BACHELOR STANDARD TIER 2: Weekend Madness
  {
    id: 'pkg-bach-2',
    title: 'Weekend Madness',
    category: 'bachelor',
    subTier: 'Weekend Madness',
    tagline: '3 Days & 2 Nights private resort or luxury villa party with pool bash, DJ night & adventure activities',
    location: 'Goa',
    specificLocation: 'Vagator Hills, North Goa',
    price: 99999,
    originalPrice: 125000,
    rating: 4.95,
    reviewCount: 42,
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-4',
    vendorName: 'Serene Oasis Luxury Estates',
    vendorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 3,
    durationNights: 2,
    guestCapacityMin: 8,
    guestCapacityMax: 12,
    inclusions: [
      '3 Days / 2 Nights in a 5-bedroom luxury Portuguese-modern villa',
      'Infinity pool overlooking Vagator valley with sunset deck',
      'All daily meals & refreshments prepared by private villa chef',
      'DJ Night with club sound setup & intelligent moving heads',
      'Water sports adventure session (Jet ski & Speedboat) at Anjuna/Baga',
      'Airport VIP pickup and local drop transfers in dedicated AC van',
      'Dedicated event coordinator on-site for seamless logistics',
      'Mandatory professional security guards & lifeguard provided'
    ],
    exclusions: ['Commercial flight tickets', 'Personal nightlife club cover charges'],
    addons: [
      { id: 'add-501', name: 'Private Catamaran Sunset Cruise (3 Hours)', description: 'Private yacht charter from Chapora river into Arabian Sea', price: 21999 },
      { id: 'add-502', name: 'Licensed Bartender Service & Artisan Mixology', description: 'Certified licensed mixologist crafting bespoke cocktails (Client provides liquor)', price: 7999 }
    ],
    itinerary: [
      { day: 1, time: '02:00 PM - 09:00 PM', title: 'Check-in, Pool Sundowner & Live BBQ Night', description: 'Groom squad arrival, chilled welcome mixers and poolside live grill' },
      { day: 2, time: '10:00 AM - 10:00 PM', title: 'Coastal Jet Ski Adventure & Private Villa DJ Night', description: 'Morning watersports, afternoon villa lounge and evening DJ dance party' },
      { day: 3, time: '09:00 AM - 12:00 PM', title: 'Gourmet Brunch & Farewell Airport Drop', description: 'Relaxed breakfast, final squad group photography and airport transfers' }
    ],
    cancellationPolicy: '50% deposit refundable up to 14 days before check-in. Reschedule allowed within 60 days.',
    faqs: [
      { question: 'What is the alcohol compliance for Goa?', answer: 'Goa permits licensed beverage service. If you choose our licensed mixologist add-on, all bar services are conducted strictly in compliance with Goa Excise rules with verified 21+ guest age.' }
    ],
    tags: ['Standard Tier 2', 'Infinity Pool', 'DJ Night', 'Watersports', '3 Days'],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Goa', city: 'Goa' },
      policy: 'Permitted with Licensed Commercial Vendor',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'Outdoor music till 10 PM (Goa Sound Act)',
      barPermitStatus: 'Verified',
      vendorExciseLicenseNumber: 'GOA/EXCISE/BAR/2026-881',
      complianceNotes: 'Base package is alcohol-free. Optional licensed bar service handled by authorized partner with verified excise permits.'
    },
    safetyRiskAssessment: {
      riskScore: 'High',
      guestCount: 12,
      venueCapacity: 30,
      mandatoryArrangements: [
        'Professional bouncers stationed at villa entrance gate',
        'Certified beach & pool lifeguard during water hours',
        'Pre-vetted private commercial AC transit drivers',
        '24/7 on-call doctor & medical assistance link'
      ],
      assignedSecurity: {
        agencyName: 'Goa Vanguard Security Force',
        bouncersCount: 2,
        femaleGuardsCount: 0,
        supervisorsCount: 1,
        lifeguardAssigned: true,
        medicalStandby: 'First-Aid Kit & Certified Responder'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Neil Dsouza',
        coordinatorPhone: '+91 98221 44091',
        venueSecurityHead: 'Villa Estate Security Chief',
        securityPhone: '+91 98221 44099',
        localPoliceJurisdiction: 'Anjuna Police Station',
        localEmergencyNumber: '112',
        nearestHospital: 'Manipal Hospital Goa'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-SAFE-POL-2026-9941'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-105',
        permissionType: 'Goa Sound & Acoustic Music Clearance',
        issuingAuthority: 'Sub-Divisional Magistrate / Anjuna Police',
        applicableJurisdiction: 'Bardez, North Goa',
        officialRegulatorySource: 'Noise Pollution (Regulation and Control) Rules',
        documentNumber: 'GOA/SDM/SND/2026-3312',
        issueDate: '2026-04-01',
        expiryDate: '2027-04-01',
        eventDate: 'Event Weekend',
        authorizedVenue: 'Vagator Hills Villa Estate',
        verificationStatus: 'Verified',
        responsiblePerson: 'Neil Dsouza',
        auditHistory: [
          { timestamp: '2026-04-01', action: 'Permit Issued', updatedBy: 'SDM Office', note: '10 PM outdoor limiter compliant' }
        ]
      }
    ],
    customerConsentPortfolio: true
  },

  // 6. BACHELOR STANDARD TIER 3: Ultimate Bachelor Trip
  {
    id: 'pkg-bach-3',
    title: 'Ultimate Bachelor Trip',
    category: 'bachelor',
    subTier: 'Ultimate Bachelor Trip',
    tagline: '7 Days & 6 Nights week-long celebration with private yacht charter, luxury villa, club nights & road adventures',
    location: 'Goa',
    specificLocation: 'North Goa & South Goa Private Beachfront Estates',
    price: 249999,
    originalPrice: 320000,
    rating: 4.98,
    reviewCount: 35,
    coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-4',
    vendorName: 'Serene Oasis Luxury Estates',
    vendorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 7,
    durationNights: 6,
    guestCapacityMin: 8,
    guestCapacityMax: 15,
    inclusions: [
      '7 Days / 6 Nights in 6-bedroom ultra-luxury beachfront villa estate',
      '4-Hour Private Luxury Catamaran Yacht Charter with swim stop & snorkeling',
      'Full daily gourmet meal plans prepared by 2 dedicated chefs',
      'Airport VIP arrival transfers & 24/7 dedicated fleet of chauffeured SUVs',
      'Scuba diving expedition with certified PADI instructors in Grand Island',
      '2 Dedicated event coordinators managing all reservations and surprises',
      'Professional photographer & videographer for 3 days of cinematic reels',
      'Mandatory professional security detail & paramedic emergency standby'
    ],
    exclusions: ['Commercial airline flights', 'Personal casino entrance fees'],
    addons: [
      { id: 'add-601', name: 'Helicopter Aerial Tour of Goa Coastline', description: '20-Minute private helicopter coastal scenic flight', price: 29999 }
    ],
    itinerary: [
      { day: 1, time: 'Arrival', title: 'Airport VIP Welcome & Villa Settling', description: 'Chauffeured transit, welcome sundowner and beachside dinner' },
      { day: 2, time: 'Daytime', title: 'Private Yacht Charter on the Arabian Sea', description: 'Catamaran cruise, dolphin sightings, ocean swim and sunset champagne' },
      { day: 3, time: 'Daytime', title: 'Scuba Diving & Watersports Expedition', description: 'Grand Island underwater coral exploration with PADI team' },
      { day: 4, time: 'Evening', title: 'Theme Night: Retro Casino Royale Villa Gala', description: 'Tuxedo theme, poker tables, private jazz trio and gourmet banquet' },
      { day: 5, time: 'Daytime', title: 'South Goa Heritage Portuguese Trail & Spa', description: 'Fontainhas walking tour, bespoke spice plantation lunch, luxury massage' },
      { day: 6, time: 'Night', title: 'Grand Finale Pool Bash & DJ Sparklers', description: 'Celebratory DJ night, farewell toasts and video montage screening' },
      { day: 7, time: 'Departure', title: 'Farewell Brunch & Return Transfers', description: 'Chef brunch, souvenir handover and airport drop-offs' }
    ],
    cancellationPolicy: 'Refundable minus ₹25,000 reservation deposit up to 21 days before arrival.',
    faqs: [
      { question: 'Is safety assured during ocean yacht charter?', answer: 'Yes, our yacht partner operates under Directorate General of Shipping licenses with certified skippers and life safety equipment.' }
    ],
    tags: ['Standard Tier 3', 'Week-Long Trip', 'Private Yacht', 'Scuba Diving', '7 Days'],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Goa', city: 'Goa' },
      policy: 'Permitted with Licensed Commercial Vendor',
      alcoholFreePackageDefault: true,
      dryDayCheck: true,
      minAgeRequired: 21,
      serviceHoursLimit: 'Excise licensed limits apply',
      barPermitStatus: 'Verified',
      vendorExciseLicenseNumber: 'GOA/EXC/CAT/2026-119',
      complianceNotes: 'Yacht and villa events operated strictly under licensed commercial maritime and hospitality regulations.'
    },
    safetyRiskAssessment: {
      riskScore: 'High',
      guestCount: 15,
      venueCapacity: 40,
      mandatoryArrangements: [
        'Round-the-clock licensed private security agency guards on villa duty',
        'PADI certified master divers during ocean underwater activities',
        'Dedicated emergency medical coordination and comprehensive event insurance'
      ],
      assignedSecurity: {
        agencyName: 'Goa Vanguard Security Force',
        bouncersCount: 2,
        femaleGuardsCount: 1,
        supervisorsCount: 1,
        lifeguardAssigned: true,
        medicalStandby: 'Dedicated On-Site Paramedic'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Neil Dsouza',
        coordinatorPhone: '+91 98221 44091',
        venueSecurityHead: 'Senior Security Inspector',
        securityPhone: '+91 98221 44099',
        localPoliceJurisdiction: 'Calangute Police Station',
        localEmergencyNumber: '112',
        nearestHospital: 'Manipal Hospital Goa'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-SAFE-POL-2026-9960'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-106',
        permissionType: 'Maritime Commercial Vessel Charter Clearance',
        issuingAuthority: 'Captain of Ports Goa / Mercantile Marine Dept',
        applicableJurisdiction: 'Goa Coastal Waters',
        officialRegulatorySource: 'Inland Vessels Act 2021',
        documentNumber: 'COP/GOA/VES/2026-778',
        issueDate: '2026-01-15',
        expiryDate: '2027-01-15',
        eventDate: 'Charter Day',
        authorizedVenue: 'Panaji / Chapora Coastal Basin',
        verificationStatus: 'Verified',
        responsiblePerson: 'Capt. Mario Fernandes',
        auditHistory: [
          { timestamp: '2026-01-15', action: 'Annual Marine Survey', updatedBy: 'Mercantile Dept', note: 'Life-rafts and EPIRB inspected' }
        ]
      }
    ],
    customerConsentPortfolio: true
  },

  // 7. BEFOREVOWS SIGNATURE COLLECTION: Signature Night (₹79,999)
  {
    id: 'sig-1',
    title: 'Signature Night',
    category: 'signature',
    subTier: 'Signature Night',
    tagline: 'Mehfil Signature 1-Night ultra-luxury celebration with private chef, DJ, risk-based security & luxury villa',
    location: 'Ahmedabad',
    specificLocation: 'Exclusive Sanand Hillside Estate or Alibaug Waterfront',
    price: 79999,
    originalPrice: 95000,
    rating: 4.99,
    reviewCount: 38,
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-4',
    vendorName: 'Mehfil Signature Concierge',
    vendorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 1,
    durationNights: 1,
    guestCapacityMin: 6,
    guestCapacityMax: 10,
    isFeatured: true,
    isSignature: true,
    inclusions: [
      '1 Night in a handpicked private luxury architectural villa (10 Guests)',
      'Celebrity Private Chef crafting multi-course gourmet live dinner & breakfast',
      'Signature bespoke floral & mood lighting luxury setup',
      'Professional DJ & acoustic concert sound truss system',
      'Heated private swimming pool access with floaties and loungers',
      'Dedicated fashion & party photographer capturing instant keepsakes',
      'Dedicated Senior Event Host on-site managing every second',
      'Risk-based professional licensed security team stationed on premises'
    ],
    exclusions: ['Alcohol in prohibition states; client custom imports'],
    addons: [
      { id: 'sig-add-1', name: 'Cold Sparkler Pyro Entrance & Confetti Cascade', description: 'Spectacular cinematic grand arrival sequence', price: 5999 }
    ],
    itinerary: [
      { time: '02:00 PM', title: 'Signature Red-Carpet Welcome', description: 'Artisan sparkling mocktails, personal concierge briefing' },
      { time: '04:00 PM - 07:00 PM', title: 'Pool Sundowner & Photoshoot', description: 'Chilled lounge sounds, cocktail appetizers and portrait session' },
      { time: '08:00 PM - Midnight', title: 'Private Chef Banquet & DJ Celebration', description: 'Multi-course live grill feast and dancing under the stars' }
    ],
    cancellationPolicy: 'Full refund up to 10 days before schedule. Priority date rescheduling concierge access.',
    faqs: [
      { question: 'What makes this a Signature Experience?', answer: 'Mehfil Signature experiences are personally inspected, staffed by senior vetted event leads, and backed by mandatory professional security and chef service.' }
    ],
    tags: ['Signature Collection', '₹79,999', 'Private Chef', 'Dedicated Host', 'Security'],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Gujarat', city: 'Ahmedabad' },
      policy: 'Prohibited',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'Mocktail Artisan Bar Only',
      barPermitStatus: 'Not Applicable',
      complianceNotes: 'Ahmedabad venue certified alcohol-free with luxury mocktail mixology.'
    },
    safetyRiskAssessment: {
      riskScore: 'High',
      guestCount: 10,
      venueCapacity: 25,
      mandatoryArrangements: [
        '2 Licensed private security guards on gate and pool perimeter',
        'Certified event host with emergency evacuation protocol',
        'On-site paramedic first-aid kit and direct hospital tie-up'
      ],
      assignedSecurity: {
        agencyName: 'Blackstone Elite Security Solutions',
        bouncersCount: 2,
        femaleGuardsCount: 0,
        supervisorsCount: 1,
        lifeguardAssigned: true,
        medicalStandby: 'Dedicated On-Site Paramedic'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Aarav Singhania (Signature Host)',
        coordinatorPhone: '+91 98259 00111',
        venueSecurityHead: 'Chief Security Officer',
        securityPhone: '+91 98259 00112',
        localPoliceJurisdiction: 'Sanand Police Station',
        localEmergencyNumber: '112',
        nearestHospital: 'Sterling Hospital Ahmedabad'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-SIG-INS-2026-001'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-sig-1',
        permissionType: 'Signature Hospitality & Fire Safety Certificate',
        issuingAuthority: 'State Fire Prevention & Safety Authority',
        applicableJurisdiction: 'Gujarat Urban & Rural Belt',
        officialRegulatorySource: 'Fire Safety Act 2021',
        documentNumber: 'GUJ/FIRE/SIG/2026-442',
        issueDate: '2026-01-01',
        expiryDate: '2027-01-01',
        eventDate: 'Ongoing',
        authorizedVenue: 'Mehfil Verified Signature Estates',
        verificationStatus: 'Verified',
        responsiblePerson: 'Signature Operations Head',
        auditHistory: [
          { timestamp: '2026-01-01', action: 'Fire Audit Passed', updatedBy: 'Fire Directorate', note: 'Clear exits and hydrants certified' }
        ]
      }
    ],
    customerConsentPortfolio: true
  },

  // 8. BEFOREVOWS SIGNATURE: Elite Weekend (₹1,99,999)
  {
    id: 'sig-2',
    title: 'Elite Weekend',
    category: 'signature',
    subTier: 'Elite Weekend',
    tagline: '3 Days & 2 Nights curated luxury experience with private dining, adventure, premium transit & personal concierge',
    location: 'Goa',
    specificLocation: 'Vagator / Candolim Sea-Facing Luxury Estate',
    price: 199999,
    originalPrice: 240000,
    rating: 4.99,
    reviewCount: 29,
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-4',
    vendorName: 'Mehfil Signature Concierge',
    vendorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 3,
    durationNights: 2,
    guestCapacityMin: 8,
    guestCapacityMax: 10,
    isFeatured: true,
    isSignature: true,
    inclusions: [
      '3 Days / 2 Nights in an architectural sea-view 5-star villa (10 Guests)',
      'Mercedes-Benz / Toyota Vellfire private airport transit and local fleet',
      'Dedicated Private Chef serving bespoke international tasting menus',
      'Curated private watersports & sunset catamaran cruise included',
      'Live acoustic band or DJ performance on villa terrace',
      'Personal 24/7 Lifestyle Concierge managing all bookings',
      'Enhanced risk-based licensed security team on 24-hour shift',
      'Complimentary drone & cinema memory film delivered in 48 hours'
    ],
    exclusions: ['Commercial airline flight tickets', 'Personal casino stakes'],
    addons: [],
    itinerary: [
      { day: 1, time: 'Check-in', title: 'VIP Arrival & Catamaran Sundowner', description: 'Vellfire transfers, villa champagne toast and sunset cruise' },
      { day: 2, time: 'Full Day', title: 'Adventure Ocean Morning & Terrace Gala', description: 'Jet ski excursions, afternoon poolside massage and evening live band' },
      { day: 3, time: 'Departure', title: 'Artisan Farewell Brunch & Airport Fleet', description: 'Champagne breakfast and executive drop-offs' }
    ],
    cancellationPolicy: 'Refundable minus 10% administration fee up to 14 days before arrival.',
    faqs: [
      { question: 'Is the concierge available 24/7?', answer: 'Yes, your assigned Elite Concierge stays on-call throughout your stay for any reservations, table bookings, or medical needs.' }
    ],
    tags: ['Signature Collection', '₹1,99,999', 'Personal Concierge', 'Catamaran Cruise'],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Goa', city: 'Goa' },
      policy: 'Permitted with Licensed Commercial Vendor',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'Goa sound regulations apply',
      barPermitStatus: 'Verified',
      complianceNotes: 'Licensed beverage service facilitated strictly through authorized vendor partners.'
    },
    safetyRiskAssessment: {
      riskScore: 'High',
      guestCount: 10,
      venueCapacity: 35,
      mandatoryArrangements: [
        'Enhanced private security detachment (2 bouncers + 1 supervisor)',
        'Maritime safety certified skipper & certified lifeguards on water excursions',
        'Direct ambulance standby arrangement with nearby hospital'
      ],
      assignedSecurity: {
        agencyName: 'Blackstone Elite Security Solutions',
        bouncersCount: 2,
        femaleGuardsCount: 1,
        supervisorsCount: 1,
        lifeguardAssigned: true,
        medicalStandby: 'Ambulance on Standby'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Rhea Kapoor (Elite Concierge)',
        coordinatorPhone: '+91 98221 00222',
        venueSecurityHead: 'Blackstone Operations Desk',
        securityPhone: '+91 98221 00223',
        localPoliceJurisdiction: 'Calangute Police Station',
        localEmergencyNumber: '112',
        nearestHospital: 'Manipal Hospital Goa'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-SIG-INS-2026-002'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-sig-2',
        permissionType: 'Maritime & Hospitality Commercial Permit',
        issuingAuthority: 'Goa Tourism & Ports Authority',
        applicableJurisdiction: 'North Goa Coastal',
        officialRegulatorySource: 'Goa Registration of Tourist Trade Act',
        documentNumber: 'GTDC/SIG/2026-901',
        issueDate: '2026-02-01',
        expiryDate: '2027-02-01',
        eventDate: 'Weekend',
        authorizedVenue: 'Vagator Coastal Basin',
        verificationStatus: 'Verified',
        responsiblePerson: 'Rhea Kapoor',
        auditHistory: []
      }
    ],
    customerConsentPortfolio: true
  },

  // 9. BEFOREVOWS SIGNATURE: Billionaire Escape (₹4,99,999)
  {
    id: 'sig-3',
    title: 'Billionaire Escape',
    category: 'signature',
    subTier: 'Billionaire Escape',
    tagline: '7 Days & 6 Nights ultimate luxury celebration with chartered private yacht, private chef & personal trip manager',
    location: 'Goa',
    specificLocation: 'South Goa Gated Beachfront Estate & Mandovi Yacht Basin',
    price: 499999,
    originalPrice: 650000,
    rating: 5.0,
    reviewCount: 18,
    coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-4',
    vendorName: 'Mehfil Signature Concierge',
    vendorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 7,
    durationNights: 6,
    guestCapacityMin: 10,
    guestCapacityMax: 12,
    isFeatured: true,
    isSignature: true,
    inclusions: [
      '7 Days / 6 Nights in an ultra-exclusive private beachfront compound (12 Guests)',
      'Private 80ft Luxury Yacht chartered for 2 full days with chef & crew',
      'Team of 2 Master Chefs executing customized daily gastronomy menus',
      'Chauffeured luxury SUV fleet (Defender / Mercedes G-Wagon) at disposal 24/7',
      'Multiple themed evening celebrations with live musicians, DJs & lighting',
      'Full professional cinema team creating a Hollywood-grade aftermovie',
      'Personal Trip General Manager & 2 Assistant Concierges on duty',
      'Enhanced security detail, private medical doctor & ambulance on standby'
    ],
    exclusions: ['Commercial airline flight tickets', 'Personal retail expenses'],
    addons: [],
    itinerary: [
      { day: 1, title: 'VIP Arrival & Beach Compound Welcome', description: 'Armored SUV transfers, welcome reception and beachside caviar banquet' },
      { day: 2, title: 'Day 1 Private Mega-Yacht Cruise', description: 'Sailing along Goan coast, deep-sea swimming and sunset deck party' },
      { day: 3, title: 'Private Helicopter Coastal Excursion', description: 'Scenic helicopter flights, secret beach picnic and wellness spa' },
      { day: 4, title: 'Day 2 Yacht Party & Water Sports Extravaganza', description: 'Jet skis, seabobs, ocean dining and starlight acoustic gig' },
      { day: 5, title: 'Heritage Royal Portuguese Banquet Gala', description: 'Black-tie dinner in private heritage haveli with live symphony duo' },
      { day: 6, title: 'Grand Finale Starlight Music Festival', description: 'Private villa stage, headline DJ set and midnight fireworks (licensed)' },
      { day: 7, title: 'Farewell Brunch & Departure', description: 'Executive check-out, memory vault handover and VIP airport escort' }
    ],
    cancellationPolicy: 'Refundable minus ₹50,000 reservation fee up to 30 days before arrival.',
    faqs: [
      { question: 'What security standards are deployed?', answer: 'We deploy former-defence licensed security supervisors, verified drivers, round-the-clock compound guards and on-site doctor standby.' }
    ],
    tags: ['Signature Collection', '₹4,99,999', 'Mega Yacht', 'Private Doctor', 'Hollywood Film'],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Goa', city: 'Goa' },
      policy: 'Permitted with Licensed Commercial Vendor',
      alcoholFreePackageDefault: true,
      dryDayCheck: true,
      minAgeRequired: 21,
      serviceHoursLimit: 'Permitted according to luxury hospitality charters',
      barPermitStatus: 'Verified',
      complianceNotes: 'All events strictly audited under Goa Tourism and Indian Maritime safety standards.'
    },
    safetyRiskAssessment: {
      riskScore: 'High',
      guestCount: 12,
      venueCapacity: 50,
      mandatoryArrangements: [
        'Round-the-clock licensed private security detachment (3 bouncers + supervisor)',
        'Marine Safety Officers on board yacht charters at all times',
        'Ambulance standby & verified medical doctor assigned to compound'
      ],
      assignedSecurity: {
        agencyName: 'Blackstone Elite Security Solutions',
        bouncersCount: 3,
        femaleGuardsCount: 1,
        supervisorsCount: 1,
        lifeguardAssigned: true,
        medicalStandby: 'Ambulance on Standby'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Kabir Oberoi (Trip General Manager)',
        coordinatorPhone: '+91 98221 00333',
        venueSecurityHead: 'Blackstone Security Director',
        securityPhone: '+91 98221 00334',
        localPoliceJurisdiction: 'Goa Coastal Police & Calangute HQ',
        localEmergencyNumber: '112',
        nearestHospital: 'Manipal Hospital Goa'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-SIG-INS-2026-003'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-sig-3',
        permissionType: 'Directorate of Maritime & Coastal Fireworks Sanction',
        issuingAuthority: 'Goa State Pollution Control Board & Police HQ',
        applicableJurisdiction: 'Goa Coastal Waters',
        officialRegulatorySource: 'Explosives Rules 2008 & Coastal Regulations',
        documentNumber: 'GSPCB/FIRE/YACHT/2026-112',
        issueDate: '2026-02-10',
        expiryDate: '2027-02-10',
        eventDate: 'Charter Week',
        authorizedVenue: 'Approved Marine & Compound Zone',
        verificationStatus: 'Verified',
        responsiblePerson: 'Kabir Oberoi',
        auditHistory: []
      }
    ],
    customerConsentPortfolio: true
  },

  // 10. BEFOREVOWS SIGNATURE: International Signature (₹9,99,999+)
  {
    id: 'sig-4',
    title: 'International Signature',
    category: 'signature',
    subTier: 'International Signature',
    tagline: '5 to 7 Days bespoke luxury celebration in Dubai, Bali or Thailand with private villa, yacht & international concierge',
    location: 'Dubai & UAE',
    specificLocation: 'Dubai Marina Luxury Yacht & Emirates Hills Private Villa',
    price: 999999,
    originalPrice: 1200000,
    rating: 5.0,
    reviewCount: 14,
    coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80'
    ],
    vendorId: 'v-4',
    vendorName: 'Mehfil Global Concierge',
    vendorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    vendorVerified: true,
    durationDays: 6,
    durationNights: 5,
    guestCapacityMin: 8,
    guestCapacityMax: 12,
    isFeatured: true,
    isSignature: true,
    inclusions: [
      '6 Days / 5 Nights in a private luxury estate in Dubai / Bali (12 Guests)',
      'Private 85ft Gulf Yacht Charter with Dubai Marina skyline sunset session',
      'VIP Airport meet & assist with luxury sprinter/limousine ground transit',
      'Private villa chef and dedicated hospitality team',
      'Curated private desert glamping safari with Falconry & starlight dining',
      'Dedicated International Event Director on-site throughout the trip',
      'Full destination-specific legal and safety compliance pre-cleared',
      'Cinematic Hollywood-grade reels and master film'
    ],
    exclusions: [
      'International commercial/private flights (requires separate quotation)',
      'Tourist visas and travel insurance (handled via concierge add-on)',
      'Personal shopping and licensed alcoholic beverage charges'
    ],
    addons: [],
    itinerary: [
      { day: 1, title: 'VIP Dubai International Arrival & Villa Reception', description: 'Limousine transfer, check-in and skyline welcome dinner' },
      { day: 2, title: 'Dubai Marina & Palm Jumeirah Private Yacht Gala', description: 'Cruising the Arabian Gulf, jet ski session and DJ party on water' },
      { day: 3, title: 'Heritage Old Dubai & High-Fashion Photoshoot', description: 'Al Fahidi historic district and luxury desert sunset portraits' },
      { day: 4, title: 'Private Royal Desert Glamping Camp', description: 'Dune bashing, falconry, starlight fire pit and Arabian feast' },
      { day: 5, title: 'Penthouse Gala Dinner & Celebration Night', description: 'Michelin-star chef dining overlooking Burj Khalifa' },
      { day: 6, title: 'Farewell Brunch & Airport Escort', description: 'Executive airport transit and departure assistance' }
    ],
    cancellationPolicy: 'Subject to international villa contract terms; 50% deposit refundable up to 45 days prior.',
    faqs: [
      { question: 'Are flights and visas included?', answer: 'International flights, visas, and alcoholic beverage expenses require separate quotations according to customer travel class and preferences.' }
    ],
    tags: ['Signature Collection', 'International', 'Dubai & UAE', '₹9,99,999+', 'Global Concierge'],
    complianceAssessment: {
      jurisdiction: { country: 'United Arab Emirates', state: 'Dubai', city: 'Dubai' },
      policy: 'Permitted with Special Regulatory Permit',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'UAE DTCM regulations apply',
      barPermitStatus: 'Verified',
      complianceNotes: 'Operated strictly under UAE Department of Economy & Tourism (DET) commercial filming & events rules.'
    },
    safetyRiskAssessment: {
      riskScore: 'High',
      guestCount: 12,
      venueCapacity: 40,
      mandatoryArrangements: [
        'Licensed international VIP security detail & verified executive transport',
        'Maritime safety certified captain on UAE waters',
        'International travel & medical standby insurance coverage'
      ],
      assignedSecurity: {
        agencyName: 'Emirates Guardian Protection',
        bouncersCount: 2,
        femaleGuardsCount: 1,
        supervisorsCount: 1,
        lifeguardAssigned: true,
        medicalStandby: 'Dedicated On-Site Paramedic'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Zayd Al-Mansoor (Global Director)',
        coordinatorPhone: '+971 50 123 4567',
        venueSecurityHead: 'Emirates Guardian Control',
        securityPhone: '+971 50 123 4568',
        localPoliceJurisdiction: 'Dubai Police HQ',
        localEmergencyNumber: '999',
        nearestHospital: 'American Hospital Dubai'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-GLOBAL-INS-2026-771'
    },
    governmentPermissionsRequired: [
      {
        id: 'gp-sig-4',
        permissionType: 'Dubai Film and TV Commission (DFTC) Commercial Permit',
        issuingAuthority: 'Government of Dubai Media Office (GDMO) / DFTC',
        applicableJurisdiction: 'Emirate of Dubai',
        officialRegulatorySource: 'Executive Council Resolution No. (16) of 2012',
        documentNumber: 'DFTC/PERM/INT/2026-0044',
        issueDate: '2026-01-20',
        expiryDate: '2027-01-20',
        eventDate: 'Scheduled Tour',
        authorizedVenue: 'Dubai Marina & Designated Desert Concessions',
        verificationStatus: 'Verified',
        responsiblePerson: 'Zayd Al-Mansoor',
        auditHistory: []
      }
    ],
    customerConsentPortfolio: true
  }
];

export const INITIAL_BOOKINGS: BookingRequest[] = [
  {
    id: 'BK-78921',
    packageId: 'pkg-pre-1',
    packageTitle: 'Classic Love Story',
    packageImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
    category: 'pre-wedding',
    subTier: 'Classic Love Story',
    city: 'Ahmedabad',
    vendorId: 'v-1',
    vendorName: 'Lumière Stories Ahmedabad',
    customerName: 'Aarav Mehta & Riya Shah',
    customerEmail: 'aarav.mehta@gmail.com',
    customerPhone: '+91 98251 99882',
    eventDate: '2026-12-18',
    durationDays: 1,
    guestsCount: 2,
    status: 'Confirmed',
    basePrice: 19999,
    selectedAddons: [
      { id: 'add-101', name: '4K Aerial Drone Coverage & Pilot', description: 'FAA/DGCA pilot with 4K drone cinematography', price: 5999 }
    ],
    platformFee: 499,
    mandatorySafetyFee: 1500,
    gstTax: 4949,
    discount: 1000,
    totalAmount: 31947,
    perPersonAmount: 15973,
    specialRequests: 'Sunrise shoot at Adalaj Stepwell around 6:30 AM to catch minimal crowd.',
    customerPortfolioConsent: true,
    createdAt: '2026-11-20T10:30:00Z',
    paymentMethod: 'UPI (Demonstration)',
    timeline: [
      { status: 'Requested', timestamp: '2026-11-20 10:30 AM', note: 'Booking request placed by Aarav Mehta' },
      { status: 'Vendor Confirmation', timestamp: '2026-11-20 02:15 PM', note: 'Lumière Stories confirmed date availability' },
      { status: 'Compliance Review', timestamp: '2026-11-20 02:30 PM', note: 'Safety protocol & stepwell permits verified' },
      { status: 'Payment Pending', timestamp: '2026-11-20 02:40 PM', note: 'Quotation verified, payment link opened' },
      { status: 'Confirmed', timestamp: '2026-11-20 03:00 PM', note: 'Demonstration payment successful via UPI' }
    ],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Gujarat', city: 'Ahmedabad' },
      policy: 'Prohibited',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'Daytime Shoot Only',
      barPermitStatus: 'Not Applicable',
      complianceNotes: 'Ahmedabad heritage stepwell shoot. Certified alcohol-free.'
    },
    safetyRiskAssessment: {
      riskScore: 'Low',
      guestCount: 2,
      venueCapacity: 10,
      mandatoryArrangements: [
        'Certified First-Aid responder on crew',
        'Private sanitized changing tent access',
        'Commercial public liability event insurance'
      ],
      assignedSecurity: {
        agencyName: 'SafeGuard Pro Gujarat',
        bouncersCount: 0,
        femaleGuardsCount: 1,
        supervisorsCount: 1,
        lifeguardAssigned: false,
        medicalStandby: 'First-Aid Kit & Certified Responder'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Rohan Trivedi',
        coordinatorPhone: '+91 98250 88771',
        venueSecurityHead: 'Adalaj Monument Security Unit',
        securityPhone: '+91 79 2322 0012',
        localPoliceJurisdiction: 'Adalaj Police Station',
        localEmergencyNumber: '112',
        nearestHospital: 'Apollo Hospitals, Gandhinagar'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-SAFE-POL-2026-9912'
    },
    permissionsList: [
      {
        id: 'gp-101',
        permissionType: 'Heritage Still Photography Clearance',
        issuingAuthority: 'Archaeological Survey & Gujarat Tourism',
        applicableJurisdiction: 'Gandhinagar / Ahmedabad',
        officialRegulatorySource: 'Monuments Act Rule 14-B',
        documentNumber: 'ASI/GUJ/PERM/2026-8812',
        issueDate: '2026-01-10',
        expiryDate: '2027-01-10',
        eventDate: '2026-12-18',
        authorizedVenue: 'Adalaj Stepwell',
        verificationStatus: 'Verified',
        responsiblePerson: 'Karan Dave',
        auditHistory: []
      }
    ]
  },
  {
    id: 'BK-78922',
    packageId: 'pkg-bach-1',
    packageTitle: 'One Night Escape',
    packageImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80',
    category: 'bachelor',
    subTier: 'One Night Escape',
    city: 'Ahmedabad',
    vendorId: 'v-4',
    vendorName: 'Serene Oasis Luxury Estates',
    customerName: 'Devang Parikh',
    customerEmail: 'devang.p@outlook.com',
    customerPhone: '+91 97250 88114',
    eventDate: '2026-12-24',
    durationDays: 1,
    guestsCount: 10,
    status: 'In Progress',
    basePrice: 34999,
    selectedAddons: [
      { id: 'add-401', name: 'Live DJ Performance & Club Lighting (4 Hours)', description: 'Professional DJ setup', price: 7999 }
    ],
    platformFee: 799,
    mandatorySafetyFee: 2500,
    gstTax: 8315,
    discount: 0,
    totalAmount: 54613,
    perPersonAmount: 5461,
    specialRequests: 'Need strictly Jain food options for 4 guests out of 10.',
    customerPortfolioConsent: false,
    createdAt: '2026-11-22T14:10:00Z',
    paymentMethod: 'Net Banking (Demo)',
    timeline: [
      { status: 'Requested', timestamp: '2026-11-22 02:10 PM', note: 'Bachelor party request initiated' },
      { status: 'Vendor Confirmation', timestamp: '2026-11-22 05:45 PM', note: 'Farmhouse manager approved guest count & Jain menu requirement' },
      { status: 'Compliance Review', timestamp: '2026-11-22 06:00 PM', note: 'Gujarat alcohol-free certification & noise limiter verified' },
      { status: 'Confirmed', timestamp: '2026-11-22 06:40 PM', note: 'Advance deposit cleared' },
      { status: 'In Progress', timestamp: '2026-11-29 09:00 AM', note: 'Security assigned, live BBQ prep in progress' }
    ],
    complianceAssessment: {
      jurisdiction: { country: 'India', state: 'Gujarat', city: 'Ahmedabad' },
      policy: 'Prohibited',
      alcoholFreePackageDefault: true,
      dryDayCheck: false,
      minAgeRequired: 21,
      serviceHoursLimit: 'Mocktail Artisan Bar Only',
      barPermitStatus: 'Not Applicable',
      complianceNotes: 'Sanand farmhouse strictly alcohol-free under Gujarat laws.'
    },
    safetyRiskAssessment: {
      riskScore: 'Moderate',
      guestCount: 10,
      venueCapacity: 25,
      mandatoryArrangements: [
        'Dedicated on-site estate security guard 24/7',
        'Swimming pool safety equipment & non-slip deck barriers',
        'First-aid medical box & local doctor on call'
      ],
      assignedSecurity: {
        agencyName: 'ShieldPro Gujarat',
        bouncersCount: 1,
        femaleGuardsCount: 0,
        supervisorsCount: 1,
        lifeguardAssigned: true,
        medicalStandby: 'First-Aid Kit & Certified Responder'
      },
      emergencyContacts: {
        eventCoordinatorName: 'Kabir Patel',
        coordinatorPhone: '+91 97277 55660',
        venueSecurityHead: 'Estate Night Supervisor',
        securityPhone: '+91 97277 55662',
        localPoliceJurisdiction: 'Sanand Rural Police Station',
        localEmergencyNumber: '112',
        nearestHospital: 'Krishna Shalby Hospital, Ghuma'
      },
      eventInsuranceActive: true,
      insurancePolicyNumber: 'BV-PROP-SAFE-2026-7782'
    },
    permissionsList: []
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'Dhruv & Tanvi Patel',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: 'November 2026',
    city: 'Ahmedabad',
    couplePhotoshoot: 'Classic Love Story',
    verifiedBooking: true,
    comment: 'Mehfil made our pre-wedding shoot completely effortless! Lumière Stories team was so respectful at Adalaj Stepwell, and having dedicated private changing rooms on site was a huge relief for Tanvi. 10/10 quality and safety.',
    ratingsBreakdown: {
      serviceQuality: 5,
      professionalism: 5,
      punctuality: 5,
      valueForMoney: 5,
      communication: 5,
      safety: 5,
      deliveryExperience: 5
    },
    vendorResponse: {
      date: 'November 2026',
      message: 'Thank you Dhruv & Tanvi! It was our pleasure capturing your beautiful bond in Ahmedabad.'
    }
  },
  {
    id: 'rev-2',
    userName: 'Kunal Trivedi',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: 'November 2026',
    city: 'Ahmedabad',
    couplePhotoshoot: 'One Night Escape Farmhouse',
    verifiedBooking: true,
    comment: 'Organized my brother’s bachelor bash at the Sanand villa. Super clean pool, delicious live pizza oven, and great sound system. Having a verified alcohol-free, private, safe farmhouse with a security guard at the gate gave our families complete peace of mind.',
    ratingsBreakdown: {
      serviceQuality: 5,
      professionalism: 5,
      punctuality: 5,
      valueForMoney: 4,
      communication: 5,
      safety: 5,
      deliveryExperience: 5
    }
  },
  {
    id: 'rev-3',
    userName: 'Meera & Siddharth',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: 'October 2026',
    city: 'Udaipur',
    couplePhotoshoot: 'Royal Romance',
    verifiedBooking: true,
    comment: 'Booking Vikramaditya from Royal Mewar on Mehfil was the best decision of our wedding prep. The sunset boat shoot on Lake Pichola with City Palace permits sorted in advance gave us goosebumps. Real five-star treatment.',
    ratingsBreakdown: {
      serviceQuality: 5,
      professionalism: 5,
      punctuality: 5,
      valueForMoney: 5,
      communication: 5,
      safety: 5,
      deliveryExperience: 5
    }
  }
];

export const INDIVIDUAL_SERVICES = [
  { id: 'srv-1', title: 'Photographers', icon: 'Camera', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80', count: '142+ Pros', starting: '₹9,999' },
  { id: 'srv-2', title: 'Cinematographers', icon: 'Film', image: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=500&q=80', count: '88+ Studios', starting: '₹14,999' },
  { id: 'srv-3', title: 'Shoot Locations', icon: 'MapPin', image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=500&q=80', count: '65+ Estates', starting: '₹6,000' },
  { id: 'srv-4', title: 'Makeup Artists', icon: 'Sparkles', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=500&q=80', count: '94+ Artists', starting: '₹4,500' },
  { id: 'srv-5', title: 'Costume Rentals', icon: 'Shirt', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=500&q=80', count: '30+ Boutiques', starting: '₹2,999' },
  { id: 'srv-6', title: 'Drone Pilots', icon: 'Plane', image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=500&q=80', count: '52+ Pilots', starting: '₹5,000' },
  { id: 'srv-7', title: 'Private Villas', icon: 'Home', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=500&q=80', count: '78+ Villas', starting: '₹18,000' },
  { id: 'srv-8', title: 'Farmhouses', icon: 'Palmtree', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=500&q=80', count: '90+ Farmhouses', starting: '₹15,000' },
  { id: 'srv-9', title: 'DJs & Sound', icon: 'Music', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=500&q=80', count: '46+ DJs', starting: '₹8,000' },
  { id: 'srv-10', title: 'Gourmet Catering', icon: 'Utensils', image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=500&q=80', count: '60+ Caterers', starting: '₹650/plate' },
  { id: 'srv-11', title: 'Party Styling', icon: 'PartyPopper', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=500&q=80', count: '74+ Stylists', starting: '₹4,999' },
  { id: 'srv-12', title: 'Luxury Fleet', icon: 'Car', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=500&q=80', count: '35+ Fleets', starting: '₹5,500' },
  { id: 'srv-13', title: 'Event Leads', icon: 'Users', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=500&q=80', count: '40+ Planners', starting: '₹7,500' },
  { id: 'srv-14', title: 'Yacht Charters', icon: 'Compass', image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=500&q=80', count: '28+ Charters', starting: '₹12,000' }
];
