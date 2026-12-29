import React, { useState } from 'react';
import { 
  Heart, 
  MapPin, 
  ChevronDown, 
  User, 
  Menu, 
  X, 
  Sparkles, 
  Briefcase, 
  ShieldCheck, 
  Camera, 
  PartyPopper,
  Compass,
  Crown,
  Building2,
  Layers,
  HelpCircle,
  BarChart3,
  CheckCircle2
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { POPULAR_DESTINATIONS } from '../../data/mockData';
import { MehfilLogo } from './MehfilLogo';

export const Navbar: React.FC = () => {
  const { 
    selectedCity, 
    setSelectedCity, 
    activeView, 
    setActiveView, 
    wishlist,
    currentUser,
    setCurrentUserRole
  } = useMarketplace();

  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isExploreDropdownOpen, setIsExploreDropdownOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/98 backdrop-blur-md border-b border-[#D4AF77]/25 transition-all shadow-sm">
      {/* Top Banner Notice */}
      <div className="bg-[#721C3B] text-[#FAF8F5] text-[11px] sm:text-xs py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF77] shrink-0" />
        <span>India's Premier Marketplace for Pre-Wedding Shoots & Celebrations</span>
        <span className="hidden md:inline text-[#D4AF77]">•</span>
        <span className="hidden md:inline text-[#FAF8F5]/90">Strictly verified vendors, DGCA permits & guaranteed safety SLAs</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Left: Brand Logo & Location Pill */}
          <div className="flex items-center gap-4 xl:gap-6 shrink-0">
            <button 
              onClick={() => setActiveView('home')} 
              className="text-left group flex items-center"
            >
              <MehfilLogo variant="primary" size="md" showTagline={false} />
            </button>

            {/* City Selector Pill */}
            <div className="relative hidden md:block">
              <button 
                onClick={() => {
                  setIsCityDropdownOpen(!isCityDropdownOpen);
                  setIsExploreDropdownOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#D4AF77]/50 text-xs font-semibold text-[#222222] hover:border-[#721C3B] transition-all shadow-sm"
              >
                <MapPin className="w-3.5 h-3.5 text-[#721C3B]" />
                <span>{selectedCity}</span>
                <ChevronDown className="w-3 h-3 text-[#222222]/60" />
              </button>

              {isCityDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 rounded-2xl bg-white shadow-xl border border-[#D4AF77]/30 py-2 z-50 animate-fadeIn">
                  <div className="px-3.5 py-1 text-[11px] font-bold text-[#721C3B] uppercase tracking-wider">
                    Select Destination
                  </div>
                  {POPULAR_DESTINATIONS.map(dest => (
                    <button
                      key={dest.id}
                      onClick={() => {
                        setSelectedCity(dest.name);
                        setIsCityDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-[#FAF8F5] transition-colors ${
                        selectedCity === dest.name ? 'text-[#721C3B] font-bold bg-[#FAF8F5]' : 'text-gray-700'
                      }`}
                    >
                      <span>{dest.name}</span>
                      <span className="text-[10px] text-gray-400 font-medium">{dest.state}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Center: Navigation Links in Original Style */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* 1. Pre-Wedding */}
            <button 
              onClick={() => setActiveView('pre-wedding')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeView === 'pre-wedding' 
                  ? 'text-[#721C3B] bg-[#721C3B]/10 font-extrabold' 
                  : 'text-gray-700 hover:text-[#721C3B] hover:bg-white/60'
              }`}
            >
              Pre-Wedding
            </button>

            {/* 2. Bachelor Party */}
            <button 
              onClick={() => setActiveView('bachelor')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeView === 'bachelor' 
                  ? 'text-[#721C3B] bg-[#721C3B]/10 font-extrabold' 
                  : 'text-gray-700 hover:text-[#721C3B] hover:bg-white/60'
              }`}
            >
              Bachelor Party
            </button>

            {/* 3. Multi-City Trips */}
            <button 
              onClick={() => setActiveView('trips')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeView === 'trips' 
                  ? 'text-[#721C3B] bg-[#721C3B]/10 font-extrabold' 
                  : 'text-gray-700 hover:text-[#721C3B] hover:bg-white/60'
              }`}
            >
              Trips & Expeditions
            </button>

            {/* 4. Signature Collection */}
            <button 
              onClick={() => setActiveView('signature')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm ${
                activeView === 'signature' 
                  ? 'text-[#FAF8F5] bg-[#721C3B]' 
                  : 'text-[#D4AF77] bg-[#1D050E] hover:bg-[#2A0915]'
              }`}
            >
              <Crown className="w-3.5 h-3.5 text-[#D4AF77]" />
              Signature
            </button>

            {/* 5. Explore Dropdown */}
            <div className="relative">
              <button 
                onClick={() => {
                  setIsExploreDropdownOpen(!isExploreDropdownOpen);
                  setIsCityDropdownOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                  ['locations', 'destinations', 'vendors', 'compare'].includes(activeView)
                    ? 'text-[#721C3B] bg-[#721C3B]/10'
                    : 'text-gray-700 hover:text-[#721C3B] hover:bg-white/60'
                }`}
              >
                <span>Explore</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>

              {isExploreDropdownOpen && (
                <div className="absolute left-0 mt-2 w-52 rounded-2xl bg-white shadow-xl border border-[#D4AF77]/30 py-2 z-50 animate-fadeIn space-y-1">
                  <button
                    onClick={() => { setActiveView('locations'); setIsExploreDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-[#FAF8F5] text-gray-700 hover:text-[#721C3B] flex items-center gap-2"
                  >
                    <Layers className="w-4 h-4 text-[#721C3B]" />
                    Shoot Locations & Sets
                  </button>
                  <button
                    onClick={() => { setActiveView('destinations'); setIsExploreDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-[#FAF8F5] text-gray-700 hover:text-[#721C3B] flex items-center gap-2"
                  >
                    <MapPin className="w-4 h-4 text-[#721C3B]" />
                    50 Destination Guide
                  </button>
                  <button
                    onClick={() => { setActiveView('vendors'); setIsExploreDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-[#FAF8F5] text-gray-700 hover:text-[#721C3B] flex items-center gap-2"
                  >
                    <Camera className="w-4 h-4 text-[#721C3B]" />
                    Verified Vendor Directory
                  </button>
                  <button
                    onClick={() => { setActiveView('compare'); setIsExploreDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-[#FAF8F5] text-gray-700 hover:text-[#721C3B] flex items-center gap-2"
                  >
                    <BarChart3 className="w-4 h-4 text-[#721C3B]" />
                    Compare Package Tiers
                  </button>
                </div>
              )}
            </div>

            {/* 6. Enterprise B2B */}
            <button 
              onClick={() => setActiveView('enterprise')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                activeView === 'enterprise' 
                  ? 'text-[#721C3B] bg-[#721C3B]/10 font-extrabold' 
                  : 'text-gray-600 hover:text-[#721C3B] hover:bg-white/60'
              }`}
            >
              Enterprise B2B
            </button>
          </nav>

          {/* Right Action Icons & User Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            
            {/* Custom Builder Button */}
            <button 
              onClick={() => setActiveView('builder')}
              className="hidden xl:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-[#721C3B] bg-[#D4AF77]/20 border border-[#D4AF77]/50 hover:bg-[#D4AF77]/30 transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#721C3B]" />
              <span>Custom Builder</span>
            </button>

            {/* QA Test Runner Badge (Subtle Pill) */}
            <button 
              onClick={() => setActiveView('qa-testing')}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1.5 border shadow-sm ${
                activeView === 'qa-testing'
                  ? 'bg-emerald-700 text-white border-emerald-800'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
              title="Launch Automated QA Testing Matrix (40 Test Cases)"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>QA (40)</span>
            </button>

            {/* Wishlist Button */}
            <button 
              onClick={() => setActiveView('wishlist')}
              className="relative p-2 rounded-xl hover:bg-[#721C3B]/10 text-[#721C3B] transition-colors"
              title="Saved Experiences"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-[#721C3B]' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#721C3B] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* User Account / Role Menu */}
            <div className="relative">
              <button 
                onClick={() => {
                  setIsUserMenuOpen(!isUserMenuOpen);
                  setIsExploreDropdownOpen(false);
                  setIsCityDropdownOpen(false);
                }}
                className="flex items-center gap-2 p-1.5 pl-3 rounded-full border border-[#D4AF77]/50 hover:border-[#721C3B] bg-white transition-all shadow-sm"
              >
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs font-bold text-[#222222] leading-tight">
                    {currentUser.role === 'customer' ? 'Aarav (Guest)' : currentUser.role === 'vendor' ? 'Vendor Portal' : 'Admin Panel'}
                  </span>
                  <span className="text-[10px] text-[#721C3B] capitalize font-semibold">
                    {currentUser.role}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#721C3B] text-[#FAF8F5] flex items-center justify-center text-xs font-bold shadow-inner">
                  {currentUser.role === 'customer' ? 'AM' : currentUser.role === 'vendor' ? 'VP' : 'AD'}
                </div>
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white shadow-xl border border-[#D4AF77]/30 py-2 z-50 animate-fadeIn">
                  <div className="px-4 py-2 border-b border-gray-100 bg-[#FAF8F5]">
                    <p className="text-xs font-bold text-[#222222]">{currentUser.name}</p>
                    <p className="text-[11px] text-gray-500">{currentUser.email}</p>
                    <div className="mt-1 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#721C3B]/10 text-[#721C3B]">
                      Active Mode: <strong className="ml-1 uppercase">{currentUser.role}</strong>
                    </div>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setCurrentUserRole('customer');
                        setActiveView('customer-dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-[#FAF8F5] text-gray-700 flex items-center justify-between"
                    >
                      <span>Customer Dashboard</span>
                      <User className="w-3.5 h-3.5 text-[#721C3B]" />
                    </button>
                    <button
                      onClick={() => {
                        setCurrentUserRole('vendor');
                        setActiveView('vendor-dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-[#FAF8F5] text-gray-700 flex items-center justify-between"
                    >
                      <span>Vendor Dashboard</span>
                      <Briefcase className="w-3.5 h-3.5 text-[#D4AF77]" />
                    </button>
                    <button
                      onClick={() => {
                        setCurrentUserRole('admin');
                        setActiveView('admin-dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-[#FAF8F5] text-gray-700 flex items-center justify-between"
                    >
                      <span>Admin Operations Desk</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#721C3B]" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#222222] hover:text-[#721C3B]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#D4AF77]/30 px-4 pt-2 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 pt-1 text-xs font-bold">
            <button 
              onClick={() => { setActiveView('pre-wedding'); setIsMobileMenuOpen(false); }}
              className="p-3 text-left bg-white rounded-xl border border-gray-200"
            >
              📸 Pre-Wedding
            </button>
            <button 
              onClick={() => { setActiveView('bachelor'); setIsMobileMenuOpen(false); }}
              className="p-3 text-left bg-white rounded-xl border border-gray-200"
            >
              🎉 Bachelor Party
            </button>
            <button 
              onClick={() => { setActiveView('trips'); setIsMobileMenuOpen(false); }}
              className="p-3 text-left bg-white rounded-xl border border-gray-200"
            >
              🚗 Multi-City Trips
            </button>
            <button 
              onClick={() => { setActiveView('signature'); setIsMobileMenuOpen(false); }}
              className="p-3 text-left bg-[#1D050E] text-[#D4AF77] rounded-xl border border-[#D4AF77]/60"
            >
              👑 Signature Luxury
            </button>
            <button 
              onClick={() => { setActiveView('locations'); setIsMobileMenuOpen(false); }}
              className="p-3 text-left bg-white rounded-xl border border-gray-200"
            >
              🏛️ Locations & Sets
            </button>
            <button 
              onClick={() => { setActiveView('destinations'); setIsMobileMenuOpen(false); }}
              className="p-3 text-left bg-white rounded-xl border border-gray-200"
            >
              📍 50 Destinations
            </button>
            <button 
              onClick={() => { setActiveView('enterprise'); setIsMobileMenuOpen(false); }}
              className="p-3 text-left bg-white rounded-xl border border-gray-200"
            >
              🏢 Enterprise B2B
            </button>
            <button 
              onClick={() => { setActiveView('qa-testing'); setIsMobileMenuOpen(false); }}
              className="p-3 text-left bg-emerald-100 text-emerald-900 rounded-xl border border-emerald-300"
            >
              🛡️ QA Suite (40)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  const { setActiveView, setCurrentUserRole } = useMarketplace();

  return (
    <footer className="bg-[#1D050E] text-[#FAF8F5] pt-16 pb-24 md:pb-12 border-t border-[#D4AF77]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#FAF8F5]/10">
          
          <div className="lg:col-span-2 space-y-4">
            <MehfilLogo variant="white" size="md" showTagline={true} />
            <p className="text-sm text-[#FAF8F5]/70 leading-relaxed max-w-sm">
              India's premier marketplace for Pre-Wedding Shoots and Bachelor Celebrations. Backed by mandatory risk-based security, government permits, and default alcohol-free safety policies.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#D4AF77]">Marketplace</h4>
            <ul className="space-y-2 text-sm text-[#FAF8F5]/80">
              <li><button onClick={() => setActiveView('pre-wedding')} className="hover:text-[#D4AF77]">Pre-Wedding Shoots</button></li>
              <li><button onClick={() => setActiveView('bachelor')} className="hover:text-[#D4AF77]">Bachelor Parties</button></li>
              <li><button onClick={() => setActiveView('trips')} className="hover:text-[#D4AF77]">Multi-City Trips</button></li>
              <li><button onClick={() => setActiveView('locations')} className="hover:text-[#D4AF77]">Backdrops Marketplace</button></li>
              <li><button onClick={() => setActiveView('signature')} className="hover:text-[#D4AF77]">Signature Collection</button></li>
              <li><button onClick={() => setActiveView('destinations')} className="hover:text-[#D4AF77]">50 Destinations</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#D4AF77]">B2B & Partners</h4>
            <ul className="space-y-2 text-sm text-[#FAF8F5]/80">
              <li><button onClick={() => setActiveView('enterprise')} className="hover:text-[#D4AF77]">Enterprise B2B Portal</button></li>
              <li><button onClick={() => { setCurrentUserRole('vendor'); setActiveView('vendor-dashboard'); }} className="hover:text-[#D4AF77]">Vendor Dashboard</button></li>
              <li><button onClick={() => { setCurrentUserRole('admin'); setActiveView('admin-dashboard'); }} className="hover:text-[#D4AF77]">Compliance Portal</button></li>
              <li><button onClick={() => setActiveView('qa-testing')} className="hover:text-[#D4AF77]">QA Test Matrix (40)</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#D4AF77]">Trust & Compliance</h4>
            <ul className="space-y-2 text-sm text-[#FAF8F5]/80 text-xs">
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Gujarat Prohibition Act 1949</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> DGCA Certified Drone Clearances</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> ASI Monument Shoot Permits</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 100% Milestone Escrow Guarantee</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-[#FAF8F5]/50 gap-4">
          <div>© 2026 Mehfil Marketplace Technologies Pvt Ltd. All rights reserved.</div>
          <div className="flex gap-6">
            <span className="hover:text-[#D4AF77] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#D4AF77] cursor-pointer">Terms of Service</span>
            <span className="hover:text-[#D4AF77] cursor-pointer">Safety Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const MobileBottomBar: React.FC = () => {
  const { activeView, setActiveView, wishlist } = useMarketplace();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D4AF77]/30 py-2 px-6 flex justify-around items-center shadow-lg">
      <button 
        onClick={() => setActiveView('home')} 
        className={`flex flex-col items-center gap-1 text-[10px] font-bold ${activeView === 'home' ? 'text-[#721C3B]' : 'text-gray-500'}`}
      >
        <Sparkles className="w-4 h-4" />
        <span>Explore</span>
      </button>

      <button 
        onClick={() => setActiveView('pre-wedding')} 
        className={`flex flex-col items-center gap-1 text-[10px] font-bold ${activeView === 'pre-wedding' ? 'text-[#721C3B]' : 'text-gray-500'}`}
      >
        <Camera className="w-4 h-4" />
        <span>Shoots</span>
      </button>

      <button 
        onClick={() => setActiveView('bachelor')} 
        className={`flex flex-col items-center gap-1 text-[10px] font-bold ${activeView === 'bachelor' ? 'text-[#721C3B]' : 'text-gray-500'}`}
      >
        <PartyPopper className="w-4 h-4" />
        <span>Parties</span>
      </button>

      <button 
        onClick={() => setActiveView('trips')} 
        className={`flex flex-col items-center gap-1 text-[10px] font-bold ${activeView === 'trips' ? 'text-[#721C3B]' : 'text-gray-500'}`}
      >
        <Compass className="w-4 h-4" />
        <span>Trips</span>
      </button>

      <button 
        onClick={() => setActiveView('wishlist')} 
        className={`flex flex-col items-center gap-1 text-[10px] font-bold relative ${activeView === 'wishlist' ? 'text-[#721C3B]' : 'text-gray-500'}`}
      >
        <Heart className="w-4 h-4" />
        {wishlist.length > 0 && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#721C3B] text-white text-[8px] font-bold rounded-full flex items-center justify-center">
            {wishlist.length}
          </span>
        )}
        <span>Saved</span>
      </button>
    </div>
  );
};
