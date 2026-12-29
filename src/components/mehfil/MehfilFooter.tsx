import React from 'react';
import { MehfilLogo } from '../common/MehfilLogo';
import { useMehfil } from '../../context/MehfilContext';
import { BRAND } from '../../config/brandConfig';

export const MehfilFooter: React.FC = () => {
  const { navigate, switchDemoRole } = useMehfil();

  return (
    <footer className="bg-[#491039] text-white pt-16 pb-28 md:pb-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-2 space-y-4">
            <MehfilLogo variant="white" size="lg" showTagline />
            <p className="text-sm text-white/75 max-w-sm leading-relaxed">
              A managed, multi-vendor celebration marketplace where friends, couples, and teams discover, customize, coordinate, and book unforgettable moments together.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-[11px] font-medium text-white/90">
              <span className="w-2 h-2 rounded-full bg-[#FF485B]" />
              {BRAND.demoNotice}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF77]">Discover</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><button onClick={() => navigate('party')} className="hover:text-white">Mehfil Party</button></li>
              <li><button onClick={() => navigate('studios')} className="hover:text-white">Mehfil Studios</button></li>
              <li><button onClick={() => navigate('stays')} className="hover:text-white">Mehfil Stays</button></li>
              <li><button onClick={() => navigate('experiences')} className="hover:text-white">Experiences</button></li>
              <li><button onClick={() => navigate('signature')} className="hover:text-white">Signature</button></li>
              <li><button onClick={() => navigate('moments')} className="hover:text-white">Moments</button></li>
              <li><button onClick={() => navigate('moods')} className="hover:text-white">Explore by Mood</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF77]">Plan Smarter</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><button onClick={() => navigate('builder')} className="hover:text-white">Build My Own</button></li>
              <li><button onClick={() => navigate('ai-planner')} className="hover:text-white">Plan My Mehfil (AI)</button></li>
              <li><button onClick={() => navigate('circle')} className="hover:text-white">Mehfil Circle</button></li>
              <li><button onClick={() => navigate('reels')} className="hover:text-white">Watch & Book</button></li>
              <li><button onClick={() => navigate('quotations')} className="hover:text-white">Custom Quotations</button></li>
              <li><button onClick={() => navigate('compare')} className="hover:text-white">Mehfil Compare</button></li>
              <li><button onClick={() => navigate('destinations')} className="hover:text-white">All 22 Destinations</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF77]">Ecosystem Portals</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><button onClick={async () => { await switchDemoRole('partner'); navigate('partner'); }} className="hover:text-white">Mehfil Partner (Vendors)</button></li>
              <li><button onClick={async () => { await switchDemoRole('organiser'); navigate('organiser'); }} className="hover:text-white">Mehfil Organiser</button></li>
              <li><button onClick={async () => { await switchDemoRole('coordinator'); navigate('coordinator'); }} className="hover:text-white">Mehfil Coordinator</button></li>
              <li><button onClick={() => navigate('business')} className="hover:text-white">Mehfil Business</button></li>
              <li><button onClick={async () => { await switchDemoRole('admin'); navigate('admin'); }} className="hover:text-white">Admin Console</button></li>
              <li><button onClick={() => navigate('qa-testing')} className="hover:text-white">QA Suite (18 Journeys)</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <span>{BRAND.copyright}</span>
          <span>Made for authentic Indian celebrations • Responsible & compliant hospitality</span>
        </div>
      </div>
    </footer>
  );
};
