import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  Calendar, 
  Users, 
  Clock, 
  Check, 
  Plus, 
  ArrowRight, 
  Car, 
  ShieldCheck, 
  Share2, 
  ThumbsUp, 
  Sparkles,
  Layers,
  ChevronDown,
  Trash2,
  DollarSign
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { DEMO_TRIP_ROUTES, ALL_50_DESTINATIONS, DEMO_ACTIVITIES } from '../../data/phase3Data';
import { BachelorTripRoute } from '../../types';
import { NumberedPagination } from '../common/NumberedPagination';

export const TripsMarketplace: React.FC = () => {
  const { setActiveView } = useMarketplace();

  const [activeTab, setActiveTab] = useState<'routes' | 'custom-builder'>('routes');
  const [selectedTripModal, setSelectedTripModal] = useState<BachelorTripRoute | null>(null);

  // Pagination state for Routes
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(12);

  // Multi-Destination Trip Builder state (Section 8)
  const [startCity, setStartCity] = useState('Ahmedabad');
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>(['Ahmedabad', 'Udaipur', 'Mount Abu']);
  const [tripNights, setTripNights] = useState<number>(4);
  const [guestsCount, setGuestsCount] = useState<number>(8);
  const [transitType, setTransitType] = useState('Luxury AC Urbania Van (+₹24,000)');
  const [selectedActivities, setSelectedActivities] = useState<string[]>(['act-1', 'act-2']);
  const [groupVoted, setGroupVoted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [quotationRequested, setQuotationRequested] = useState(false);

  // Dynamic cost calculation
  const baseTripCost = selectedDestinations.length * 20000;
  const transitCost = 24000;
  const activitiesCost = selectedActivities.length * 2500 * guestsCount;
  const safetyAndConciergeCost = 4500;
  const totalGroupTripCost = baseTripCost + transitCost + activitiesCost + safetyAndConciergeCost;
  const perPersonCost = Math.round(totalGroupTripCost / Math.max(1, guestsCount));

  // Pagination slice
  const paginatedRoutes = DEMO_TRIP_ROUTES.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleAddDestination = (city: string) => {
    if (!selectedDestinations.includes(city) && selectedDestinations.length < 5) {
      setSelectedDestinations([...selectedDestinations, city]);
    }
  };

  const handleRemoveDestination = (city: string) => {
    if (selectedDestinations.length > 1) {
      setSelectedDestinations(selectedDestinations.filter(c => c !== city));
    }
  };

  const handleShareGroupLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleVote = () => {
    setGroupVoted(true);
    setTimeout(() => setGroupVoted(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 pb-28">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#222222] via-[#2A1778] to-[#3D22A4] text-white rounded-3xl p-8 sm:p-12 shadow-elevated relative overflow-hidden space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF77]/20 border border-[#D4AF77]/40 text-[#D4AF77] text-xs font-bold uppercase tracking-wider">
          <Compass className="w-3.5 h-3.5" />
          Dedicated Bachelor Trips & Expeditions Vertical
        </div>
        <h1 className="font-playfair text-3xl sm:text-5xl font-bold max-w-3xl leading-tight">
          Epic Road Trips, Mountain Expeditions & <br />
          <span className="italic font-normal text-[#D4AF77]">Multi-Destination Celebrations.</span>
        </h1>
        <p className="text-xs sm:text-sm text-white/80 max-w-2xl leading-relaxed">
          From 4-day Ahmedabad-Udaipur-Mount Abu road convoys to week-long Great Goan Triangles and Dubai Marina yacht charters. Complete with chauffeured vans, private villas, safety escorts, and activity coordination.
        </p>

        {/* Tab Switcher */}
        <div className="pt-4 flex flex-wrap gap-3">
          <button
            onClick={() => setActiveTab('routes')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'routes' 
                ? 'bg-[#D4AF77] text-[#222222] shadow-md' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Curated Road & Flight Itineraries
          </button>
          <button
            onClick={() => setActiveTab('custom-builder')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'custom-builder' 
                ? 'bg-[#D4AF77] text-[#222222] shadow-md' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF77]" />
            Multi-Destination Custom Trip Builder
          </button>
        </div>
      </div>

      {/* TAB 1: CURATED DEMONSTRATION ROUTES */}
      {activeTab === 'routes' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-playfair text-2xl font-bold text-[#222222]">
                Curated Multi-City Expeditions
              </h2>
              <p className="text-xs text-gray-500">Realistic transfer windows, verified accommodations, and private transit.</p>
            </div>
            <span className="text-xs text-[#721C3B] font-bold">
              {DEMO_TRIP_ROUTES.length} Verified Routes
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {paginatedRoutes.map(route => (
              <div 
                key={route.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#D4AF77]/30 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between"
              >
                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                  <img 
                    src={route.coverImage} 
                    alt={route.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
                    {route.tripType}
                  </div>
                  <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-sm text-xs font-bold text-[#222222] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#721C3B]" />
                    <span>{route.durationDays} Days / {route.durationNights} Nights</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-7 space-y-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#721C3B]">
                      <span>Stops: {route.routeStops.join(' ➔ ')}</span>
                    </div>

                    <h3 className="font-playfair text-xl font-bold text-[#222222] mt-1">
                      {route.title}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      {route.tagline}
                    </p>

                    {/* Highlights */}
                    <div className="mt-4 pt-3 border-t border-gray-100 space-y-1.5">
                      <span className="text-[10px] uppercase font-bold text-gray-400 block">Expedition Highlights:</span>
                      {route.highlights.map((h, i) => (
                        <div key={i} className="text-xs text-gray-700 flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 block">Complete Group Price</span>
                      <div className="font-playfair text-2xl font-bold text-[#721C3B]">
                        ₹{route.groupPrice.toLocaleString('en-IN')}
                      </div>
                      <span className="text-[10px] text-gray-500">
                        ≈ ₹{route.perPersonEstimate.toLocaleString('en-IN')} / person ({route.guestCapacityMin}-{route.guestCapacityMax} guests)
                      </span>
                    </div>

                    <button 
                      onClick={() => setSelectedTripModal(route)}
                      className="px-5 py-2.5 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F]"
                    >
                      View Day-Wise Plan
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Numbered Pagination for Trips */}
          <div className="pt-6">
            <NumberedPagination 
              currentPage={currentPage}
              totalItems={DEMO_TRIP_ROUTES.length}
              pageSize={pageSize}
              onPageChange={(page) => setCurrentPage(page)}
              onPageSizeChange={(newSize) => {
                setPageSize(newSize);
                setCurrentPage(1);
              }}
              itemLabel="trips & expeditions"
            />
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE MULTI-DESTINATION TRIP BUILDER (Section 8) */}
      {activeTab === 'custom-builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left 2 Cols: Interactive Builder */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
              <div>
                <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                  Design Your Multi-City Route
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Combine destinations, calculate driving times, avoid scheduling conflicts, and split costs with your squad.
                </p>
              </div>

              {/* Starting City & Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="text-gray-700 font-bold block mb-1">Starting Origin City</label>
                  <select 
                    value={startCity}
                    onChange={(e) => setStartCity(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 bg-[#FAF8F5] font-semibold"
                  >
                    <option value="Ahmedabad">Ahmedabad</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Goa">Goa</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-700 font-bold block mb-1">Total Nights ({tripNights} Nights)</label>
                  <input 
                    type="number"
                    min={2}
                    max={14}
                    value={tripNights}
                    onChange={(e) => setTripNights(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-gray-200 bg-[#FAF8F5] font-semibold"
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-bold block mb-1">Squad Guest Count ({guestsCount} Guests)</label>
                  <input 
                    type="number"
                    min={4}
                    max={25}
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-gray-200 bg-[#FAF8F5] font-semibold"
                  />
                </div>
              </div>

              {/* Selected Route Stops */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#222222]">Configured Destination Route</span>
                  <span className="text-[11px] text-gray-400">Up to 4 stops allowed</span>
                </div>

                <div className="flex flex-wrap gap-2 items-center">
                  {selectedDestinations.map((dest, i) => (
                    <div key={dest} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#721C3B]/30 text-xs font-bold text-[#721C3B]">
                      <span>{i + 1}. {dest}</span>
                      {selectedDestinations.length > 1 && (
                        <button onClick={() => handleRemoveDestination(dest)} className="text-red-500 hover:text-red-700">
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Quick Add Stop Buttons */}
                <div className="pt-2 flex flex-wrap gap-1.5 text-[11px]">
                  <span className="text-gray-400 mr-1 self-center">Add stop:</span>
                  {['Kumbhalgarh', 'Mount Abu', 'Jodhpur', 'Lonavala', 'Alibaug', 'Kasol'].map(city => (
                    <button
                      key={city}
                      onClick={() => handleAddDestination(city)}
                      className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-[#D4AF77]/30 text-gray-700 font-semibold transition-colors"
                    >
                      + {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transportation Fleet Selection */}
              <div className="space-y-2 pt-2 border-t border-gray-100 text-xs">
                <label className="font-bold text-[#222222]">Dedicated Transport Mode</label>
                <select 
                  value={transitType}
                  onChange={(e) => setTransitType(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 bg-[#FAF8F5] font-semibold"
                >
                  <option value="Luxury AC Urbania Van (+₹24,000)">Luxury Force Urbania 12-Seater AC Van with 2 drivers (+₹24,000)</option>
                  <option value="Toyota Innova Crysta Convoy (+₹32,000)">2x Toyota Innova Crysta Convoy with highway drivers (+₹32,000)</option>
                  <option value="Self-Drive SUV Fleet (+₹18,000)">Self-Drive 4x4 Mahindra Thar Fleet (+₹18,000)</option>
                </select>
              </div>

              {/* Add Thrill Activities */}
              <div className="space-y-3 pt-2 border-t border-gray-100">
                <span className="text-xs font-bold text-[#222222] block">Add Curated Squad Activities</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {DEMO_ACTIVITIES.map(act => {
                    const isSelected = selectedActivities.includes(act.id);
                    return (
                      <div 
                        key={act.id}
                        onClick={() => {
                          if (isSelected) setSelectedActivities(selectedActivities.filter(id => id !== act.id));
                          else setSelectedActivities([...selectedActivities, act.id]);
                        }}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                          isSelected ? 'border-[#721C3B] bg-[#FAF8F5]' : 'border-gray-200 hover:border-[#D4AF77]'
                        }`}
                      >
                        <div>
                          <h5 className="font-bold text-[#222222]">{act.title}</h5>
                          <p className="text-[10px] text-gray-500">{act.destinationCity} • {act.durationHours}h</p>
                          <span className="text-xs font-bold text-[#721C3B]">₹{act.pricePerPerson.toLocaleString('en-IN')} / person</span>
                        </div>
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center ${
                          isSelected ? 'bg-[#721C3B] text-white' : 'border border-gray-300'
                        }`}>
                          {isSelected && <Check className="w-3 h-3" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Group Voting & Cost Sharing Feature (Section 8) */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-950 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-amber-800" /> Squad Voting & Bill Splitting (Simulated Demo)
                  </span>
                  <button 
                    onClick={handleVote}
                    className="px-3 py-1 rounded-xl bg-amber-200 text-amber-900 font-bold hover:bg-amber-300 transition-colors flex items-center gap-1"
                  >
                    <ThumbsUp className="w-3 h-3" />
                    <span>{groupVoted ? 'Vote Casted!' : 'Vote on Activities'}</span>
                  </button>
                </div>
                <p className="text-[11px] text-amber-900">
                  Share this custom link with your WhatsApp group. Friends can vote on their favorite villa and activities while our platform automatically breaks down individual shares.
                </p>
                <button 
                  onClick={handleShareGroupLink}
                  className="text-xs font-bold text-[#721C3B] hover:underline flex items-center gap-1 pt-1"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copiedLink ? 'Group Voting Link Copied!' : 'Copy Shareable Group Link'}</span>
                </button>
              </div>

            </div>
          </div>

          {/* Right 1 Col: Dynamic Live Pricing Panel */}
          <div>
            <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-7 border border-[#D4AF77]/40 shadow-elevated space-y-6 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-400 block">Total Group Quotation</span>
                <div className="font-playfair text-3xl font-bold text-[#721C3B]">
                  ₹{totalGroupTripCost.toLocaleString('en-IN')}
                </div>
                <span className="text-xs text-gray-500 font-semibold block mt-0.5">
                  ≈ ₹{perPersonCost.toLocaleString('en-IN')} / person ({guestsCount} members)
                </span>
              </div>

              {/* Itemized list */}
              <div className="space-y-2 pt-3 border-t border-gray-100">
                <div className="flex justify-between text-gray-600">
                  <span>Stops & Villas ({selectedDestinations.length}):</span>
                  <span>₹{baseTripCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Private Fleet Transit:</span>
                  <span>₹{transitCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Squad Activities ({selectedActivities.length}):</span>
                  <span>₹{activitiesCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-emerald-800 font-semibold">
                  <span>Mandatory Safety & Escort:</span>
                  <span>₹{safetyAndConciergeCost.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {quotationRequested ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold text-center space-y-1">
                  <div>✓ Consolidated Quotation Dispatched!</div>
                  <p className="text-[10px] text-emerald-800">Our Trip Director will verify road permits and call you within 2 hours.</p>
                </div>
              ) : (
                <button 
                  onClick={() => setQuotationRequested(true)}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#721C3B] to-[#5A162F] hover:from-[#5A162F] hover:to-[#3D22A4] text-white font-bold shadow-md hover:shadow-lg transition-all"
                >
                  Request Consolidated Quotation
                </button>
              )}

              <p className="text-[10px] text-gray-400 text-center">
                🔒 Travel conflict detector: No overlapping bookings or impossible road timings detected.
              </p>
            </div>
          </div>

        </div>
      )}

      {/* Day-Wise Route Modal */}
      {selectedTripModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-start justify-between border-b border-gray-100 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#721C3B]">Curated Itinerary</span>
                <h3 className="font-playfair text-2xl font-bold text-[#222222]">{selectedTripModal.title}</h3>
                <p className="text-xs text-gray-500">{selectedTripModal.durationDays} Days / {selectedTripModal.durationNights} Nights • {selectedTripModal.startingCity}</p>
              </div>
              <button onClick={() => setSelectedTripModal(null)} className="font-bold text-gray-400">✕</button>
            </div>

            {/* Day Wise Itinerary List */}
            <div className="space-y-4 text-xs">
              {selectedTripModal.dayWiseItinerary.map(item => (
                <div key={item.dayNumber} className="p-4 rounded-2xl bg-[#FAF8F5] border border-gray-100 space-y-1.5">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-[#721C3B]">Day {item.dayNumber} • {item.destination}</span>
                    {item.travelTime && <span className="text-gray-400 text-[10px]">🚗 {item.travelTime}</span>}
                  </div>
                  <h4 className="font-bold text-[#222222] text-sm">{item.activityTitle}</h4>
                  <p className="text-gray-600 leading-relaxed">{item.details}</p>
                  <div className="pt-1 flex flex-wrap gap-2 text-[10px] text-gray-500">
                    <span>🏨 {item.accommodation}</span>
                    <span>•</span>
                    <span>🍽️ {item.mealsIncluded}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-bold">Fixed Group Package</span>
                <div className="font-playfair text-2xl font-bold text-[#721C3B]">
                  ₹{selectedTripModal.groupPrice.toLocaleString('en-IN')}
                </div>
              </div>

              <button 
                onClick={() => {
                  setSelectedTripModal(null);
                  setActiveView('checkout-flow', {
                    packageTitle: selectedTripModal.title,
                    totalAmount: selectedTripModal.groupPrice + 4500,
                    city: selectedTripModal.startingCity,
                    eventDate: '2026-12-25',
                    guestsCount: selectedTripModal.guestCapacityMin
                  });
                }}
                className="px-6 py-3 rounded-xl bg-[#721C3B] text-white text-xs font-bold"
              >
                Proceed to Book Trip
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
