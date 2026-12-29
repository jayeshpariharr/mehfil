import React, { useState } from 'react';
import { 
  Star, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Search, 
  Clock, 
  Calendar, 
  SlidersHorizontal,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Briefcase
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { Vendor } from '../../types';

export const VendorDirectory: React.FC = () => {
  const { vendors, setActiveView, setSelectedCity, selectedCity } = useMarketplace();

  const [selectedService, setSelectedService] = useState<string>('all');
  const [vendorSearch, setVendorSearch] = useState<string>('');
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>('all');
  const [selectedVendorModal, setSelectedVendorModal] = useState<Vendor | null>(null);

  const servicesList = [
    'all',
    'Cinematography',
    'Drone Photography',
    'Editorial Photography',
    'Private Pool Villas',
    'Bachelorette Party Decor',
    'Farmhouse Rentals'
  ];

  const filteredVendors = vendors.filter(v => {
    if (selectedCityFilter !== 'all' && v.city.toLowerCase() !== selectedCityFilter.toLowerCase()) return false;
    if (selectedService !== 'all' && !v.servicesOffered.includes(selectedService)) return false;
    if (vendorSearch.trim()) {
      const q = vendorSearch.toLowerCase();
      return v.businessName.toLowerCase().includes(q) || v.name.toLowerCase().includes(q) || v.bio.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D4AF77]/40 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#721C3B]/10 text-[#721C3B] text-xs font-bold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            Verified Vendor Directory (Zomato / Ola Style)
          </div>
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-[#222222]">
            Discover Certified Event Partners
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Every vendor profile showcases verified customer reviews, transparent cancellation records, on-time response metrics, and active KYC licences.
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
            <input 
              type="text"
              placeholder="Search photographer, villa host, DJ..."
              value={vendorSearch}
              onChange={(e) => setVendorSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 text-xs font-semibold focus:outline-none bg-[#FAF8F5]"
            />
          </div>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {servicesList.map(srv => (
            <button
              key={srv}
              onClick={() => setSelectedService(srv)}
              className={`px-3.5 py-1.5 rounded-full capitalize transition-all ${
                selectedService === srv 
                  ? 'bg-[#721C3B] text-white font-bold shadow-sm' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-[#D4AF77]'
              }`}
            >
              {srv === 'all' ? 'All Specializations' : srv}
            </button>
          ))}
        </div>

        <select 
          value={selectedCityFilter}
          onChange={(e) => setSelectedCityFilter(e.target.value)}
          className="text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl px-3 py-1.5"
        >
          <option value="all">All Cities</option>
          <option value="Ahmedabad">Ahmedabad</option>
          <option value="Udaipur">Udaipur</option>
          <option value="Goa">Goa</option>
        </select>
      </div>

      {/* Vendor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredVendors.map(vendor => (
          <div 
            key={vendor.id}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-[#D4AF77]/30 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img 
                    src={vendor.avatar} 
                    alt={vendor.businessName}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#D4AF77] shrink-0" 
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-playfair text-xl font-bold text-[#222222]">
                        {vendor.businessName}
                      </h3>
                      {vendor.verified && (
                        <span className="p-0.5 rounded-full bg-emerald-100 text-emerald-800" title="Verified KYC Partner">
                          <CheckCircle2 className="w-4 h-4 fill-emerald-600 text-white" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{vendor.name} • {vendor.city}</p>
                    {vendor.isSponsored && (
                      <span className="inline-block mt-0.5 px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[9px] font-bold uppercase tracking-wider">
                        Featured Partner
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1 font-bold text-sm text-[#222222] justify-end">
                    <Star className="w-4 h-4 fill-[#D4AF77] text-[#D4AF77]" />
                    <span>{vendor.rating}</span>
                    <span className="text-[11px] text-gray-400 font-normal">({vendor.reviewCount})</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-bold block mt-0.5">
                    {vendor.completedBookingsCount}+ Completed
                  </span>
                </div>
              </div>

              {/* Bio & Services */}
              <p className="text-xs text-gray-600 mt-4 line-clamp-2 leading-relaxed">
                {vendor.bio}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {vendor.servicesOffered.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-gray-100 text-[10px] text-gray-600 font-medium">
                    {s}
                  </span>
                ))}
              </div>

              {/* Performance Metrics: Response time & cancellation */}
              <div className="mt-4 pt-3 border-t border-gray-100 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-xl bg-[#FAF8F5]">
                  <span className="text-[9px] text-gray-400 uppercase font-bold block">Response Time</span>
                  <span className="font-bold text-[#222222]">{vendor.responseTime}</span>
                </div>
                <div className="p-2 rounded-xl bg-[#FAF8F5]">
                  <span className="text-[9px] text-gray-400 uppercase font-bold block">Cancellation</span>
                  <span className="font-bold text-emerald-600">{vendor.cancellationRate}</span>
                </div>
                <div className="p-2 rounded-xl bg-[#FAF8F5]">
                  <span className="text-[9px] text-gray-400 uppercase font-bold block">Experience</span>
                  <span className="font-bold text-[#721C3B]">{vendor.experienceYears} Years</span>
                </div>
              </div>
            </div>

            {/* Price & Action */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-bold block">Starting From</span>
                <span className="font-playfair text-xl font-bold text-[#721C3B]">
                  ₹{vendor.startingPrice.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => setSelectedVendorModal(vendor)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50 text-gray-700"
                >
                  View Ratings Breakdown
                </button>
                <button 
                  onClick={() => setActiveView('pre-wedding')}
                  className="px-4 py-2 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F]"
                >
                  Book Vendor
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Ratings Breakdown Modal (Zomato-Style) */}
      {selectedVendorModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="font-playfair text-xl font-bold text-[#222222]">
                  {selectedVendorModal.businessName}
                </h3>
                <p className="text-xs text-gray-500">Comprehensive Category Performance Ratings</p>
              </div>
              <button onClick={() => setSelectedVendorModal(null)} className="font-bold text-gray-400">✕</button>
            </div>

            {/* Ratings Sliders */}
            <div className="space-y-3 text-xs">
              {[
                { label: 'Service Quality', val: selectedVendorModal.categoryRatings.serviceQuality },
                { label: 'Professionalism', val: selectedVendorModal.categoryRatings.professionalism },
                { label: 'Punctuality & Timeliness', val: selectedVendorModal.categoryRatings.punctuality },
                { label: 'Value for Money', val: selectedVendorModal.categoryRatings.valueForMoney },
                { label: 'Communication', val: selectedVendorModal.categoryRatings.communication },
                { label: 'Safety Protocols & Care', val: selectedVendorModal.categoryRatings.safety },
                { label: 'Post-Event Delivery Experience', val: selectedVendorModal.categoryRatings.deliveryExperience }
              ].map(item => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between font-semibold text-gray-700">
                    <span>{item.label}</span>
                    <span className="font-bold text-[#721C3B]">{item.val} / 5.0</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full bg-[#721C3B] rounded-full" style={{ width: `${(item.val / 5) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* KYC Transparency */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-gray-100 text-[11px] text-gray-600 space-y-1">
              <span className="font-bold text-[#222222] block">Verified Compliance Records:</span>
              <p>• GST Identification: {selectedVendorModal.kycDocuments.gstNumber}</p>
              <p>• Trade Registration: {selectedVendorModal.kycDocuments.tradeLicense}</p>
              <p>• Commercial Liability Insurance: {selectedVendorModal.kycDocuments.insurancePolicy}</p>
            </div>

            <button 
              onClick={() => setSelectedVendorModal(null)}
              className="w-full py-2.5 rounded-xl bg-[#721C3B] text-white text-xs font-bold"
            >
              Close Ratings
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
