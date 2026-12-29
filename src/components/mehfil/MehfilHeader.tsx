import React, { useState, useRef, useEffect } from 'react';
import {
  MapPin,
  ChevronDown,
  Heart,
  Bell,
  User,
  Sparkles,
  LogOut,
  ShieldCheck,
  Briefcase,
  ClipboardCheck,
  Users,
  Building2,
  CalendarHeart,
  Wand2,
} from 'lucide-react';
import { MehfilLogo } from '../common/MehfilLogo';
import { useMehfil } from '../../context/MehfilContext';
import type { UserRole } from '../../types/mehfil';

const DEMO_ROLES: { role: UserRole; label: string; desc: string; icon: any; targetView: any }[] = [
  { role: 'customer', label: 'Consumer', desc: 'My Mehfil, Circle & Memories', icon: User, targetView: 'my-mehfil' },
  { role: 'partner', label: 'Partner (Vendor)', desc: 'Services, Calendar & Payouts', icon: Briefcase, targetView: 'partner' },
  { role: 'organiser', label: 'Organiser', desc: 'CRM, Margins & Multi-Vendor Packages', icon: CalendarHeart, targetView: 'organiser' },
  { role: 'coordinator', label: 'Coordinator', desc: 'Mobile Ground Execution & Checklists', icon: ClipboardCheck, targetView: 'coordinator' },
  { role: 'business', label: 'Business (B2B)', desc: 'Corporate Offsites & Retreats', icon: Building2, targetView: 'business' },
  { role: 'admin', label: 'Admin Console', desc: 'Approvals, Ranking & Analytics', icon: ShieldCheck, targetView: 'admin' },
];

export const MehfilHeader: React.FC = () => {
  const {
    view,
    navigate,
    selectedCity,
    setSelectedCity,
    destinations,
    wishlistIds,
    user,
    demoMode,
    switchDemoRole,
    logout,
    notifications,
    unreadCount,
    markNotificationRead,
    compareList,
  } = useMehfil();

  const [cityOpen, setCityOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setCityOpen(false);
        setProfileOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const domesticCities = destinations.filter((d) => !d.is_international);

  const navItems: { label: string; view: any }[] = [
    { label: 'Explore', view: 'explore' },
    { label: 'Parties', view: 'party' },
    { label: 'Pre-Wedding', view: 'studios' },
    { label: 'Stays', view: 'stays' },
    { label: 'Experiences', view: 'experiences' },
  ];

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-[#FFF9F2]/95 backdrop-blur-md border-b border-[#491039]/10">
      {demoMode && (
        <div className="bg-[#491039] text-white text-[11px] px-3 py-1.5 flex items-center justify-between gap-3">
          <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF485B] shrink-0" />
              <span className="font-semibold">DEMO MODE</span>
              <span className="hidden sm:inline text-white/75">• Fictional vendors & sandbox payments backed by local SQLite DB</span>
            </span>
            <div className="hidden md:flex items-center gap-3 text-white/85 shrink-0">
              <button onClick={() => navigate('ai-planner')} className="hover:text-[#FF485B] transition-colors flex items-center gap-1">
                <Wand2 className="w-3 h-3" /> AI Planner
              </button>
              <button onClick={() => navigate('circle')} className="hover:text-[#FF485B] transition-colors flex items-center gap-1">
                <Users className="w-3 h-3" /> Circle
              </button>
              <button onClick={() => navigate('reels')} className="hover:text-[#FF485B] transition-colors">
                Watch & Book
              </button>
              <button onClick={() => navigate('qa-testing')} className="hover:text-[#D4AF77] transition-colors font-semibold">
                QA (18)
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-[70px] flex items-center justify-between gap-3">
          {/* Left: Logo + City Selector */}
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <button onClick={() => navigate('home')} className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF485B] rounded-lg" aria-label="Mehfil Home">
              <MehfilLogo size="md" />
            </button>

            <div className="relative">
              <button
                onClick={() => { setCityOpen((v) => !v); setProfileOpen(false); setNotifOpen(false); }}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white border border-[#491039]/12 hover:border-[#491039]/35 text-xs font-semibold text-[#222222] transition-all shadow-soft"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF485B] shrink-0" />
                <span className="truncate max-w-[90px] sm:max-w-[120px]">{selectedCity === 'All' ? 'All India' : selectedCity}</span>
                <ChevronDown className="w-3 h-3 text-[#68606E] shrink-0" />
              </button>

              {cityOpen && (
                <div className="absolute left-0 mt-2 w-60 max-h-80 overflow-y-auto rounded-2xl bg-white border border-[#491039]/10 shadow-elevated p-2 z-50">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#68606E]">
                    Choose destination
                  </div>
                  <button
                    onClick={() => { setSelectedCity('All'); setCityOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                      selectedCity === 'All' ? 'bg-[#FBF3F8] text-[#491039]' : 'hover:bg-[#FFF9F2] text-[#222222]'
                    }`}
                  >
                    <span>All India (16 Cities)</span>
                  </button>
                  {domesticCities.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => { setSelectedCity(d.name); setCityOpen(false); }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between ${
                        selectedCity === d.name ? 'bg-[#FBF3F8] text-[#491039] font-bold' : 'hover:bg-[#FFF9F2] text-[#222222]'
                      }`}
                    >
                      <span>{d.name}</span>
                      <span className="text-[10px] text-[#68606E]">{d.packages_count}</span>
                    </button>
                  ))}
                  <div className="mt-1 pt-1 border-t border-gray-100">
                    <button
                      onClick={() => { navigate('destinations'); setCityOpen(false); }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-[#FF485B] hover:bg-[#FFF1F2]"
                    >
                      Explore all 22 destinations →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Center: Clean Desktop Primary Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = view === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => navigate(item.view)}
                  className={`px-3.5 py-2 rounded-full text-[13px] font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#491039] text-white'
                      : 'text-[#222222] hover:bg-[#491039]/6 hover:text-[#491039]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => navigate('partner')}
              className="hidden xl:inline-flex items-center px-3 py-2 rounded-full text-xs font-semibold text-[#491039] hover:bg-[#FBF3F8] transition-colors whitespace-nowrap"
            >
              Become a Partner
            </button>

            {compareList.length > 0 && (
              <button
                onClick={() => navigate('compare')}
                className="hidden md:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FF485B]/10 text-[#C41D31] text-xs font-bold"
              >
                Compare ({compareList.length})
              </button>
            )}

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => { setNotifOpen((v) => !v); setProfileOpen(false); setCityOpen(false); }}
                className="relative p-2 rounded-full hover:bg-[#491039]/8 text-[#222222] transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-[18px] h-[18px]" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#FF485B] text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto rounded-2xl bg-white border border-[#491039]/10 shadow-elevated p-2 z-50">
                  <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100">
                    <span className="text-xs font-bold text-[#222222]">Notifications</span>
                    {unreadCount > 0 && (
                      <button onClick={() => markNotificationRead()} className="text-[11px] font-semibold text-[#FF485B]">
                        Mark all read
                      </button>
                    )}
                  </div>
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#68606E]">You're all caught up!</div>
                  ) : (
                    notifications.slice(0, 8).map((n) => (
                      <button
                        key={n.id}
                        onClick={() => { markNotificationRead(n.id); setNotifOpen(false); }}
                        className={`w-full text-left p-3 rounded-xl transition-colors ${n.is_read ? 'hover:bg-gray-50' : 'bg-[#FFF9F2] hover:bg-[#F9EFE2]'}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#222222]">{n.title}</span>
                          <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-[#FBF3F8] text-[#491039]">
                            {n.channel.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#68606E] mt-1 leading-snug">{n.body}</p>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Wishlist (Desktop) */}
            <button
              onClick={() => navigate('saved')}
              className="hidden sm:flex relative p-2 rounded-full hover:bg-[#491039]/8 text-[#222222] transition-colors"
              aria-label="Wishlist"
            >
              <Heart className={`w-[18px] h-[18px] ${wishlistIds.length > 0 ? 'fill-[#FF485B] text-[#FF485B]' : ''}`} />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#491039] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            {/* My Plans (Desktop) */}
            <button
              onClick={() => navigate('my-mehfil')}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-[#491039]/15 hover:border-[#491039]/40 text-xs font-bold text-[#491039] transition-all whitespace-nowrap shadow-soft"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF485B]" />
              <span>My Plans</span>
            </button>

            {/* Profile & Demo Role Switcher */}
            <div className="relative">
              <button
                onClick={() => { setProfileOpen((v) => !v); setCityOpen(false); setNotifOpen(false); }}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-white border border-[#491039]/15 hover:border-[#491039]/40 transition-all shadow-soft"
                aria-label="Account and portal menu"
              >
                <div className="w-7 h-7 rounded-full bg-[#491039] text-white text-xs font-bold flex items-center justify-center overflow-hidden">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    user ? user.name.slice(0, 1).toUpperCase() : <User className="w-3.5 h-3.5" />
                  )}
                </div>
                <span className="hidden sm:inline text-xs font-bold text-[#222222] max-w-[90px] truncate">
                  {user ? user.name.split(' ')[0] : 'Sign in'}
                </span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-[#491039]/12 shadow-elevated p-2 z-50">
                  {user ? (
                    <div className="px-3 py-2.5 border-b border-gray-100 mb-1">
                      <p className="text-sm font-bold text-[#222222]">{user.name}</p>
                      <p className="text-[11px] text-[#68606E] truncate">{user.email}</p>
                      <span className="mt-1.5 inline-flex items-center px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039] text-[10px] font-bold uppercase tracking-wider">
                        {user.role} Portal
                      </span>
                    </div>
                  ) : (
                    <div className="p-2 border-b border-gray-100 mb-1">
                      <button
                        onClick={() => { navigate('auth'); setProfileOpen(false); }}
                        className="w-full py-2.5 rounded-xl bg-[#491039] text-white text-xs font-bold hover:bg-[#340A29]"
                      >
                        Sign in / Create Account
                      </button>
                      <p className="text-[10px] text-[#68606E] text-center mt-1.5">Browse freely without signing in</p>
                    </div>
                  )}

                  <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#68606E]">
                    Quick Shortcuts
                  </div>
                  <div className="grid grid-cols-2 gap-1 px-1 mb-2">
                    <button onClick={() => { navigate('builder'); setProfileOpen(false); }} className="text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#FFF9F2]">Build My Own</button>
                    <button onClick={() => { navigate('ai-planner'); setProfileOpen(false); }} className="text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#FFF9F2]">Plan It For Me</button>
                    <button onClick={() => { navigate('circle'); setProfileOpen(false); }} className="text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#FFF9F2]">Mehfil Circle</button>
                    <button onClick={() => { navigate('quotations'); setProfileOpen(false); }} className="text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#FFF9F2]">Custom Quotes</button>
                  </div>

                  {demoMode && (
                    <div className="border-t border-gray-100 pt-2">
                      <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FF485B]">
                        Switch Demo Portal (Local Dev)
                      </div>
                      {DEMO_ROLES.map((dr) => {
                        const Icon = dr.icon;
                        return (
                          <button
                            key={dr.role}
                            onClick={async () => {
                              await switchDemoRole(dr.role);
                              navigate(dr.targetView);
                              setProfileOpen(false);
                            }}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-colors ${
                              user?.role === dr.role ? 'bg-[#FBF3F8] text-[#491039]' : 'hover:bg-[#FFF9F2] text-[#222222]'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0 text-[#491039]" />
                            <div className="min-w-0">
                              <div className="text-xs font-bold leading-tight">{dr.label}</div>
                              <div className="text-[10px] text-[#68606E] truncate">{dr.desc}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {user && (
                    <button
                      onClick={async () => { await logout(); setProfileOpen(false); }}
                      className="w-full mt-2 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-[#C41D31] hover:bg-[#FFF1F2] border-t border-gray-100"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign out
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
