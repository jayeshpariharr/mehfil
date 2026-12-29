import React, { useState } from 'react';
import { 
  Heart, 
  Star, 
  MapPin, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Calendar, 
  Users, 
  ChevronRight, 
  Share2,
  Check,
  Lock,
  AlertTriangle,
  FileText,
  Eye,
  EyeOff,
  PhoneCall,
  Camera,
  Film,
  Plane,
  Shirt,
  Compass,
  ArrowLeft,
  DollarSign,
  Utensils,
  Music,
  HelpCircle,
  ShieldAlert
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ExperiencePackage, PackageAddon } from '../../types';

interface PackageDetailsProps {
  packageId: string;
}

export const PackageDetails: React.FC<PackageDetailsProps> = ({ packageId }) => {
  const { 
    packages, 
    toggleWishlist, 
    isInWishlist, 
    setActiveView
  } = useMarketplace();

  const pkg = packages.find(p => p.id === packageId) || packages[0];

  // Booking widget state
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-25');
  const [guestsCount, setGuestsCount] = useState<number>(pkg.guestCapacityMin || 2);
  const [selectedAddons, setSelectedAddons] = useState<PackageAddon[]>([]);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [portfolioConsent, setPortfolioConsent] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'inclusions' | 'schedule' | 'pricing' | 'safety' | 'reviews'>('overview');

  // Toggle addon
  const handleToggleAddon = (addon: PackageAddon) => {
    setSelectedAddons(prev => 
      prev.some(a => a.id === addon.id)
        ? prev.filter(a => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  // Structured calculations
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const basePrice = pkg.price;
  const platformFee = 499;
  const mandatorySafetyFee = pkg.category === 'signature' ? 5000 : 2000;
  
  // Extra guest charge calculation if applicable
  const extraGuests = Math.max(0, guestsCount - (pkg.partySpecs?.includedGuestCount || 2));
  const extraGuestCharges = extraGuests * (pkg.partySpecs?.additionalGuestPrice || 1500);

  const subtotal = basePrice + addonsTotal + extraGuestCharges + mandatorySafetyFee;
  const gstTax = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + platformFee + gstTax;
  const perPersonPrice = Math.round(grandTotal / Math.max(1, guestsCount));

  // Similar packages recommendations
  const similarPackages = packages
    .filter(p => p.category === pkg.category && p.id !== pkg.id)
    .slice(0, 3);

  // Handle Request Booking
  const handleProceedToBooking = () => {
    setActiveView('checkout-flow', {
      packageId: pkg.id,
      eventDate: selectedDate,
      guestsCount,
      selectedAddons,
      basePrice,
      platformFee,
      mandatorySafetyFee,
      extraGuestCharges,
      gstTax,
      totalAmount: grandTotal,
      perPersonAmount: perPersonPrice,
      customerPortfolioConsent: portfolioConsent
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button 
            onClick={() => setActiveView(pkg.category === 'bachelor' ? 'bachelor' : 'pre-wedding')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#721C3B] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Back to {pkg.category === 'bachelor' ? 'Bachelor Parties' : 'Pre-Wedding Catalogue'}
          </button>

          <div className="flex items-center gap-3">
            <button 
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:border-[#721C3B] transition-all shadow-sm"
            >
              <Share2 className="w-3.5 h-3.5 text-[#721C3B]" />
              {copiedLink ? 'Link Copied!' : 'Share Itinerary'}
            </button>
            <button 
              onClick={() => toggleWishlist(pkg.id)}
              className={`p-2 rounded-full border border-gray-200 bg-white hover:border-[#721C3B] transition-all shadow-sm ${
                isInWishlist(pkg.id) ? 'text-[#721C3B]' : 'text-gray-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${isInWishlist(pkg.id) ? 'fill-[#721C3B]' : ''}`} />
            </button>
          </div>
        </div>

        {/* 1. IMAGE GALLERY SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 relative aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden shadow-lg bg-gray-100">
            <img 
              src={pkg.gallery[activeGalleryIndex] || pkg.coverImage} 
              alt={pkg.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute bottom-4 left-4 flex gap-2">
              <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF77]" /> {pkg.location} • {pkg.specificLocation}
              </span>
              {pkg.customerSegment && (
                <span className="px-3 py-1 rounded-full bg-[#721C3B]/90 backdrop-blur-md text-white text-xs font-bold">
                  {pkg.customerSegment} Tier
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {(pkg.gallery.length > 1 ? pkg.gallery : [pkg.coverImage, pkg.coverImage]).slice(0, 2).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveGalleryIndex(idx)}
                className={`relative aspect-[16/10] rounded-2xl overflow-hidden border-2 transition-all ${
                  activeGalleryIndex === idx ? 'border-[#721C3B] ring-2 ring-[#721C3B]/30' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Gallery thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Sticky Sub-Navigation Bar */}
        <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200 p-2 shadow-sm flex items-center gap-1 sm:gap-2 overflow-x-auto text-xs font-bold">
          {[
            { id: 'overview', label: 'Overview & Highlights' },
            { id: 'inclusions', label: 'Detailed Inclusions & Exclusions' },
            { id: 'schedule', label: 'Schedule & Itinerary' },
            { id: 'pricing', label: 'Price Breakdown' },
            { id: 'safety', label: 'Safety & DGCA Compliance' },
            { id: 'reviews', label: `Reviews (${pkg.reviewCount})` }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all ${
                activeTab === tab.id 
                  ? 'bg-[#721C3B] text-white shadow-xs' 
                  : 'text-gray-600 hover:text-[#721C3B] hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Content Layout: Left Details (2 Cols) + Right Sticky Booking Box (1 Col) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          <div className="lg:col-span-2 space-y-8">
            
            {/* 2. PACKAGE OVERVIEW & HEADER */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#721C3B]/10 text-[#721C3B] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF77]" />
                  {pkg.subTier || 'Curated Experience'}
                </div>
                <div className="flex items-center gap-1 text-sm font-bold text-[#222222]">
                  <Star className="w-4 h-4 fill-[#D4AF77] text-[#D4AF77]" />
                  <span>{pkg.rating}</span>
                  <span className="text-xs text-gray-400">({pkg.reviewCount} verified reviews)</span>
                </div>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#222222]">
                {pkg.title}
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed">
                {pkg.tagline}
              </p>

              {/* Verified Vendor Card */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={pkg.vendorAvatar} alt={pkg.vendorName} className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF77]/40" />
                  <div>
                    <div className="font-serif font-bold text-sm text-[#222222] flex items-center gap-1.5">
                      {pkg.vendorName}
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-xs text-gray-400">Verified Professional Studio • Stationed in {pkg.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">Response Time</span>
                  <span className="text-xs font-semibold text-emerald-700">&lt; 30 mins</span>
                </div>
              </div>
            </div>

            {/* 3. KEY HIGHLIGHTS & DELIVERABLES METRICS */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#222222]">
                Transparent Service Deliverables
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-gray-200 text-center">
                  <Clock className="w-5 h-5 text-[#721C3B] mx-auto mb-1" />
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">Shoot Duration</span>
                  <span className="font-bold text-sm text-[#222222]">{pkg.durationHours ? `${pkg.durationHours} Hours` : `${pkg.durationDays} Days`}</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-gray-200 text-center">
                  <Camera className="w-5 h-5 text-[#721C3B] mx-auto mb-1" />
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">Edited Stills</span>
                  <span className="font-bold text-sm text-[#222222]">
                    {pkg.preWeddingSpecs?.editedPhotosCount || pkg.deliverableQuantities?.retouchedPhotos || 40} Photos
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-gray-200 text-center">
                  <Film className="w-5 h-5 text-[#721C3B] mx-auto mb-1" />
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">Video & Reels</span>
                  <span className="font-bold text-sm text-[#222222]">
                    {pkg.preWeddingSpecs?.reelsCount ? `${pkg.preWeddingSpecs.reelsCount} Vertical Reels` : 'Highlight Reel'}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-gray-200 text-center">
                  <Plane className="w-5 h-5 text-[#721C3B] mx-auto mb-1" />
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">Drone Filming</span>
                  <span className="font-bold text-xs text-[#222222]">
                    {pkg.hasDrone ? 'DGCA Certified 4K' : 'Available Add-on'}
                  </span>
                </div>
              </div>
            </div>

            {/* 4. COMPLETE STRUCTURED INCLUSIONS & EXCLUSIONS */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#222222]">
                Detailed Inclusions & Exclusions Checklist
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Inclusions */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> What's Included for Advertised Price
                  </h4>
                  <ul className="space-y-2 text-xs text-gray-700">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exclusions */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-rose-800 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" /> Transparent Exclusions
                  </h4>
                  <ul className="space-y-2 text-xs text-gray-600">
                    {pkg.exclusions.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-rose-500 font-bold shrink-0">✕</span>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 5. SCHEDULE & DAY-WISE ITINERARY */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#222222]">
                Detailed Schedule & Timeline
              </h3>
              
              <div className="space-y-4">
                {pkg.itinerary.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF8F5] border border-gray-100">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#D4AF77]/40 text-[#721C3B] font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#721C3B] uppercase">{item.time}</div>
                      <div className="font-serif font-bold text-sm text-[#222222] mt-0.5">{item.title}</div>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. TRUST, SAFETY & LEGAL COMPLIANCE */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#721C3B] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Mandatory Compliance & Safety Protocol
              </div>
              <h3 className="font-serif text-xl font-bold text-[#222222]">
                Jurisdictional Legal Governance
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-gray-200">
                  <div className="font-bold text-[#222222] mb-1">State Excise & Alcohol Policy</div>
                  <p className="text-gray-600">{pkg.complianceAssessment.complianceNotes}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-gray-200">
                  <div className="font-bold text-[#222222] mb-1">Mandatory Security Standards</div>
                  <p className="text-gray-600">Assigned {pkg.safetyRiskAssessment.assignedSecurity.agencyName} with emergency medical kit.</p>
                </div>
              </div>
            </div>

            {/* 7. CUSTOMER PRIVACY & PORTFOLIO CONSENT */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#222222]">Customer Image Rights & Privacy</h4>
                  <p className="text-xs text-gray-500">You maintain full authority over whether your photos are shared publicly on social media.</p>
                </div>
                <button
                  onClick={() => setPortfolioConsent(!portfolioConsent)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    portfolioConsent ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {portfolioConsent ? <Eye className="w-4 h-4 text-emerald-600" /> : <EyeOff className="w-4 h-4 text-gray-500" />}
                  {portfolioConsent ? 'Portfolio Display Allowed' : 'Strict Private Confidentiality (NDA)'}
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: STICKY TRANSPARENT PRICING & BOOKING WIDGET */}
          <div className="sticky top-32 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#D4AF77]/40 shadow-xl space-y-5">
              
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-400 block">All-Inclusive Transparent Price</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-serif text-3xl font-bold text-[#721C3B]">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </span>
                  {pkg.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      ₹{pkg.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-500 block mt-1">
                  ~₹{perPersonPrice.toLocaleString('en-IN')} per guest ({guestsCount} attendees)
                </span>
              </div>

              {/* Date & Guests Selector */}
              <div className="space-y-3 pt-4 border-t border-gray-100 text-xs">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Select Shoot / Event Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-300 font-semibold text-gray-800 bg-[#FAF8F5] focus:outline-none focus:border-[#721C3B]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Number of Guests / Entourage</label>
                  <input
                    type="number"
                    min={pkg.guestCapacityMin || 2}
                    max={pkg.guestCapacityMax || 25}
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Math.max(1, Number(e.target.value)))}
                    className="w-full p-2.5 rounded-xl border border-gray-300 font-semibold text-gray-800 bg-[#FAF8F5] focus:outline-none focus:border-[#721C3B]"
                  />
                </div>
              </div>

              {/* Optional Upgrades Checkbox */}
              {pkg.addons && pkg.addons.length > 0 && (
                <div className="pt-3 border-t border-gray-100 space-y-2">
                  <label className="block text-xs font-bold text-gray-700">Optional Upgrades</label>
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {pkg.addons.map((addon) => {
                      const isSelected = selectedAddons.some(a => a.id === addon.id);
                      return (
                        <button
                          key={addon.id}
                          onClick={() => handleToggleAddon(addon)}
                          className={`w-full p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                            isSelected 
                              ? 'border-[#721C3B] bg-[#721C3B]/5 ring-1 ring-[#721C3B]' 
                              : 'border-gray-200 hover:border-gray-300 bg-[#FAF8F5]'
                          }`}
                        >
                          <div>
                            <div className="font-bold text-gray-800">{addon.name}</div>
                            <div className="text-[10px] text-gray-500">{addon.description}</div>
                          </div>
                          <span className="font-bold text-[#721C3B] shrink-0 ml-2">
                            +₹{addon.price.toLocaleString('en-IN')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Live Cost Breakdown */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-gray-200 text-xs space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Base Package:</span>
                  <span className="font-semibold text-gray-800">₹{basePrice.toLocaleString('en-IN')}</span>
                </div>
                {extraGuestCharges > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Extra Guests ({extraGuests}):</span>
                    <span className="font-semibold text-gray-800">+₹{extraGuestCharges.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {addonsTotal > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Selected Upgrades:</span>
                    <span className="font-semibold text-gray-800">+₹{addonsTotal.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Mandatory Security & Medic SLA:</span>
                  <span className="font-semibold text-gray-800">+₹{mandatorySafetyFee.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>GST (18% input credit eligible):</span>
                  <span>+₹{gstTax.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-gray-200 flex justify-between font-bold text-sm text-[#721C3B]">
                  <span>Total Estimated Payable:</span>
                  <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleProceedToBooking}
                className="w-full py-3.5 rounded-xl bg-[#721C3B] text-white font-bold text-xs hover:bg-[#5A162F] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Lock className="w-4 h-4 text-[#D4AF77]" /> Request Booking & Secure Slot
              </button>

              <div className="text-[10px] text-gray-400 text-center space-y-1">
                <div>⚡ 100% Escrow Protection • Funds held until shoot completion</div>
                <div>🔄 Free rescheduling up to 7 days before event</div>
              </div>
            </div>

            {/* Direct Concierge Help */}
            <div className="p-5 rounded-3xl bg-white border border-gray-200 text-xs space-y-2">
              <div className="font-bold text-[#222222] font-serif flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 text-emerald-600" /> Have Questions Before Booking?
              </div>
              <p className="text-gray-500 text-[11px] leading-relaxed">
                Our destination coordinator for {pkg.location} is available to verify custom requests, wardrobe trunks, or drone clearances.
              </p>
              <div className="font-bold text-emerald-800">
                Call +91 98250 88219 (Toll-Free Helpline)
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
