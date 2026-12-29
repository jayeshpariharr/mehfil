import React, { useState } from 'react';
import { 
  Sparkles, 
  Crown, 
  ShieldCheck, 
  Plane, 
  Users, 
  Clock, 
  Check, 
  Star, 
  ArrowRight, 
  Headphones, 
  Compass,
  FileCheck,
  Send
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ExperiencePackage } from '../../types';

export const SignatureMarketplace: React.FC = () => {
  const { packages, setActiveView } = useMarketplace();

  const signaturePackages = packages.filter(p => p.isSignature);

  // Concierge Enquiry State
  const [conciergeName, setConciergeName] = useState('');
  const [conciergePhone, setConciergePhone] = useState('');
  const [conciergeCity, setConciergeCity] = useState('Udaipur or Goa');
  const [conciergeBudget, setConciergeBudget] = useState('₹3,00,000 - ₹5,00,000');
  const [conciergeNotes, setConciergeNotes] = useState('');
  const [enquirySent, setEnquirySent] = useState(false);

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnquirySent(true);
    setTimeout(() => {
      setEnquirySent(false);
      setConciergeNotes('');
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 pb-28">
      
      {/* Signature Prestige Hero */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#222222] via-[#2A0915] to-[#120208] text-white p-8 sm:p-16 shadow-2xl border border-[#D4AF77]/40 overflow-hidden text-center space-y-6">
        
        {/* Ambient Gold glow */}
        <div className="absolute top-0 inset-x-0 h-40 bg-[#D4AF77]/10 blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF77]/15 border border-[#D4AF77]/50 text-[#D4AF77] text-xs font-bold uppercase tracking-widest">
          <Crown className="w-4 h-4 text-[#D4AF77]" />
          Mehfil Signature • The Luxury Collection
        </div>

        <h1 className="font-playfair text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF8F5] leading-tight max-w-4xl mx-auto">
          Uncompromising Prestige. <br />
          <span className="italic font-normal text-[#D4AF77]">Private Chefs, Mega Yachts & Personal Concierges.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#FAF8F5]/80 font-light leading-relaxed">
          Crafted for discerning couples and elite squads. Every Signature experience includes handpicked luxury estates, multi-course private dining, licensed security detachments, and dedicated trip general managers.
        </p>

        {/* Quick Highlights */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-[#D4AF77]">
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#D4AF77]" /> Risk-Based Professional Security Included
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#D4AF77]" /> Mandatory On-Site Paramedic Standby
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#D4AF77]" /> Transparent Exclusions & Separate Quotation Policies
          </span>
        </div>
      </div>

      {/* Signature 4 Tier Cards */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#721C3B]">Curated High-End Itineraries</span>
          <h2 className="font-playfair text-3xl font-bold text-[#222222]">The Four Signature Collections</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {signaturePackages.map(pkg => (
            <div 
              key={pkg.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#D4AF77]/40 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between"
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                <img 
                  src={pkg.coverImage} 
                  alt={pkg.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#222222]/90 border border-[#D4AF77]/60 text-[#D4AF77] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5" />
                  {pkg.subTier}
                </div>
                <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5">
                  <span>📍 {pkg.specificLocation}</span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-xs font-bold text-[#721C3B] uppercase tracking-wider">
                      {pkg.durationDays} Days / {pkg.durationNights || 1} Night(s) • Up to {pkg.guestCapacityMax} Guests
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold">
                      <Star className="w-4 h-4 fill-[#D4AF77] text-[#D4AF77]" />
                      <span>{pkg.rating} (5-Star Elite)</span>
                    </div>
                  </div>

                  <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {pkg.tagline}
                  </p>

                  {/* High Value Inclusions */}
                  <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Signature Inclusions:</span>
                    <ul className="space-y-1.5">
                      {pkg.inclusions.slice(0, 4).map((inc, i) => (
                        <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#D4AF77] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Disclosures for International */}
                  {pkg.subTier === 'International Signature' && (
                    <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-snug">
                      <strong>Regulatory Disclosure:</strong> International flights, destination visas, and alcoholic beverages require separate customized quotations in compliance with foreign legal frameworks.
                    </div>
                  )}
                </div>

                {/* Price & Book CTA */}
                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Fixed Group Experience</span>
                    <div className="font-playfair text-3xl font-bold text-[#721C3B]">
                      ₹{pkg.price.toLocaleString('en-IN')}
                      {pkg.subTier === 'International Signature' && <span className="text-base text-gray-500 font-normal">+</span>}
                    </div>
                    <span className="text-[10px] text-gray-500">
                      ≈ ₹{Math.round(pkg.price / pkg.guestCapacityMax).toLocaleString('en-IN')} / person
                    </span>
                  </div>

                  <button 
                    onClick={() => setActiveView('package-details', { packageId: pkg.id })}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#721C3B] to-[#5A162F] hover:from-[#5A162F] hover:to-[#3D22A4] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
                  >
                    <span>View Itinerary</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF77]" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Bespoke Private Concierge Enquiry Form */}
      <div className="bg-[#FAF8F5] rounded-3xl p-8 sm:p-12 border border-[#D4AF77]/40 shadow-card space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#721C3B]/10 text-[#721C3B] text-xs font-bold">
            <Headphones className="w-3.5 h-3.5 text-[#721C3B]" />
            Personal Lifestyle Concierge Desk
          </div>
          <h2 className="font-playfair text-3xl font-bold text-[#222222]">
            Need a 100% Bespoke Signature Itinerary?
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            For multi-destination charters, helicopter transfers, celebrity artist bookings, or international retreats, our Senior Concierge will contact you within 2 hours.
          </p>
        </div>

        {enquirySent ? (
          <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2 max-w-lg mx-auto">
            <ShieldCheck className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="font-playfair text-xl font-bold text-emerald-950">Concierge Request Received</h4>
            <p className="text-xs text-emerald-800">
              Our Senior Signature Experience Manager has been notified and will call you shortly on WhatsApp.
            </p>
          </div>
        ) : (
          <form onSubmit={handleConciergeSubmit} className="max-w-2xl mx-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Aarav Mehta"
                  value={conciergeName}
                  onChange={(e) => setConciergeName(e.target.value)}
                  className="w-full text-xs font-semibold p-3 rounded-xl border border-gray-200 bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Phone Number / WhatsApp</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+91 98251 00000"
                  value={conciergePhone}
                  onChange={(e) => setConciergePhone(e.target.value)}
                  className="w-full text-xs font-semibold p-3 rounded-xl border border-gray-200 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Desired Destination(s)</label>
                <input 
                  type="text" 
                  value={conciergeCity}
                  onChange={(e) => setConciergeCity(e.target.value)}
                  className="w-full text-xs font-semibold p-3 rounded-xl border border-gray-200 bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Estimated Budget Scope</label>
                <select 
                  value={conciergeBudget}
                  onChange={(e) => setConciergeBudget(e.target.value)}
                  className="w-full text-xs font-semibold p-3 rounded-xl border border-gray-200 bg-white"
                >
                  <option value="₹1,50,000 - ₹3,00,000">₹1,50,000 - ₹3,00,000</option>
                  <option value="₹3,00,000 - ₹5,00,000">₹3,00,000 - ₹5,00,000</option>
                  <option value="₹5,00,000 - ₹10,00,000">₹5,00,000 - ₹10,00,000</option>
                  <option value="₹10,00,000+ Ultra Luxury">₹10,00,000+ Ultra Luxury</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Specific Visions or Requirements</label>
              <textarea 
                rows={3}
                placeholder="Mention guest count, private yacht desires, private chef gastronomy preferences, or security..."
                value={conciergeNotes}
                onChange={(e) => setConciergeNotes(e.target.value)}
                className="w-full text-xs font-semibold p-3 rounded-xl border border-gray-200 bg-white"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#721C3B] hover:bg-[#5A162F] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4 text-[#D4AF77]" />
              <span>Submit Bespoke Concierge Request</span>
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
