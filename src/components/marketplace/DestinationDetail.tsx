import React, { useState } from 'react';
import { 
  MapPin, ShieldAlert, CheckCircle2, AlertTriangle, ArrowLeft, Calendar, 
  Sparkles, Camera, Compass, PhoneCall, Mail, ChevronRight, Filter, Search
} from 'lucide-react';
import { ALL_50_DESTINATIONS } from '../../data/phase3Data';
import { Destination } from '../../types';

interface DestinationDetailProps {
  initialDestinationId?: string;
  onBack?: () => void;
  onNavigateToBooking?: (category: string, destination: string) => void;
}

export const DestinationDetail: React.FC<DestinationDetailProps> = ({
  initialDestinationId = 'dest-udaipur',
  onBack,
  onNavigateToBooking
}) => {
  const [selectedDestId, setSelectedDestId] = useState<string>(initialDestinationId);
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentDest = ALL_50_DESTINATIONS.find(d => d.id === selectedDestId) || ALL_50_DESTINATIONS[0];

  const filteredDestinations = ALL_50_DESTINATIONS.filter(d => {
    const matchesRegion = regionFilter === 'all' || d.region === regionFilter;
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          d.stateOrCountry.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const getStatusBadge = (status: Destination['status']) => {
    switch (status) {
      case 'active':
        return <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> High Availability</span>;
      case 'limited_availability':
        return <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5" /> Limited Availability</span>;
      case 'on_request':
        return <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full flex items-center gap-1.5"><Compass className="w-3.5 h-3.5" /> Curated On-Request</span>;
      case 'coming_soon':
        return <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-bold rounded-full flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> Coming Soon / Sourcing Open</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Bar & Back */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#721C3B] hover:text-[#5A162F] transition-all bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Marketplace
          </button>

          <div className="text-xs text-gray-500 font-medium">
            Exploring Destination <span className="font-bold text-[#222222]">{currentDest.name}</span> ({ALL_50_DESTINATIONS.indexOf(currentDest) + 1} of 50 Destinations)
          </div>
        </div>

        {/* Hero Banner for Selected Destination */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-10 h-[380px] sm:h-[440px]">
          <img 
            src={currentDest.imageUrl} 
            alt={currentDest.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-12 text-white">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              {getStatusBadge(currentDest.status)}
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full uppercase tracking-wider">
                {currentDest.region} Region
              </span>
              <span className="text-xs text-gray-300">
                {currentDest.stateOrCountry}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif font-bold mb-3 drop-shadow-md">
              {currentDest.name}
            </h1>
            <p className="text-gray-200 text-sm sm:text-base max-w-3xl line-clamp-2 sm:line-clamp-none drop-shadow">
              {currentDest.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-8 mt-6 pt-6 border-t border-white/20 text-xs sm:text-sm">
              <div>
                <span className="text-gray-300 block text-[11px] uppercase tracking-wider">Starting Price</span>
                <span className="text-lg font-bold text-[#D4AF77]">₹{currentDest.startingPrice.toLocaleString('en-IN')}</span>
              </div>
              <div>
                <span className="text-gray-300 block text-[11px] uppercase tracking-wider">Best Season</span>
                <span className="font-semibold">{currentDest.bestSeason}</span>
              </div>
              <div>
                <span className="text-gray-300 block text-[11px] uppercase tracking-wider">Verified Crew Vendors</span>
                <span className="font-semibold">{currentDest.activeVendorsCount} Certified Vendors</span>
              </div>
              <div>
                <span className="text-gray-300 block text-[11px] uppercase tracking-wider">Curated Experiences</span>
                <span className="font-semibold">{currentDest.activePackagesCount} Packages</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Local Regulations, Permitting & Inclusions */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Legal & Regulatory Compliance Card */}
            <div className="bg-white rounded-2xl border border-[#EBE5DF] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-[#721C3B] uppercase tracking-wider mb-2">
                <ShieldAlert className="w-4 h-4 text-amber-600" /> Jurisdictional Legal & Safety Brief
              </div>
              <h2 className="text-xl font-bold font-serif text-[#222222] mb-3">
                Local Regulatory Guidelines for {currentDest.name}
              </h2>
              <p className="text-xs text-gray-600 mb-6">
                Mehfil actively verifies all regional permits, drone airspace clearances, alcohol state laws, and archaeological shoot permissions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-gray-200">
                  <div className="font-bold text-xs text-[#222222] mb-1">Regional Legal Protocol</div>
                  <p className="text-xs text-gray-600">{currentDest.legalRestrictions}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-gray-200">
                  <div className="font-bold text-xs text-[#222222] mb-1">Alcohol & Social Compliance</div>
                  <div className="text-xs">
                    {currentDest.alcoholPolicy === 'strictly_prohibited' ? (
                      <span className="font-semibold text-rose-700">Strictly Alcohol-Free State Law (Gujarat Prohibition). No alcohol served.</span>
                    ) : currentDest.alcoholPolicy === 'permit_only' ? (
                      <span className="font-semibold text-amber-700">Restricted Zone / SEZ Permit Required (e.g. GIFT City rules).</span>
                    ) : (
                      <span className="font-semibold text-emerald-700">Licensed Vendors Only. State excise compliant venues.</span>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-gray-200">
                  <div className="font-bold text-xs text-[#222222] mb-1">Drone Regulations</div>
                  <div className="text-xs text-gray-600">
                    {currentDest.dronePermitRequired 
                      ? 'Digital Sky DGCA Permit & Yellow/Red Zone police clearance required. Handled by our registered pilot.'
                      : 'Green zone standard micro-drone operations permitted with location manager signoff.'}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-gray-200">
                  <div className="font-bold text-xs text-[#222222] mb-1">Recommended Duration</div>
                  <div className="text-xs text-gray-600">
                    Standard execution requires 1 to 3 days depending on shoot locations and itinerary pace.
                  </div>
                </div>
              </div>
            </div>

            {/* Empty State / Limited State Handler */}
            {currentDest.activePackagesCount === 0 || currentDest.status === 'on_request' || currentDest.status === 'coming_soon' ? (
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-800 flex items-center justify-center shrink-0">
                    <Compass className="w-6 h-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold font-serif text-amber-950">
                      Bespoke Experience Sourcing in {currentDest.name}
                    </h3>
                    <p className="text-xs text-amber-900 leading-relaxed">
                      While standard instant packages for {currentDest.name} are currently fully booked or curated exclusively on-demand, our destination concierge team operates active verified vendor networks across {currentDest.stateOrCountry}.
                    </p>
                    <div className="p-4 rounded-xl bg-white/80 border border-amber-200 text-xs text-gray-800 space-y-2">
                      <div className="font-bold text-[#721C3B]">Intelligent Nearby Alternative Destinations:</div>
                      <div className="flex flex-wrap gap-2">
                        {ALL_50_DESTINATIONS.filter(d => d.region === currentDest.region && d.id !== currentDest.id && d.status === 'active').slice(0, 3).map(alt => (
                          <button
                            key={alt.id}
                            onClick={() => setSelectedDestId(alt.id)}
                            className="px-3 py-1 bg-white border border-gray-300 rounded-lg text-xs font-semibold hover:border-[#721C3B] hover:text-[#721C3B] transition-all"
                          >
                            Explore {alt.name} ({alt.activePackagesCount} Packages)
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#EBE5DF] p-6 sm:p-8 shadow-sm">
                <h3 className="text-lg font-bold font-serif text-[#222222] mb-4">
                  Popular Categories Available in {currentDest.name}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button 
                    onClick={() => onNavigateToBooking && onNavigateToBooking('pre-wedding', currentDest.name)}
                    className="p-4 rounded-xl border border-gray-200 hover:border-[#721C3B] bg-[#FAF8F5] text-left transition-all group"
                  >
                    <Camera className="w-5 h-5 text-[#721C3B] mb-2 group-hover:scale-110 transition-transform" />
                    <div className="font-bold text-xs text-[#222222]">Pre-Wedding Shoots</div>
                    <div className="text-[11px] text-gray-500 mt-1">Starting ₹{currentDest.startingPrice.toLocaleString('en-IN')}</div>
                  </button>

                  <button 
                    onClick={() => onNavigateToBooking && onNavigateToBooking('bachelor', currentDest.name)}
                    className="p-4 rounded-xl border border-gray-200 hover:border-[#721C3B] bg-[#FAF8F5] text-left transition-all group"
                  >
                    <Sparkles className="w-5 h-5 text-[#721C3B] mb-2 group-hover:scale-110 transition-transform" />
                    <div className="font-bold text-xs text-[#222222]">Bachelor Parties</div>
                    <div className="text-[11px] text-gray-500 mt-1">Villas, Cruises & DJs</div>
                  </button>

                  <button 
                    onClick={() => onNavigateToBooking && onNavigateToBooking('trips', currentDest.name)}
                    className="p-4 rounded-xl border border-gray-200 hover:border-[#721C3B] bg-[#FAF8F5] text-left transition-all group"
                  >
                    <Compass className="w-5 h-5 text-[#721C3B] mb-2 group-hover:scale-110 transition-transform" />
                    <div className="font-bold text-xs text-[#222222]">Multi-City Trips</div>
                    <div className="text-[11px] text-gray-500 mt-1">Custom Expeditions</div>
                  </button>
                </div>
              </div>
            )}

            {/* Quick Sourcing Request Form */}
            <div className="bg-white rounded-2xl border border-[#EBE5DF] p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg font-bold font-serif text-[#222222] mb-1">
                Custom Concierge Enquiry for {currentDest.name}
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                Need a private heritage haveli, luxury catamaran, or personalized celebrity crew? Submit your exact dates and requirements.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Your Full Name</label>
                  <input type="text" placeholder="e.g. Priya Sharma" className="w-full border border-gray-300 rounded-xl p-2.5" />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Contact Phone</label>
                  <input type="tel" placeholder="+91 98765 43210" className="w-full border border-gray-300 rounded-xl p-2.5" />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Tentative Travel Month / Dates</label>
                  <input type="text" placeholder="e.g. November 2026" className="w-full border border-gray-300 rounded-xl p-2.5" />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Estimated Budget (₹)</label>
                  <input type="text" placeholder="e.g. ₹1,50,000" className="w-full border border-gray-300 rounded-xl p-2.5" />
                </div>
              </div>

              <button 
                onClick={() => alert(`Enquiry for ${currentDest.name} submitted! Our destination lead will call within 4 hours.`)}
                className="mt-6 w-full py-3 rounded-xl bg-[#721C3B] text-white font-bold text-xs hover:bg-[#5A162F] transition-all shadow-md"
              >
                Send Direct Sourcing Request to Concierge
              </button>
            </div>
          </div>

          {/* Right Column: Browse Other Destinations in the 50-City Network */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#EBE5DF] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif font-bold text-base text-[#222222]">50-Destination Network</h3>
                <span className="text-[11px] font-bold text-[#721C3B] bg-[#721C3B]/10 px-2 py-0.5 rounded-full">
                  {filteredDestinations.length} Cities
                </span>
              </div>

              {/* Search & Region Filters */}
              <div className="space-y-3 mb-4">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search city, state or country..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl bg-[#FAF8F5] focus:outline-none focus:ring-1 focus:ring-[#721C3B]"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {['all', 'Gujarat', 'Rajasthan', 'Goa', 'North', 'South', 'International'].map((reg) => (
                    <button
                      key={reg}
                      onClick={() => setRegionFilter(reg)}
                      className={`text-[10px] font-bold px-2 py-1 rounded-md transition-all ${
                        regionFilter === reg 
                          ? 'bg-[#721C3B] text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {reg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable Destinations List */}
              <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
                {filteredDestinations.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => {
                      setSelectedDestId(d.id);
                      window.scrollTo({ top: 120, behavior: 'smooth' });
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between ${
                      d.id === selectedDestId
                        ? 'border-[#721C3B] bg-[#721C3B]/5 ring-1 ring-[#721C3B]'
                        : 'border-gray-100 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={d.imageUrl} alt={d.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <div className="font-bold text-xs text-[#222222]">{d.name}</div>
                        <div className="text-[10px] text-gray-500">{d.stateOrCountry} • {d.region}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-bold text-[#721C3B]">₹{d.startingPrice.toLocaleString('en-IN')}</div>
                      <div className="text-[9px] text-gray-400 capitalize">{d.status.replace('_', ' ')}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Emergency Line Card */}
            <div className="bg-[#FAF8F5] border border-[#EBE5DF] rounded-2xl p-6 text-xs space-y-3">
              <div className="font-bold text-[#222222] font-serif flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-600" /> Need Help Choosing a Location?
              </div>
              <p className="text-gray-600 leading-relaxed">
                Our local location managers are stationed across Ahmedabad, Udaipur, Jaipur, Goa, and Mumbai to assist with spot visits and drone clearances.
              </p>
              <div className="font-bold text-emerald-800 pt-1">
                Call +91 98250 88219 (Toll-Free Helpline)
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
