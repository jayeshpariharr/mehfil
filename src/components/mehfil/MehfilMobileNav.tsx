import React from 'react';
import { Compass, PlaySquare, CalendarHeart, Heart, User } from 'lucide-react';
import { useMehfil } from '../../context/MehfilContext';

export const MehfilMobileNav: React.FC = () => {
  const { view, navigate, wishlistIds } = useMehfil();

  const tabs: { label: string; icon: any; target: any; match: string[] }[] = [
    { label: 'Explore', icon: Compass, target: 'home', match: ['home', 'explore', 'party', 'studios', 'stays', 'experiences', 'moods', 'destinations'] },
    { label: 'Watch', icon: PlaySquare, target: 'reels', match: ['reels'] },
    { label: 'My Plans', icon: CalendarHeart, target: 'my-mehfil', match: ['my-mehfil', 'builder', 'circle', 'quotations', 'ai-planner'] },
    { label: 'Saved', icon: Heart, target: 'saved', match: ['saved'] },
    { label: 'Profile', icon: User, target: 'profile', match: ['profile', 'auth', 'partner', 'organiser', 'coordinator', 'admin'] },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#491039]/10 px-2 pt-2 pb-safe flex items-center justify-around shadow-[0_-4px_20px_rgba(73,16,57,0.06)]"
    >
      {tabs.map((t) => {
        const Icon = t.icon;
        const active = t.match.includes(view);
        return (
          <button
            key={t.label}
            onClick={() => navigate(t.target)}
            className={`relative flex flex-col items-center gap-0.5 min-w-[60px] py-1 rounded-xl text-[10px] font-bold transition-colors ${
              active ? 'text-[#491039]' : 'text-[#68606E]'
            }`}
          >
            <span className="relative">
              <Icon className={`w-5 h-5 ${active ? 'text-[#FF485B]' : ''}`} strokeWidth={active ? 2.4 : 1.9} />
              {t.label === 'Saved' && wishlistIds.length > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[14px] h-3.5 px-1 rounded-full bg-[#491039] text-white text-[9px] flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </span>
            <span>{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
