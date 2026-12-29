import React, { useState } from 'react';
import { 
  Sparkles, 
  Camera, 
  MapPin, 
  Film, 
  Palmtree, 
  GlassWater, 
  Compass, 
  Users, 
  Briefcase, 
  Crown, 
  ArrowRight, 
  HelpCircle,
  X,
  Check
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ExperienceType, CustomerSegment } from '../../types';

interface IntentOption {
  id: string;
  title: string;
  category: ExperienceType;
  subType?: string;
  icon: string;
  targetView: string;
  viewParams?: any;
  badge?: string;
  description: string;
}

export const IntentSelector: React.FC = () => {
  const { setActiveView, setSearchFilter } = useMarketplace();

  const [isOpen, setIsOpen] = useState(false);
  const [activeSegmentFilter, setActiveSegmentFilter] = useState<CustomerSegment | 'all'>('all');

  const intentOptions: IntentOption[] = [
    {
      id: 'intent-1',
      title: 'Complete Pre-Wedding Shoot',
      category: 'pre-wedding',
      icon: '📸',
      targetView: 'pre-wedding',
      badge: 'Popular',
      description: 'End-to-end package with lead photographer, drone cinema, vanity van & styling.'
    },
    {
      id: 'intent-2',
      title: 'Photographer Only',
      category: 'vendors',
      icon: '📷',
      targetView: 'vendors',
      description: 'Book verified candid, traditional, or editorial camera masters by the hour.'
    },
    {
      id: 'intent-3',
      title: 'Photoshoot Location Only',
      category: 'locations',
      icon: '🏛️',
      targetView: 'locations',
      badge: 'Backdrops',
      description: 'Rent royal palaces, artificial European studio sets, stepwells & beaches directly.'
    },
    {
      id: 'intent-4',
      title: 'Makeup & Costume Rental',
      category: 'pre-wedding',
      icon: '💄',
      targetView: 'builder',
      description: 'Bridal HD makeover, hair styling, tuxedos, western gowns & royal poshak.'
    },
    {
      id: 'intent-5',
      title: 'Cinematic 4K Video or Reels',
      category: 'pre-wedding',
      icon: '🎬',
      targetView: 'pre-wedding',
      description: 'Instagram viral vertical reels (60s) and full 4K narrative couple music videos.'
    },
    {
      id: 'intent-6',
      title: 'Destination Photoshoot',
      category: 'pre-wedding',
      icon: '✈️',
      targetView: 'pre-wedding',
      badge: 'Udaipur / Goa',
      description: 'Multi-day palace or coastal shoot with royal permits and luxury SUV fleet.'
    },
    {
      id: 'intent-7',
      title: 'Local Bachelor Party',
      category: 'bachelor',
      icon: '🎉',
      targetView: 'bachelor',
      description: 'Private pool farmhouses in Sanand, live BBQ grill, turf cricket & high-power sound.'
    },
    {
      id: 'intent-8',
      title: 'Bachelorette Party',
      category: 'bachelorette',
      icon: '✨',
      targetView: 'bachelorette',
      description: 'Boho picnics, high-tea grazing tables, personalized bride robes & pamper spa.'
    },
    {
      id: 'intent-9',
      title: 'Joint Squad Celebration',
      category: 'bachelor',
      icon: '🎊',
      targetView: 'bachelor',
      description: 'Combined bride & groom squad pool party with games, live DJ and bonfire.'
    },
    {
      id: 'intent-10',
      title: 'Multi-Destination Bachelor Trip',
      category: 'trips',
      icon: '🗺️',
      targetView: 'trips',
      badge: 'Road Trips',
      description: 'Multi-day trips like Ahmedabad-Udaipur-Mount Abu or North-to-South Goa.'
    },
    {
      id: 'intent-11',
      title: 'Adventure Expedition',
      category: 'trips',
      icon: '🧗',
      targetView: 'trips',
      description: 'Beas river rafting in Manali, desert dune quad biking in Jaisalmer, or scuba diving.'
    },
    {
      id: 'intent-12',
      title: 'Luxury International Trip',
      category: 'signature',
      icon: '🌴',
      targetView: 'signature',
      badge: 'Dubai / Bali',
      description: 'Dubai Marina mega-yacht, desert safari glamping & private penthouses.'
    },
    {
      id: 'intent-13',
      title: 'Alcohol-Free Celebration',
      category: 'bachelor',
      icon: '🍹',
      targetView: 'bachelor',
      badge: 'Gujarat Compliant',
      description: '100% compliant artisan mocktail bars, live woodfire pizza ovens & family-safe villas.'
    },
    {
      id: 'intent-14',
      title: 'Mehfil Signature (Prestige)',
      category: 'signature',
      icon: '👑',
      targetView: 'signature',
      badge: '₹79k–₹10L+',
      description: 'Private chefs, chartered yachts, bouncers detachment & personal 24/7 concierge.'
    },
    {
      id: 'intent-15',
      title: 'Enterprise & Agency Booking',
      category: 'enterprise',
      icon: '🏢',
      targetView: 'enterprise',
      badge: 'B2B Trade',
      description: 'Wholesale consolidator pricing for wedding planners, studios & event companies.'
    },
    {
      id: 'intent-16',
      title: 'Fully Customized Bespoke Request',
      category: 'builder',
      icon: '⚡',
      targetView: 'builder',
      description: 'Multi-step builder to calculate dynamic prices, budgets, and per-person costs.'
    }
  ];

  const handleSelectIntent = (intent: IntentOption) => {
    setActiveView(intent.targetView, intent.viewParams || {});
    setIsOpen(false);
  };

  return (
    <div className="relative">
      
      {/* Trigger Button in Hero/Search */}
      <button
        onClick={() => setIsOpen(true)}
        className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-2 px-5 py-3 rounded-2xl bg-white border border-[#D4AF77]/60 text-xs font-bold text-[#721C3B] hover:bg-[#FAF8F5] transition-all shadow-subtle group"
      >
        <span className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#D4AF77] group-hover:scale-110 transition-transform" />
          <span>What are you planning? (Guided Experience Selector)</span>
        </span>
        <span className="px-2 py-0.5 rounded-full bg-[#721C3B]/10 text-[10px] uppercase font-bold text-[#721C3B]">
          16 Intents
        </span>
      </button>

      {/* Guided Intent Discovery Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto space-y-6 animate-in fade-in zoom-in-95 duration-200 shadow-elevated">
            
            {/* Header */}
            <div className="flex items-start justify-between border-b border-gray-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#721C3B]">
                  Personalized Journey Finder
                </span>
                <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-[#222222]">
                  What are you planning today?
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Choose your exact requirement to jump directly to curated inventory, transparent pricing, and regulatory filters.
                </p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Customer Tier Segmentation Filter */}
            <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-gray-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-bold text-gray-700">Filter by Budget Scope:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All Tiers' },
                  { id: 'Essential', label: 'Essential (₹2k-₹15k)' },
                  { id: 'Classic', label: 'Classic (₹25k-₹60k)' },
                  { id: 'Premium', label: 'Premium (₹75k-₹1.8L)' },
                  { id: 'Luxury', label: 'Luxury & Ultra (₹2L-₹10L+)' },
                  { id: 'Enterprise', label: 'Enterprise B2B' }
                ].map(seg => (
                  <button
                    key={seg.id}
                    onClick={() => setActiveSegmentFilter(seg.id as any)}
                    className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all ${
                      activeSegmentFilter === seg.id 
                        ? 'bg-[#721C3B] text-white' 
                        : 'bg-white text-gray-600 border border-gray-200 hover:border-[#D4AF77]'
                    }`}
                  >
                    {seg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid of Intent Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {intentOptions.map(option => (
                <div
                  key={option.id}
                  onClick={() => handleSelectIntent(option)}
                  className="p-4 rounded-2xl border-2 border-gray-100 hover:border-[#721C3B] bg-white hover:bg-[#FAF8F5]/40 cursor-pointer transition-all space-y-2 flex flex-col justify-between group shadow-subtle hover:shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{option.icon}</span>
                      {option.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-[#D4AF77]/30 text-[#721C3B] text-[10px] font-bold">
                          {option.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="font-playfair text-base font-bold text-[#222222] group-hover:text-[#721C3B] transition-colors mt-2">
                      {option.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed mt-1">
                      {option.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-[11px] font-bold text-[#721C3B]">
                    <span>Explore Inventory</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Browse Skip Link */}
            <div className="pt-2 flex items-center justify-between text-xs text-gray-500 border-t border-gray-100">
              <span>Already know what you're looking for?</span>
              <button 
                onClick={() => {
                  setActiveView('pre-wedding');
                  setIsOpen(false);
                }}
                className="font-bold text-[#721C3B] hover:underline"
              >
                Skip guided selector & browse all marketplace packages →
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
