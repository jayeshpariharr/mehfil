import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ExperiencePackage, 
  BookingRequest, 
  Vendor, 
  PhotoshootLocation,
  CustomPackageDraft, 
  GovernmentPermission,
  SupportTicket,
  ExperienceType,
  BookingStatus,
  Review
} from '../types';
import { 
  PACKAGES, 
  VENDORS, 
  INITIAL_BOOKINGS, 
  PHOTOSHOOT_LOCATIONS, 
  REVIEWS 
} from '../data/mockData';
import { 
  generate100PreWeddingListings, 
  generate100BachelorListings,
  DEMO_VENDORS_60
} from '../data/expandedInventory';
import { generate120PhotoshootLocations } from '../data/expandedInventory2';

interface MarketplaceContextType {
  packages: ExperiencePackage[];
  vendors: Vendor[];
  locations: PhotoshootLocation[];
  bookings: BookingRequest[];
  reviews: Review[];
  wishlist: string[];
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  activeView: string;
  setActiveView: (view: string, params?: any) => void;
  viewParams: any;
  customPackageDraft: CustomPackageDraft;
  updateCustomDraft: (partial: Partial<CustomPackageDraft>) => void;
  resetCustomDraft: () => void;
  toggleWishlist: (packageId: string) => void;
  isInWishlist: (packageId: string) => boolean;
  createBookingRequest: (booking: Omit<BookingRequest, 'id' | 'createdAt' | 'timeline' | 'status'>) => string;
  updateBookingStatus: (bookingId: string, status: BookingStatus, note?: string) => void;
  requestRefund: (bookingId: string, reason: string) => void;
  cancelBooking: (bookingId: string, reason: string) => void;
  reportEmergencyIncident: (bookingId: string, type: string, description: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  addPackage: (pkg: ExperiencePackage) => void;
  updatePackage: (packageId: string, partial: Partial<ExperiencePackage>) => void;
  deletePackage: (packageId: string) => void;
  currentUser: {
    name: string;
    email: string;
    phone: string;
    role: 'customer' | 'vendor' | 'admin';
  };
  setCurrentUserRole: (role: 'customer' | 'vendor' | 'admin') => void;
  searchFilter: {
    category?: ExperienceType | 'all';
    city?: string;
    date?: string;
    budget?: number;
    guests?: number;
    searchQuery?: string;
  };
  setSearchFilter: React.Dispatch<React.SetStateAction<any>>;
}

const defaultDraft: CustomPackageDraft = {
  experienceType: 'pre-wedding',
  city: 'Ahmedabad',
  eventDate: '2026-12-25',
  budget: 60000,
  guestsCount: 2,
  durationNights: 1,
  selectedServices: [
    { id: 'srv-1', name: 'Lead Candid Photographer (8 Hours)', category: 'Photography', price: 15000, icon: 'Camera' },
    { id: 'srv-6', name: '4K Aerial Drone Coverage & Pilot', category: 'Cinematography', price: 6000, icon: 'Plane' }
  ],
  selectedAddons: [],
  mandatorySafetyFee: 2000,
  totalPrice: 23000,
  perPersonPrice: 11500,
  customerPortfolioConsent: true
};

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [packages, setPackages] = useState<ExperiencePackage[]>(() => {
    const saved = localStorage.getItem('bv_packages_v3');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 50) return parsed;
      } catch (e) {}
    }
    const preListings = generate100PreWeddingListings();
    const bachListings = generate100BachelorListings();
    const combined = [...preListings, ...bachListings, ...PACKAGES];
    localStorage.setItem('bv_packages_v3', JSON.stringify(combined));
    return combined;
  });

  const [vendors, setVendors] = useState<Vendor[]>(() => {
    const saved = localStorage.getItem('bv_vendors_v3');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 20) return parsed;
      } catch (e) {}
    }
    const fullVendors: Vendor[] = DEMO_VENDORS_60.map((v, i) => ({
      id: v.id,
      name: v.name,
      businessName: v.businessName,
      avatar: v.avatar,
      coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      rating: v.rating,
      reviewCount: v.reviewCount,
      experienceYears: v.yearsExp,
      city: v.city,
      state: v.state,
      verified: v.verified,
      tagline: `Verified ${v.specialty} specialist based in ${v.city}`,
      bio: `Professional studio with ${v.yearsExp} years of luxury photography and celebration experience across ${v.city}.`,
      servicesOffered: ['Pre-Wedding Photoshoots', 'Cinematography', '4K Drone Aerials', 'Event Coverage'],
      startingPrice: 15000,
      portfolioImages: [
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80'
      ],
      phone: `+91 9825${i} ${1000 + i}`,
      email: `contact@${v.businessName.toLowerCase().replace(/[^a-z0-9]/g, '')}.in`,
      status: 'active',
      completedBookingsCount: 50 + (i * 7),
      responseTime: '< 30 mins',
      cancellationRate: '0.8%',
      categoryRatings: {
        serviceQuality: 4.9,
        professionalism: 4.9,
        punctuality: 4.9,
        valueForMoney: 4.8,
        communication: 4.9,
        safety: 5.0,
        deliveryExperience: 4.9
      },
      kycDocuments: {
        gstNumber: `24AAACS${1000 + i}L1ZX`,
        tradeLicense: `TRD-EXP-2026-${i}`,
        insurancePolicy: `BAJAJ-ALLIANZ-2026-${i}`,
        policeClearance: `PCC-VERIFIED-2026-${i}`
      },
      licenceExpiryDate: '2027-12-31'
    }));
    return [...fullVendors, ...VENDORS];
  });

  const [locations, setLocations] = useState<PhotoshootLocation[]>(() => {
    const saved = localStorage.getItem('bv_locations_v3');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 50) return parsed;
      } catch (e) {}
    }
    const fullLocs = generate120PhotoshootLocations();
    return [...fullLocs, ...PHOTOSHOOT_LOCATIONS];
  });

  const [bookings, setBookings] = useState<BookingRequest[]>(() => {
    const saved = localStorage.getItem('bv_bookings_v2');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('bv_reviews_v2');
    return saved ? JSON.parse(saved) : REVIEWS;
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('bv_wishlist_v2');
    return saved ? JSON.parse(saved) : ['pkg-pre-1', 'sig-1'];
  });

  const [selectedCity, setSelectedCity] = useState<string>('Ahmedabad');
  const [activeView, setActiveViewRaw] = useState<string>('home');
  const [viewParams, setViewParams] = useState<any>({});

  const setActiveView = (view: string, params: any = {}) => {
    setActiveViewRaw(view);
    setViewParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [customPackageDraft, setCustomPackageDraft] = useState<CustomPackageDraft>(() => {
    const saved = localStorage.getItem('bv_custom_draft_v2');
    return saved ? JSON.parse(saved) : defaultDraft;
  });

  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
    phone: string;
    role: 'customer' | 'vendor' | 'admin';
  }>({
    name: 'Aarav Mehta',
    email: 'aarav.mehta@gmail.com',
    phone: '+91 98251 99882',
    role: 'customer'
  });

  const [searchFilter, setSearchFilter] = useState({
    category: 'all',
    city: 'Ahmedabad',
    date: '',
    budget: 80000,
    guests: 2,
    searchQuery: ''
  });

  // Local storage synchronization
  useEffect(() => {
    localStorage.setItem('bv_packages_v2', JSON.stringify(packages));
  }, [packages]);

  useEffect(() => {
    localStorage.setItem('bv_vendors_v2', JSON.stringify(vendors));
  }, [vendors]);

  useEffect(() => {
    localStorage.setItem('bv_locations_v2', JSON.stringify(locations));
  }, [locations]);

  useEffect(() => {
    localStorage.setItem('bv_bookings_v2', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('bv_reviews_v2', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('bv_wishlist_v2', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('bv_custom_draft_v2', JSON.stringify(customPackageDraft));
  }, [customPackageDraft]);

  const toggleWishlist = (packageId: string) => {
    setWishlist(prev => 
      prev.includes(packageId) ? prev.filter(id => id !== packageId) : [...prev, packageId]
    );
  };

  const isInWishlist = (packageId: string) => wishlist.includes(packageId);

  const updateCustomDraft = (partial: Partial<CustomPackageDraft>) => {
    setCustomPackageDraft(prev => {
      const updated = { ...prev, ...partial };
      // Recalculate price: base services + addons + venue + non-removable mandatory safety fee
      const servicesCost = (updated.selectedServices || []).reduce((sum, s) => sum + s.price, 0);
      const addonsCost = (updated.selectedAddons || []).reduce((sum, a) => sum + a.price, 0);
      const venueCost = updated.venuePrice || 0;
      const safetyCost = updated.mandatorySafetyFee || 2000;
      
      updated.totalPrice = servicesCost + addonsCost + venueCost + safetyCost;
      const guests = Math.max(1, updated.guestsCount || 2);
      updated.perPersonPrice = Math.round(updated.totalPrice / guests);
      return updated;
    });
  };

  const resetCustomDraft = () => {
    setCustomPackageDraft(defaultDraft);
  };

  const createBookingRequest = (bookingData: Omit<BookingRequest, 'id' | 'createdAt' | 'timeline' | 'status'>): string => {
    const newId = `BK-${Math.floor(10000 + Math.random() * 90000)}`;
    const nowStr = new Date().toISOString();
    const newBooking: BookingRequest = {
      ...bookingData,
      id: newId,
      status: 'Requested',
      createdAt: nowStr,
      timeline: [
        {
          status: 'Requested',
          timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
          note: `Booking request initiated by ${bookingData.customerName}`
        },
        {
          status: 'Compliance Review',
          timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
          note: `Safety risk assessment & jurisdiction clearance check active`
        }
      ]
    };

    setBookings(prev => [newBooking, ...prev]);
    return newId;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus, note?: string) => {
    setBookings(prev => prev.map(bk => {
      if (bk.id !== bookingId) return bk;
      const newTimelineItem = {
        status,
        timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        note: note || `Status updated to ${status}`
      };
      return {
        ...bk,
        status,
        timeline: [...bk.timeline, newTimelineItem]
      };
    }));
  };

  const cancelBooking = (bookingId: string, reason: string) => {
    updateBookingStatus(bookingId, 'Cancelled', `Booking cancelled: ${reason}`);
  };

  const requestRefund = (bookingId: string, reason: string) => {
    setBookings(prev => prev.map(bk => {
      if (bk.id !== bookingId) return bk;
      const newTimelineItem = {
        status: 'Refund Requested' as BookingStatus,
        timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        note: `Refund request submitted: ${reason}`
      };
      return {
        ...bk,
        status: 'Refund Requested',
        refundRequested: true,
        cancellationReason: reason,
        timeline: [...bk.timeline, newTimelineItem]
      };
    }));
  };

  const reportEmergencyIncident = (bookingId: string, type: string, description: string) => {
    setBookings(prev => prev.map(bk => {
      if (bk.id !== bookingId) return bk;
      const incidents = bk.reportedIncidents || [];
      const newIncident = {
        id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        type,
        description,
        status: 'Investigating' as const
      };
      return {
        ...bk,
        emergencyActive: true,
        reportedIncidents: [newIncident, ...incidents]
      };
    }));
  };

  const addReview = (newReview: Omit<Review, 'id' | 'date'>) => {
    const rev: Review = {
      ...newReview,
      id: `rev-${Date.now()}`,
      date: 'Just now'
    };
    setReviews(prev => [rev, ...prev]);
  };

  const addPackage = (newPkg: ExperiencePackage) => {
    setPackages(prev => [newPkg, ...prev]);
  };

  const updatePackage = (packageId: string, partial: Partial<ExperiencePackage>) => {
    setPackages(prev => prev.map(p => p.id === packageId ? { ...p, ...partial } : p));
  };

  const deletePackage = (packageId: string) => {
    setPackages(prev => prev.filter(p => p.id !== packageId));
  };

  const setCurrentUserRole = (role: 'customer' | 'vendor' | 'admin') => {
    setCurrentUser(prev => ({ ...prev, role }));
  };

  return (
    <MarketplaceContext.Provider value={{
      packages,
      vendors,
      locations,
      bookings,
      reviews,
      wishlist,
      selectedCity,
      setSelectedCity,
      activeView,
      setActiveView,
      viewParams,
      customPackageDraft,
      updateCustomDraft,
      resetCustomDraft,
      toggleWishlist,
      isInWishlist,
      createBookingRequest,
      updateBookingStatus,
      requestRefund,
      cancelBooking,
      reportEmergencyIncident,
      addReview,
      addPackage,
      updatePackage,
      deletePackage,
      currentUser,
      setCurrentUserRole,
      searchFilter,
      setSearchFilter
    }}>
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
