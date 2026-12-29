import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  Star, 
  Search, 
  Camera, 
  Plane, 
  Check, 
  Clock, 
  ShieldCheck, 
  SlidersHorizontal, 
  ChevronRight, 
  Users, 
  Wind, 
  Sparkles,
  Info
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { PhotoshootLocation } from '../../types';
import { NumberedPagination } from '../common/NumberedPagination';

export const LocationMarketplace: React.FC = () => {
  const { locations, setActiveView } = useMarketplace();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLocationModal, setSelectedLocationModal] = useState<PhotoshootLocation | null>(null);
  const [bookingSuccessToast, setBookingSuccessToast] = useState<string | null>(null);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(12);

  // Bundle Additions with Location Booking
  const [bundlePhotographer, setBundlePhotographer] = useState(false);
  const [bundleMakeup, setBundleMakeup] = useState(false);
  const [bundleCostumes, setBundleCostumes] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  const categories = [
    'all',
    'Royal Palaces',
    'Heritage Properties',
    'Artificial & Themed Sets',
    'Gardens & Groves',
    'Beaches & Coastal'
  ];

  const filteredLocations = useMemo(() => {
    return locations.filter(loc => {
      if (selectedCategory !== 'all' && loc.category !== selectedCategory) return false;
      if (selectedCity !== 'all' && loc.city.toLowerCase() !== selectedCity.toLowerCase()) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return loc.name.toLowerCase().includes(q) || loc.address.toLowerCase().includes(q) || loc.category.toLowerCase().includes(q);
      }
      return true;
    });
  }, [locations, selectedCategory, selectedCity, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredLocations.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedLocations = filteredLocations.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleBookLocation = (loc: PhotoshootLocation) => {
    setSelectedLocationModal(loc);
    setSelectedSlot(loc.availableSlots[0]);
  };

  const handleConfirmLocationBooking = () => {
    if (!selectedLocationModal) return;
    const loc = selectedLocationModal;
    let extraCost = 0;
    if (bundlePhotographer) extraCost += 12000;
    if (bundleMakeup) extraCost += 5000;
    if (bundleCostumes) extraCost += 4000;

    const total = loc.fullDayPrice + extraCost;

    setBookingSuccessToast(`Booking request for ${loc.name} placed successfully! Quotation: ₹${total.toLocaleString('en-IN')}`);
    setSelectedLocationModal(null);
    setTimeout(() => setBookingSuccessToast(null), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28">
      
      {/* Toast */}
      {bookingSuccessToast && (
        <div className="fixed top-24 right-4 z-50 bg-[#222222] text-[#FAF8F5] px-4 py-3 rounded-2xl shadow-elevated border border-[#D4AF77]/40 text-xs flex items-center gap-2 animate-in fade-in">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{bookingSuccessToast}</span>
        </div>
      )}

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#222222] via-[#2A1778] to-[#5A162F] text-white rounded-3xl p-8 sm:p-12 shadow-elevated relative overflow-hidden space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF77]/20 text-[#D4AF77] text-xs font-bold uppercase tracking-wider">
          <Camera className="w-3.5 h-3.5" />
          Independent Location Booking Marketplace
        </div>
        <h1 className="font-playfair text-3xl sm:text-5xl font-bold max-w-2xl leading-tight">
          Have Your Own Photographer? <br />
          <span className="italic font-normal text-[#D4AF77]">Book Only the Backdrop.</span>
        </h1>
        <p className="text-xs sm:text-sm text-white/80 max-w-xl leading-relaxed">
          Book pre-cleared heritage palaces, artificial film studios, private stepwells, and beach coves by the hour or full day. Verified changing rooms, power backup, and photography permits guaranteed.
        </p>

        {/* Search Bar */}
        <div className="pt-2 max-w-md">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by monument, studio set, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white text-gray-900 text-xs font-semibold focus:outline-none shadow-md"
            />
          </div>
        </div>
      </div>

      {/* Filter Category Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full capitalize transition-all ${
                selectedCategory === cat 
                  ? 'bg-[#721C3B] text-white font-bold shadow-sm' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-[#D4AF77]'
              }`}
            >
              {cat === 'all' ? 'All Backdrops' : cat}
            </button>
          ))}
        </div>

        <select 
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl px-3 py-1.5"
        >
          <option value="all">All Cities</option>
          <option value="Ahmedabad">Ahmedabad</option>
          <option value="Udaipur">Udaipur</option>
          <option value="Goa">Goa</option>
        </select>
      </div>

      {/* Locations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedLocations.map(loc => (
          <div 
            key={loc.id} 
            className="group bg-white rounded-3xl overflow-hidden border border-[#D4AF77]/30 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between"
          >
            {/* Image Header */}
            <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
              <img 
                src={loc.coverImage} 
                alt={loc.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
                {loc.category}
              </div>
              <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm text-xs font-semibold text-[#222222] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#721C3B]" />
                <span>{loc.city}, {loc.state}</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-[11px] font-semibold text-[#721C3B]">
                    Max Crew: {loc.maxCrewCapacity} Persons
                  </span>
                  <div className="flex items-center gap-1 font-bold text-[#222222]">
                    <Star className="w-3.5 h-3.5 fill-[#D4AF77] text-[#D4AF77]" />
                    <span>{loc.rating}</span>
                    <span className="text-gray-400 font-normal">({loc.reviewCount})</span>
                  </div>
                </div>

                <h3 className="font-playfair text-xl font-bold text-[#222222] group-hover:text-[#721C3B] transition-colors">
                  {loc.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {loc.address}
                </p>

                {/* Facilities Badges */}
                <div className="mt-3 flex flex-wrap gap-1.5 text-[10px]">
                  {loc.facilities.changingRooms && (
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-medium">✓ Changing Room</span>
                  )}
                  {loc.facilities.makeupRooms && (
                    <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-800 font-medium">✓ Makeup Studio</span>
                  )}
                  {loc.facilities.powerBackup && (
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-medium">✓ AC & Power Backup</span>
                  )}
                </div>

                {/* Permission snippet */}
                <div className="mt-3 p-2.5 rounded-xl bg-[#FAF8F5] border border-gray-100 text-[11px] text-gray-600 leading-snug">
                  <strong className="text-[#721C3B]">Clearance:</strong> {loc.photographyPermissions}
                </div>
              </div>

              {/* Pricing & CTA */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-semibold block">Full Day Permit</span>
                  <div className="font-playfair text-xl font-bold text-[#721C3B]">
                    ₹{loc.fullDayPrice.toLocaleString('en-IN')}
                    <span className="text-xs text-gray-400 font-sans font-normal ml-1">/ day</span>
                  </div>
                  <span className="text-[10px] text-gray-500">Hourly: ₹{loc.hourlyPrice.toLocaleString('en-IN')}/hr</span>
                </div>

                <button 
                  onClick={() => handleBookLocation(loc)}
                  className="px-4 py-2.5 rounded-xl bg-[#721C3B] text-white hover:bg-[#5A162F] text-xs font-bold transition-all shadow-sm"
                >
                  Book Location
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Numbered Pagination */}
      {filteredLocations.length > 0 && (
        <NumberedPagination
          currentPage={safePage}
          totalItems={filteredLocations.length}
          pageSize={pageSize}
          onPageChange={(page) => setCurrentPage(page)}
          onPageSizeChange={(newSize) => setPageSize(newSize)}
          itemLabel="verified shoot backdrops"
          className="mt-8"
        />
      )}

      {/* Booking & Service Combiner Modal */}
      {selectedLocationModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-6">
            
            <div className="flex items-start justify-between border-b border-gray-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#721C3B]">
                  Direct Backdrop Reservation
                </span>
                <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                  {selectedLocationModal.name}
                </h3>
                <p className="text-xs text-gray-500">{selectedLocationModal.city} • {selectedLocationModal.address}</p>
              </div>
              <button 
                onClick={() => setSelectedLocationModal(null)}
                className="text-gray-400 hover:text-gray-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#222222]">Choose Shoot Time Slot</label>
              <div className="space-y-2">
                {selectedLocationModal.availableSlots.map(slot => (
                  <label key={slot} className="flex items-center gap-2 p-2.5 rounded-xl border border-gray-200 text-xs cursor-pointer hover:bg-gray-50">
                    <input 
                      type="radio" 
                      name="slot" 
                      checked={selectedSlot === slot} 
                      onChange={() => setSelectedSlot(slot)} 
                      className="accent-[#721C3B]"
                    />
                    <span className="font-semibold text-gray-800">{slot}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Combine with Additional Services */}
            <div className="space-y-3 pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#222222]">Combine with Verified Crew (Optional)</span>
                <span className="text-[10px] text-gray-400">Bring your own or bundle</span>
              </div>

              <label className="flex items-center justify-between p-3 rounded-xl border border-gray-200 text-xs cursor-pointer hover:bg-gray-50">
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    checked={bundlePhotographer} 
                    onChange={(e) => setBundlePhotographer(e.target.checked)} 
                    className="accent-[#721C3B]"
                  />
                  <span>Add Lead Candid Photographer (+₹12,000)</span>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl border border-gray-200 text-xs cursor-pointer hover:bg-gray-50">
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    checked={bundleMakeup} 
                    onChange={(e) => setBundleMakeup(e.target.checked)} 
                    className="accent-[#721C3B]"
                  />
                  <span>Add On-Location Makeup & Hair Stylist (+₹5,000)</span>
                </div>
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl border border-gray-200 text-xs cursor-pointer hover:bg-gray-50">
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    checked={bundleCostumes} 
                    onChange={(e) => setBundleCostumes(e.target.checked)} 
                    className="accent-[#721C3B]"
                  />
                  <span>Add Western Gown & Tuxedo Wardrobe Rental (+₹4,000)</span>
                </div>
              </label>
            </div>

            {/* Inclusions & Safety */}
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-emerald-800">
                <ShieldCheck className="w-4 h-4" /> Photography Access Permit & Safety Clearance
              </div>
              <p>Includes official entry permit for up to {selectedLocationModal.maxCrewCapacity} crew members. Clean changing room and washroom facilities active.</p>
            </div>

            {/* Total Calculation & CTA */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-semibold">Total Location Fee</span>
                <div className="font-playfair text-2xl font-bold text-[#721C3B]">
                  ₹{(
                    selectedLocationModal.fullDayPrice + 
                    (bundlePhotographer ? 12000 : 0) + 
                    (bundleMakeup ? 5000 : 0) + 
                    (bundleCostumes ? 4000 : 0)
                  ).toLocaleString('en-IN')}
                </div>
              </div>

              <button 
                onClick={handleConfirmLocationBooking}
                className="px-6 py-3 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F]"
              >
                Confirm Location Reservation
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
