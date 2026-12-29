import React, { useState } from 'react';
import { 
  Heart, 
  Star, 
  MapPin, 
  CheckCircle2, 
  Sparkles, 
  Search, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  CreditCard,
  ChevronRight,
  Camera,
  Film,
  PartyPopper,
  Users,
  Compass,
  Gift
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { POPULAR_DESTINATIONS, INDIVIDUAL_SERVICES, REVIEWS } from '../../data/mockData';
import { ExperiencePackage, ExperienceType } from '../../types';
import { IntentSelector } from '../common/IntentSelector';

export const Homepage: React.FC = () => {
  const { 
    packages, 
    selectedCity, 
    setSelectedCity, 
    setActiveView, 
    toggleWishlist, 
    isInWishlist,
    setSearchFilter
  } = useMarketplace();

  // Search widget state
  const [expType, setExpType] = useState<string>('all');
  const [destCity, setDestCity] = useState<string>(selectedCity);
  const [eventDate, setEventDate] = useState<string>('2026-12-25');
  const [budgetVal, setBudgetVal] = useState<string>('₹20,000 - ₹50,000');
  const [guestsCount, setGuestsCount] = useState<string>('2 Guests');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilter({
      category: expType === 'all' ? 'all' : expType as ExperienceType,
      city: destCity,
      date: eventDate,
      budget: 80000,
      guests: parseInt(guestsCount) || 2
    });

    if (expType === 'pre-wedding') setActiveView('pre-wedding');
    else if (expType === 'bachelor') setActiveView('bachelor');
    else if (expType === 'bachelorette') setActiveView('bachelorette');
    else setActiveView('pre-wedding');
  };

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[500px] lg:min-h-[560px] flex items-center justify-center bg-gradient-to-b from-[#FAF8F5] via-[#F4EFEA] to-[#FAF8F5] text-[#222222] px-4 sm:px-6 lg:px-8 pt-8 pb-14 overflow-hidden border-b border-[#D4AF77]/20">
        {/* Subtle Warm Luxury Ambient Background */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=80" 
            alt="Cinematic Pre-Wedding Celebration"
            className="w-full h-full object-cover filter blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/90 via-[#FAF8F5]/75 to-[#FAF8F5]" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#721C3B]/10 border border-[#721C3B]/20 text-[#721C3B] text-xs font-bold tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF77]" />
            Curated Celebrations & Shoots Across India
          </div>

          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#222222] leading-[1.15]">
            Before the Vows, <br />
            <span className="italic font-normal text-[#721C3B]">Make Memories.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-700 font-normal leading-relaxed">
            Discover, customize and book unforgettable pre-wedding shoots and bachelor party experiences — all in one trusted digital ecosystem.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setActiveView('pre-wedding')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#721C3B] to-[#5A162F] hover:from-[#5A162F] hover:to-[#431023] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <span>Explore Experiences</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF77]" />
            </button>
            <button
              onClick={() => setActiveView('builder')}
              className="px-6 py-3 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#721C3B] border border-[#D4AF77]/50 text-xs font-bold shadow-sm transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#721C3B]" />
              <span>Build Your Experience</span>
            </button>
          </div>

          {/* Interactive Search Bar / Floating Widget */}
          <div className="pt-4">
            <form 
              onSubmit={handleHeroSearch}
              className="bg-white rounded-2xl md:rounded-full p-3 md:p-2.5 shadow-xl border border-[#D4AF77]/40 text-[#222222] max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center"
            >
              {/* Field 1: Experience Type */}
              <div className="px-3 py-1.5 text-left border-b sm:border-b-0 sm:border-r border-gray-100">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#721C3B]">
                  Experience
                </label>
                <select 
                  value={expType}
                  onChange={(e) => setExpType(e.target.value)}
                  className="w-full text-xs font-semibold text-[#222222] bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="all">All Experiences</option>
                  <option value="pre-wedding">Pre-Wedding Shoots</option>
                  <option value="bachelor">Bachelor Parties</option>
                  <option value="bachelorette">Bachelorette Parties</option>
                </select>
              </div>

              {/* Field 2: Destination */}
              <div className="px-3 py-1.5 text-left border-b sm:border-b-0 sm:border-r border-gray-100">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#721C3B]">
                  City / Destination
                </label>
                <select 
                  value={destCity}
                  onChange={(e) => {
                    setDestCity(e.target.value);
                    setSelectedCity(e.target.value);
                  }}
                  className="w-full text-xs font-semibold text-[#222222] bg-transparent focus:outline-none cursor-pointer"
                >
                  {POPULAR_DESTINATIONS.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              {/* Field 3: Date */}
              <div className="px-3 py-1.5 text-left border-b sm:border-b-0 sm:border-r border-gray-100">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#721C3B]">
                  Event Date
                </label>
                <input 
                  type="date" 
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full text-xs font-semibold text-[#222222] bg-transparent focus:outline-none cursor-pointer"
                />
              </div>

              {/* Field 4: Budget & Guests */}
              <div className="px-3 py-1.5 text-left">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#721C3B]">
                  Budget & Guests
                </label>
                <select 
                  value={budgetVal}
                  onChange={(e) => setBudgetVal(e.target.value)}
                  className="w-full text-xs font-semibold text-[#222222] bg-transparent focus:outline-none cursor-pointer truncate"
                >
                  <option value="Under ₹25,000">Under ₹25,000</option>
                  <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
                  <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                  <option value="₹1,00,000+ Luxury">₹1,00,000+ Luxury</option>
                </select>
              </div>

              {/* Field 5: Submit Button */}
              <div className="p-1">
                <button
                  type="submit"
                  className="w-full h-11 rounded-xl md:rounded-full bg-gradient-to-r from-[#721C3B] to-[#5A162F] hover:from-[#5A162F] hover:to-[#431023] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md shadow-[#721C3B]/20"
                >
                  <Search className="w-3.5 h-3.5 text-[#D4AF77]" />
                  <span>Explore</span>
                </button>
              </div>
            </form>
          </div>

          {/* Quick Value Props Bar */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs text-gray-600">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#721C3B]" />
              <span>Verified Top 5% Vendors</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4AF77]" />
              <span>Transparent Quotes & Zero Hidden Fees</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Escrow Milestone Protection</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Phase 3 Guided Customer Intent Selector */}
        <section id="intent-discovery" className="scroll-mt-24">
          <IntentSelector
            onSelectIntent={(intent) => {
              if (intent.category === 'trips') {
                setActiveView('trips');
              } else if (intent.category === 'enterprise') {
                setActiveView('enterprise');
              } else if (intent.category === 'locations') {
                setActiveView('locations');
              } else if (intent.category === 'bachelor') {
                setActiveView('bachelor');
              } else if (intent.category === 'bachelorette') {
                setActiveView('bachelorette');
              } else {
                setActiveView('pre-wedding');
              }
            }}
            onSkip={() => {
              setActiveView('pre-wedding');
            }}
          />
        </section>

        {/* 2. THREE EXPERIENCE CATEGORIES */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#721C3B]">
                Discover What We Curate
              </span>
              <h2 className="font-playfair text-3xl font-bold text-[#222222] mt-1">
                Explore Signature Experiences
              </h2>
            </div>
            <p className="text-sm text-[#222222]/70 max-w-md">
              Whether you're dreaming of regal palace portraits or an unforgettable weekend villa pool party with your squad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Pre-Wedding */}
            <div 
              onClick={() => setActiveView('pre-wedding')}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-card border border-[#D4AF77]/20 transition-all hover:-translate-y-1 hover:shadow-elevated"
            >
              <img 
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" 
                alt="Pre-Wedding Shoots"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-2">
                <span className="px-2.5 py-1 rounded-full bg-[#D4AF77]/30 border border-[#D4AF77]/60 text-[#D4AF77] text-[10px] font-semibold uppercase tracking-wider">
                  Candid & Cinematic
                </span>
                <h3 className="font-playfair text-2xl font-bold text-white group-hover:text-[#D4AF77] transition-colors">
                  Pre-Wedding Shoots
                </h3>
                <p className="text-xs text-white/80 line-clamp-2">
                  Stepwells, heritage palaces, luxury golf resorts, drone cinematography, and vintage car aesthetics.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[#D4AF77]">
                  <span>Explore 45+ Packages</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* Card 2: Bachelor Parties */}
            <div 
              onClick={() => setActiveView('bachelor')}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-card border border-[#D4AF77]/20 transition-all hover:-translate-y-1 hover:shadow-elevated"
            >
              <img 
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80" 
                alt="Bachelor Parties"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-2">
                <span className="px-2.5 py-1 rounded-full bg-[#D4AF77]/30 border border-[#D4AF77]/60 text-[#D4AF77] text-[10px] font-semibold uppercase tracking-wider">
                  Groom Squads
                </span>
                <h3 className="font-playfair text-2xl font-bold text-white group-hover:text-[#D4AF77] transition-colors">
                  Bachelor Parties
                </h3>
                <p className="text-xs text-white/80 line-clamp-2">
                  Private gated villas, swimming pool estates, live BBQ grills, turf cricket, sound systems & luxury getaways.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[#D4AF77]">
                  <span>Explore 30+ Stays</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* Card 3: Bachelorette Parties */}
            <div 
              onClick={() => setActiveView('bachelorette')}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-card border border-[#D4AF77]/20 transition-all hover:-translate-y-1 hover:shadow-elevated"
            >
              <img 
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80" 
                alt="Bachelorette Parties"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-2">
                <span className="px-2.5 py-1 rounded-full bg-[#D4AF77]/30 border border-[#D4AF77]/60 text-[#D4AF77] text-[10px] font-semibold uppercase tracking-wider">
                  Bride Squads
                </span>
                <h3 className="font-playfair text-2xl font-bold text-white group-hover:text-[#D4AF77] transition-colors">
                  Bachelorette Parties
                </h3>
                <p className="text-xs text-white/80 line-clamp-2">
                  Boho picnics, personalized robes, high-tea grazing boards, relaxing spa stations & custom photo setups.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[#D4AF77]">
                  <span>Explore 28+ Curations</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 3. EXPLORE INDIVIDUAL SERVICES */}
        <section className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#721C3B]">
              Modular & Standalone Bookings
            </span>
            <h2 className="font-playfair text-3xl font-bold text-[#222222]">
              Explore Individual Services
            </h2>
            <p className="text-xs sm:text-sm text-[#222222]/70">
              Only need a photographer, a drone pilot, or a luxury pool farmhouse? Book standalone verified professionals directly.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
            {INDIVIDUAL_SERVICES.map(srv => (
              <button
                key={srv.id}
                onClick={() => setActiveView('builder')}
                className="group p-3 rounded-xl bg-white border border-[#D4AF77]/30 hover:border-[#721C3B] shadow-subtle hover:shadow-card transition-all text-center flex flex-col items-center gap-2 hover:-translate-y-0.5"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#FAF8F5] border border-[#D4AF77]/30">
                  <img 
                    src={srv.image} 
                    alt={srv.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#222222] group-hover:text-[#721C3B] transition-colors">
                    {srv.title}
                  </h4>
                  <p className="text-[10px] text-[#721C3B] font-medium mt-0.5">
                    From {srv.starting}
                  </p>
                  <p className="text-[9px] text-[#222222]/50">
                    {srv.count}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. FEATURED PACKAGES */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D4AF77]/20 text-[#721C3B] text-[11px] font-semibold mb-1">
                <Sparkles className="w-3 h-3 text-[#D4AF77]" /> All-Inclusive Experiences
              </div>
              <h2 className="font-playfair text-3xl font-bold text-[#222222]">
                Featured Marketplace Packages
              </h2>
              <p className="text-xs text-[#222222]/60 mt-1">
                * Prices and ratings shown are realistic demonstration data.
              </p>
            </div>
            
            <button 
              onClick={() => setActiveView('pre-wedding')}
              className="text-xs font-semibold text-[#721C3B] hover:text-[#5A162F] flex items-center gap-1 group"
            >
              <span>View All 50+ Packages</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.slice(0, 6).map(pkg => (
              <div 
                key={pkg.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#D4AF77]/30 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between"
              >
                {/* Image Cover */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  <img 
                    src={pkg.coverImage} 
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#FAF8F5] text-[10px] font-semibold uppercase tracking-wider">
                    {pkg.category.replace('-', ' ')}
                  </div>
                  {/* Wishlist Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(pkg.id);
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm text-[#721C3B] shadow-sm hover:scale-110 transition-transform"
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(pkg.id) ? 'fill-[#721C3B]' : ''}`} />
                  </button>
                  {/* Location Tag */}
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm text-xs font-medium text-[#222222] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#721C3B]" />
                    <span>{pkg.location}</span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-[11px] font-medium text-[#721C3B] flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#721C3B]" />
                        {pkg.vendorName}
                      </span>
                      <div className="flex items-center gap-1 font-semibold text-[#222222]">
                        <Star className="w-3.5 h-3.5 fill-[#D4AF77] text-[#D4AF77]" />
                        <span>{pkg.rating}</span>
                        <span className="text-[10px] text-[#222222]/50">({pkg.reviewCount})</span>
                      </div>
                    </div>

                    <h3 className="font-playfair text-xl font-bold text-[#222222] group-hover:text-[#721C3B] transition-colors line-clamp-1">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-[#222222]/70 mt-1 line-clamp-2 leading-relaxed">
                      {pkg.tagline}
                    </p>

                    {/* Key inclusions bullets */}
                    <div className="mt-3 pt-3 border-t border-gray-100 space-y-1">
                      {pkg.inclusions.slice(0, 2).map((inc, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[11px] text-[#222222]/80">
                          <span className="w-1 h-1 rounded-full bg-[#D4AF77]" />
                          <span className="truncate">{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#222222]/60 block font-medium">
                        Starting From
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-playfair text-xl font-bold text-[#721C3B]">
                          ₹{pkg.price.toLocaleString('en-IN')}
                        </span>
                        {pkg.originalPrice && (
                          <span className="text-xs text-[#222222]/40 line-through">
                            ₹{pkg.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>

                    <button 
                      onClick={() => setActiveView('package-details', { packageId: pkg.id })}
                      className="px-4 py-2 rounded-xl bg-[#721C3B]/10 hover:bg-[#721C3B] text-[#721C3B] hover:text-white text-xs font-semibold transition-all"
                    >
                      View Details
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* 5. POPULAR DESTINATIONS */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#721C3B]">
                Curated Cities
              </span>
              <h2 className="font-playfair text-3xl font-bold text-[#222222]">
                Popular Destinations
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#222222]/70 max-w-sm">
              From Ahmedabad stepwells to Udaipur royal havelis and private Goa villas.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {POPULAR_DESTINATIONS.map(dest => (
              <div 
                key={dest.id}
                onClick={() => {
                  setSelectedCity(dest.name);
                  setActiveView('pre-wedding');
                }}
                className="group relative h-48 rounded-xl overflow-hidden cursor-pointer shadow-subtle hover:shadow-card transition-all"
              >
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-3.5 text-white">
                  <span className="text-[10px] font-medium text-[#D4AF77] block uppercase tracking-wider">
                    {dest.state}
                  </span>
                  <h4 className="font-playfair text-lg font-bold text-white">
                    {dest.name}
                  </h4>
                  <p className="text-[10px] text-white/70">
                    {dest.packagesCount} Curated Experiences
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. HOW IT WORKS */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D4AF77]/30 shadow-card space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#721C3B]">
              Seamless 4-Step Process
            </span>
            <h2 className="font-playfair text-3xl font-bold text-[#222222]">
              How Mehfil Works
            </h2>
            <p className="text-xs sm:text-sm text-[#222222]/70">
              We take the stress out of planning so you can immerse yourself in celebrating.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D4AF77]/20 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-[#721C3B] text-[#D4AF77] font-playfair font-bold text-lg flex items-center justify-center shadow-sm">
                1
              </div>
              <h4 className="font-playfair text-lg font-bold text-[#222222]">Discover Experiences</h4>
              <p className="text-xs text-[#222222]/70 leading-relaxed">
                Browse hand-picked shoots, pool villas, and high-tea setups with verified portfolios and clear price breakdowns.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D4AF77]/20 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-[#721C3B] text-[#D4AF77] font-playfair font-bold text-lg flex items-center justify-center shadow-sm">
                2
              </div>
              <h4 className="font-playfair text-lg font-bold text-[#222222]">Customize Package</h4>
              <p className="text-xs text-[#222222]/70 leading-relaxed">
                Select your preferred shoot hours, drone cameras, makeup artists, gourmet catering, or live DJ setups in one click.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D4AF77]/20 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-[#721C3B] text-[#D4AF77] font-playfair font-bold text-lg flex items-center justify-center shadow-sm">
                3
              </div>
              <h4 className="font-playfair text-lg font-bold text-[#222222]">Confirm Booking</h4>
              <p className="text-xs text-[#222222]/70 leading-relaxed">
                Get rapid vendor confirmation with guaranteed date reservation protected by our platform milestone guarantee.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D4AF77]/20 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-[#721C3B] text-[#D4AF77] font-playfair font-bold text-lg flex items-center justify-center shadow-sm">
                4
              </div>
              <h4 className="font-playfair text-lg font-bold text-[#222222]">Celebrate Stress-Free</h4>
              <p className="text-xs text-[#222222]/70 leading-relaxed">
                Arrive on your big day with an assigned coordinator ensuring flawless execution and cinematic memories forever.
              </p>
            </div>

          </div>
        </section>

        {/* 7. WHY CHOOSE BEFOREVOWS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#721C3B]/20 space-y-3">
            <ShieldCheck className="w-8 h-8 text-[#721C3B]" />
            <h3 className="font-playfair text-xl font-bold text-[#721C3B]">
              Rigorous Vendor Vetting
            </h3>
            <p className="text-xs text-[#222222]/80 leading-relaxed">
              Every photographer and venue owner undergoes document verification, equipment check, and background review before receiving our verified badge.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FBF8F2] border border-[#D4AF77]/40 space-y-3">
            <CreditCard className="w-8 h-8 text-[#A57B3B]" />
            <h3 className="font-playfair text-xl font-bold text-[#721C3B]">
              Transparent Pricing & Inclusions
            </h3>
            <p className="text-xs text-[#222222]/80 leading-relaxed">
              No hidden travel surcharges or last-minute surprise bills. What you see is what you pay, with itemized tax and add-on receipts.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#721C3B]/20 space-y-3">
            <Clock className="w-8 h-8 text-[#721C3B]" />
            <h3 className="font-playfair text-xl font-bold text-[#721C3B]">
              Instant Date Hold & Support
            </h3>
            <p className="text-xs text-[#222222]/80 leading-relaxed">
              Dedicated relationship managers for couple and bridal bookings with full assistance for rain reschedule or venue permits.
            </p>
          </div>
        </section>

        {/* 8. CUSTOMER STORIES (TESTIMONIALS) */}
        <section className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#721C3B]">
              Real Memories Captured
            </span>
            <h2 className="font-playfair text-3xl font-bold text-[#222222]">
              Customer Love Stories
            </h2>
            <p className="text-xs text-[#222222]/60">
              * Sample demonstration reviews from verified couples and squads
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map(rev => (
              <div 
                key={rev.id}
                className="p-6 rounded-2xl bg-white border border-[#D4AF77]/30 shadow-card space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF77] text-[#D4AF77]" />
                    ))}
                  </div>
                  <p className="text-xs text-[#222222]/80 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
                  <img 
                    src={rev.userAvatar} 
                    alt={rev.userName} 
                    className="w-10 h-10 rounded-full object-cover border border-[#D4AF77]"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#222222]">{rev.userName}</h4>
                    <p className="text-[10px] text-[#721C3B] font-medium">{rev.couplePhotoshoot} • {rev.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. FAQ SECTION */}
        <section id="faq" className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#721C3B]">Got Questions?</span>
            <h2 className="font-playfair text-3xl font-bold text-[#222222]">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-white border border-[#D4AF77]/30 shadow-subtle">
              <h4 className="text-sm font-semibold text-[#222222]">What is the policy for Ahmedabad farmhouses regarding alcohol?</h4>
              <p className="text-xs text-[#222222]/70 mt-1 leading-relaxed">
                In strict compliance with Gujarat state laws, all farmhouses and bachelor celebration venues in Ahmedabad and Gujarat are certified alcohol-free. We specialize in luxury mocktail bars, live tandoor and pool experiences with maximum privacy and safety.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#D4AF77]/30 shadow-subtle">
              <h4 className="text-sm font-semibold text-[#222222]">How do shoot permits work for heritage locations like Adalaj Stepwell or Udaipur City Palace?</h4>
              <p className="text-xs text-[#222222]/70 mt-1 leading-relaxed">
                Our packages specify whether monument tickets or photography permits are included. For heritage sites, our verified partner photographers handle paperwork so you don't encounter on-site delays.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#D4AF77]/30 shadow-subtle">
              <h4 className="text-sm font-semibold text-[#222222]">Can I customize an existing package or create one from scratch?</h4>
              <p className="text-xs text-[#222222]/70 mt-1 leading-relaxed">
                Yes! You can either add optional add-ons to any existing package on the details page, or use our interactive Custom Package Builder to build your exact itinerary from the ground up.
              </p>
            </div>
          </div>
        </section>

        {/* 10. BECOME A VENDOR CTA BANNER */}
        <section className="rounded-3xl bg-gradient-to-r from-[#721C3B] to-[#3D22A4] text-white p-8 sm:p-12 shadow-elevated relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="px-3 py-1 rounded-full bg-[#D4AF77]/20 text-[#D4AF77] text-xs font-semibold uppercase tracking-wider">
              Partner With Mehfil
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold">
              Are you a photographer, private villa host, or celebration stylist?
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Join India's fastest-growing pre-wedding & celebration network. Receive qualified bookings, guaranteed payouts, and zero listing fees.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button 
                onClick={() => {
                  useMarketplace().setCurrentUserRole('vendor');
                  setActiveView('vendor-dashboard');
                }}
                className="px-6 py-3 rounded-full bg-[#D4AF77] text-[#222222] text-xs font-bold hover:bg-white transition-all shadow-md"
              >
                Register as a Vendor Today
              </button>
              <button 
                onClick={() => setActiveView('builder')}
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-all"
              >
                Explore Custom Experiences
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
