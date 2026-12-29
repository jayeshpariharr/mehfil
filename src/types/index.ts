export type ExperienceType = 
  | 'pre-wedding' 
  | 'bachelor' 
  | 'bachelorette' 
  | 'signature' 
  | 'locations' 
  | 'vendors' 
  | 'trips' 
  | 'enterprise' 
  | 'qa-testing';

export type CustomerSegment = 
  | 'Essential' 
  | 'Budget' 
  | 'Classic' 
  | 'Premium' 
  | 'Luxury' 
  | 'Ultra Luxury' 
  | 'Enterprise';

export type DestinationStatus = 
  | 'Active' 
  | 'Limited Availability' 
  | 'On Request' 
  | 'Coming Soon' 
  | 'Temporarily Unavailable';

export type BookingStatus = 
  | 'Requested' 
  | 'Vendor Confirmation' 
  | 'Compliance Review'
  | 'Payment Pending' 
  | 'Confirmed' 
  | 'In Progress' 
  | 'Completed' 
  | 'Cancelled' 
  | 'Refund Requested';

export type PermissionStatus = 
  | 'Not Applicable' 
  | 'Required' 
  | 'Application Pending' 
  | 'Verification Pending' 
  | 'Verified' 
  | 'Rejected' 
  | 'Expired' 
  | 'Revoked';

export interface GovernmentPermission {
  id: string;
  permissionType: string;
  issuingAuthority: string;
  applicableJurisdiction: string;
  officialRegulatorySource: string;
  documentNumber: string;
  issueDate: string;
  expiryDate: string;
  eventDate: string;
  authorizedVenue: string;
  uploadedDocumentUrl?: string;
  verificationStatus: PermissionStatus;
  statusReason?: string;
  responsiblePerson: string;
  auditHistory: {
    timestamp: string;
    action: string;
    updatedBy: string;
    note: string;
  }[];
}

export interface AlcoholComplianceAssessment {
  jurisdiction: {
    country: string;
    state: string;
    city: string;
    specificZone?: string;
  };
  policy: 'Prohibited' | 'Permitted with Special Regulatory Permit' | 'Permitted with Licensed Commercial Vendor';
  alcoholFreePackageDefault: boolean;
  dryDayCheck: boolean;
  minAgeRequired: number;
  serviceHoursLimit: string;
  licensedVendorAssigned?: string;
  vendorExciseLicenseNumber?: string;
  barPermitStatus: PermissionStatus;
  complianceNotes: string;
}

export interface SafetyRiskAssessment {
  riskScore: 'Low' | 'Moderate' | 'High' | 'Severe';
  guestCount: number;
  venueCapacity: number;
  mandatoryArrangements: string[];
  assignedSecurity: {
    agencyName: string;
    bouncersCount: number;
    femaleGuardsCount: number;
    supervisorsCount: number;
    lifeguardAssigned: boolean;
    medicalStandby: 'First-Aid Kit & Certified Responder' | 'Dedicated On-Site Paramedic' | 'Ambulance on Standby';
  };
  emergencyContacts: {
    eventCoordinatorName: string;
    coordinatorPhone: string;
    venueSecurityHead: string;
    securityPhone: string;
    localPoliceJurisdiction: string;
    localEmergencyNumber: string;
    nearestHospital: string;
  };
  eventInsuranceActive: boolean;
  insurancePolicyNumber?: string;
}

export interface ReviewRatingBreakdown {
  serviceQuality: number;
  professionalism: number;
  punctuality: number;
  valueForMoney: number;
  communication: number;
  safety: number;
  deliveryExperience: number;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
  city: string;
  couplePhotoshoot?: string;
  targetId?: string; // target package, vendor or location ID
  targetType?: 'package' | 'vendor' | 'location' | 'trip';
  verifiedBooking: boolean;
  ratingsBreakdown?: ReviewRatingBreakdown;
  photos?: string[];
  vendorResponse?: {
    date: string;
    message: string;
  };
  reported?: boolean;
}

export interface Vendor {
  id: string;
  name: string;
  businessName: string;
  avatar: string;
  coverImage: string;
  rating: number;
  reviewCount: number;
  experienceYears: number;
  city: string;
  state: string;
  verified: boolean;
  tagline: string;
  bio: string;
  servicesOffered: string[];
  startingPrice: number;
  portfolioImages: string[];
  phone: string;
  email: string;
  status: 'active' | 'pending' | 'suspended';
  completedBookingsCount: number;
  responseTime: string;
  cancellationRate: string;
  isSponsored?: boolean;
  categoryRatings: ReviewRatingBreakdown;
  kycDocuments: {
    gstNumber: string;
    tradeLicense: string;
    insurancePolicy: string;
    policeClearance: string;
    dronePilotLicense?: string;
  };
  licenceExpiryDate: string;
}

export interface PhotoshootLocation {
  id: string;
  name: string;
  category: 
    | 'Royal Palaces' 
    | 'Heritage Properties' 
    | 'Professional Studios' 
    | 'Artificial & Themed Sets' 
    | 'Gardens & Groves' 
    | 'Lakeside Locations' 
    | 'Beaches & Coastal' 
    | 'Luxury Resorts' 
    | 'Private Farmhouses' 
    | 'Desert Dunes' 
    | 'Mountain Backdrops' 
    | 'Adventure Spots';
  city: string;
  state: string;
  address: string;
  mapCoordinates: string;
  hourlyPrice: number;
  fullDayPrice: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  gallery: string[];
  availableSlots: string[];
  photographyPermissions: string;
  droneRestrictions: string;
  facilities: {
    changingRooms: boolean;
    makeupRooms: boolean;
    parkingAvailable: boolean;
    washrooms: boolean;
    propsKitAvailable: boolean;
    airConditionedRooms: boolean;
    powerBackup: boolean;
  };
  maxCrewCapacity: number;
  weatherRestrictions: string;
  safetyRequirements: string;
  cancellationPolicy: string;
}

export interface PackageAddon {
  id: string;
  name: string;
  description: string;
  price: number;
  icon?: string;
  category?: string;
}

export interface ItineraryItem {
  time: string;
  day?: number;
  title: string;
  description: string;
  locationName?: string;
}

export interface StructuredInclusion {
  name: string;
  category: 'photography' | 'cinematography' | 'drone' | 'styling' | 'venue' | 'hospitality' | 'safety' | 'transport';
  status: 'Included' | 'Optional paid upgrade' | 'Not included' | 'Subject to availability' | 'Subject to mandatory approval' | 'Not applicable';
  quantityOrDetail?: string;
}

export interface PreWeddingSpecs {
  photographersCount: number;
  videographersCount: number;
  assistantsCount: number;
  editedPhotosCount: number;
  rawPhotosProvided: boolean;
  videoDurationMinutes: number;
  cinematicFilmsCount: number;
  teasersCount: number;
  reelsCount: number;
  outfitChanges: number;
  locationsCount: number;
  locationOptions: string[];
  locationEntryChargesIncluded: boolean;
  makeupHairStyling: 'Included' | 'Optional paid upgrade' | 'Not included';
  costumeRental: 'Included' | 'Optional paid upgrade' | 'Not included';
  propsIncluded: boolean;
  lightingSetup: string;
  droneCoverage: 'DGCA Certified Included' | 'Optional subject to clearance' | 'Restricted / Not Included';
  albumPagesCount: number;
  editingTimelineDays: number;
  revisionRounds: number;
  overtimeHourlyRate: number;
  weatherReschedulingPolicy: string;
  bestSuitedPersona: string;
}

export interface PartySpecs {
  totalGroupPrice: number;
  minGuestCount: number;
  includedGuestCount: number;
  maxGuestCount: number;
  additionalGuestPrice: number;
  perPersonEstimate: number;
  checkInTime: string;
  checkOutTime: string;
  venuePrivacy: 'Private Villa Buyout' | 'Private Lawn / Floor' | 'Semi-Private Lounge';
  roomsCount: number;
  bedsCount: number;
  swimmingPoolAccess: boolean;
  mealsBreakdown: {
    breakfastCount: number;
    lunchCount: number;
    dinnerCount: number;
    highTeaSnacks: boolean;
    dietaryOptions: string[];
  };
  welcomeDrinks: string;
  mocktailBarMenu: string[];
  alcoholServicePolicy: 'Strictly Prohibited (Gujarat Law)' | 'Licensed Commercial Vendor Only' | 'Permit-Holder Lounge Only';
  djDurationHours: number;
  soundCutoffPolicy: string;
  partyTheme: string;
  bouncersCount: number;
  femaleSecurityCount: number;
  damageDepositRefundable: number;
}

export interface ExperiencePackage {
  id: string;
  title: string;
  category: ExperienceType;
  subTier?: string;
  customerSegment?: CustomerSegment;
  tagline: string;
  location: string;
  specificLocation: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  gallery: string[];
  vendorId: string;
  vendorName: string;
  vendorAvatar: string;
  vendorVerified: boolean;
  durationDays: number;
  durationHours?: number;
  durationNights?: number;
  crewSize?: string;
  deliveryTimeline?: string;
  deliverableQuantities?: {
    retouchedPhotos: number;
    cinematicFilmMinutes?: number;
    instagramReelsCount?: number;
    fullResProofsCount: number;
    printedAlbumPages?: number;
  };
  structuredInclusions?: StructuredInclusion[];
  preWeddingSpecs?: PreWeddingSpecs;
  partySpecs?: PartySpecs;
  inclusions: string[];
  exclusions: string[];
  addons: PackageAddon[];
  itinerary: ItineraryItem[];
  guestCapacityMin: number;
  guestCapacityMax: number;
  cancellationPolicy: string;
  faqs: { question: string; answer: string }[];
  isFeatured?: boolean;
  isSignature?: boolean;
  tags: string[];
  // Compliance & Safety metadata
  complianceAssessment: AlcoholComplianceAssessment;
  safetyRiskAssessment: SafetyRiskAssessment;
  governmentPermissionsRequired: GovernmentPermission[];
  customerConsentPortfolio: boolean;
  venueType?: string;
  photographyStyle?: string;
  indoorOutdoor?: 'Indoor' | 'Outdoor' | 'Both';
  hasDrone?: boolean;
  hasPool?: boolean;
  hasMakeup?: boolean;
  foodPreference?: string;
  alcoholPolicy?: string;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  region: 'Gujarat' | 'Rajasthan' | 'Maharashtra' | 'Goa' | 'Delhi NCR' | 'Northern India' | 'Southern India' | 'Eastern & Northeastern India' | 'International';
  tagline: string;
  image: string;
  packagesCount: number;
  popularFor: string[];
  status: DestinationStatus;
  seasonality: string;
  localRestrictions: string;
  jurisdictionRules: string;
  availableExperienceTypes: string[];
  budgetRanges: {
    essential: string;
    classic: string;
    luxury: string;
  };
}

export interface BachelorTripRoute {
  id: string;
  title: string;
  tagline: string;
  durationNights: number;
  durationDays: number;
  groupPrice: number;
  perPersonEstimate: number;
  guestCapacityMin: number;
  guestCapacityMax: number;
  startingCity: string;
  routeStops: string[];
  tripType: 'Multi-Destination Trip' | 'Domestic Road Trip' | 'Adventure Trip' | 'Beach Holiday' | 'Mountain Retreat' | 'Desert Experience' | 'Luxury International Trip' | 'Wellness Trip';
  coverImage: string;
  gallery: string[];
  highlights: string[];
  dayWiseItinerary: {
    dayNumber: number;
    destination: string;
    activityTitle: string;
    details: string;
    travelTime?: string;
    accommodation: string;
    mealsIncluded: string;
  }[];
  transportationType: string;
  safetyArrangements: string[];
  complianceNotes: string;
}

export interface ActivityListing {
  id: string;
  title: string;
  category: 'Adventure' | 'Watersports' | 'Gaming & Sports' | 'Entertainment' | 'Wellness & Spa' | 'Nightlife Enquiry' | 'Culinary';
  destinationCity: string;
  durationHours: number;
  pricePerPerson: number;
  minGuests: number;
  maxGuests: number;
  image: string;
  rating: number;
  inclusions: string[];
  safetyProtocol: string;
}

export interface EnterpriseClient {
  id: string;
  companyName: string;
  contactPerson: string;
  partnerType: 'Wedding Planner' | 'Photography Studio' | 'Travel Agency' | 'Event Management' | 'Hospitality Partner' | 'Luxury Concierge';
  email: string;
  phone: string;
  city: string;
  status: 'Active' | 'Under Review' | 'Tier-1 Partner';
  activeClientBookingsCount: number;
  lifetimeVolumeGMV: number;
  negotiatedMarginDiscount: string; // e.g. "12% Trade Discount"
  accountManager: {
    name: string;
    phone: string;
    email: string;
  };
}

export interface EnterpriseBookingRequest {
  id: string;
  enterpriseClientId: string;
  clientCompanyName: string;
  endClientName: string; // e.g. "Ambani-Shah Wedding Party"
  eventType: 'Pre-Wedding Production' | 'Bachelor Trip' | 'Bachelorette Weekend' | 'Multi-Day Shoot Extravaganza';
  destinations: string[];
  dates: string;
  guestCount: number;
  grossContractValue: number;
  netB2BPayout: number;
  status: 'Draft Quotation' | 'Contract Sent' | 'Escrow Funded' | 'In Execution' | 'Settled';
  assignedCrewCount: number;
  customRequirements: string;
  createdDate: string;
}

export interface BookingRequest {
  id: string;
  packageId: string;
  packageTitle: string;
  packageImage: string;
  category: ExperienceType;
  subTier?: string;
  customerSegment?: CustomerSegment;
  city: string;
  vendorId: string;
  vendorName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  eventDate: string;
  durationDays?: number;
  guestsCount: number;
  status: BookingStatus;
  basePrice: number;
  selectedAddons: PackageAddon[];
  platformFee: number;
  mandatorySafetyFee: number;
  gstTax: number;
  discount: number;
  totalAmount: number;
  perPersonAmount: number;
  specialRequests?: string;
  customerPortfolioConsent: boolean;
  createdAt: string;
  paymentMethod?: string;
  timeline: {
    status: BookingStatus;
    timestamp: string;
    note: string;
  }[];
  cancellationReason?: string;
  refundRequested?: boolean;
  refundAmount?: number;
  // Live Compliance & Safety Attached
  complianceAssessment: AlcoholComplianceAssessment;
  safetyRiskAssessment: SafetyRiskAssessment;
  permissionsList: GovernmentPermission[];
  emergencyActive?: boolean;
  reportedIncidents?: {
    id: string;
    timestamp: string;
    type: string;
    description: string;
    status: 'Investigating' | 'Resolved';
  }[];
}

export interface CustomPackageDraft {
  experienceType: ExperienceType;
  city: string;
  eventDate: string;
  budget: number;
  guestsCount: number;
  durationNights?: number;
  venueId?: string;
  venueName?: string;
  venuePrice?: number;
  selectedServices: {
    id: string;
    name: string;
    category: string;
    price: number;
    icon: string;
  }[];
  selectedAddons: PackageAddon[];
  mandatorySafetyFee: number;
  totalPrice: number;
  perPersonPrice: number;
  specialNotes?: string;
  customerPortfolioConsent: boolean;
}

export interface QATestScenario {
  id: string;
  category: 'Budget' | 'Middle-Market' | 'Luxury & Ultra' | 'Enterprise' | 'Edge & Safety Cases' | 'Operations & Incidents';
  title: string;
  targetPersona: string;
  description: string;
  expectedResult: string;
  status: 'Passed' | 'Actionable Demo' | 'Tested';
  testRunnerAction: () => void;
}
