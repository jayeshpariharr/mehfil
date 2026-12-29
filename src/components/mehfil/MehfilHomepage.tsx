import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  ArrowRight,
  Wand2,
  Hammer,
  Compass,
  Play,
  MapPin,
  Star,
  Crown,
  Check,
  Briefcase,
  Camera,
  Music,
  Utensils,
  Car,
  Home,
  Waves,
  Heart,
} from 'lucide-react';
import { MehfilPackage, MehfilService } from '../../types/mehfil';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import { BRAND, MOODS, OCCASION_TILES, STUDIO_CONCEPTS } from '../../config/brandConfig';
import { PackageCard } from './PackageCard';
import { OffersModal } from './OffersModal';

export const MehfilHomepage: React.FC = () => {
  const {
    navigate,
    selectedCity,
    setSelectedCity,
    destinations,
    wishlistIds,
    recentIds,
    setListingFilters,
    showToast,
  } = useMehfil();

  // Hero intelligent search (structured + natural language!)
  const [searchMode, setSearchMode] = useState<'structured' | 'nl'>('structured');
  const [occasion, setOccasion] = useState('all');
  const [destCity, setDestCity] = useState(selectedCity);
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('10');
  const [budget, setBudget] = useState('15000');
  const [nlQuery, setNlQuery] = useState('Plan a bachelor party in Goa for 10 friends under ₹15,000 per person.');

  // Live data loaded from SQLite API
  const [trending, setTrending] = useState<MehfilPackage[]>([]);
  const [signature, setSignature] = useState<MehfilPackage[]>([]);
  const [allPkgs, setAllPkgs] = useState<MehfilPackage[]>([]);
  const [reels, setReels] = useState<any[]>([]);
  const [services, setServices] = useState<MehfilService[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [budgetCap, setBudgetCap] = useState<number>(10000);
  const [budgetItems, setBudgetItems] = useState<MehfilPackage[]>([]);
  const [offersPkg, setOffersPkg] = useState<MehfilPackage | null>(null);

  React.useEffect(() => {
    (async () => {
      try {
        const [pkgRes, sigRes, reelRes, svcRes, revRes] = await Promise.all([
          api.get('/api/packages?page_size=48&dedupe=true&sort=recommended'),
          api.get('/api/packages?vertical=signature&page_size=4&dedupe=true'),
          api.get('/api/reels'),
          api.get('/api/services'),
          api.get('/api/reviews'),
        ]);
        const list = pkgRes.items || [];
        setAllPkgs(list);
        setTrending(list.slice(0, 8));
        setSignature(sigRes.items || []);
        setReels((reelRes.reels || []).slice(0, 6));
        setServices((svcRes.services || []).slice(0, 8));
        setReviews((revRes.reviews || []).slice(0, 4));
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  React.useEffect(() => {
    const src = allPkgs.filter((p) => p.per_person_price <= budgetCap);
    setBudgetItems(src.slice(0, 4));
  }, [allPkgs, budgetCap]);

  const handleStructuredSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cityVal = destCity === 'All' ? '' : destCity;
    setListingFilters({
      city: cityVal || 'all',
      guests: Number(guests) || undefined,
      max_pp: Number(budget) || undefined,
      date: eventDate,
    });
    if (occasion === 'pre-wedding') navigate('studios');
    else if (occasion === 'bachelor' || occasion === 'bachelorette') navigate('party');
    else if (occasion === 'stays') navigate('stays');
    else if (occasion === 'experiences') navigate('experiences');
    else navigate('explore');
  };

  const handleNaturalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nlQuery.trim()) {
      showToast('Enter a celebration request to plan', 'info');
      return;
    }
    navigate('ai-planner', { q: nlQuery.trim() });
  };

  const cityTrending =
    selectedCity !== 'All'
      ? trending.filter((p) => p.city.toLowerCase().includes(selectedCity.toLowerCase()))
      : trending;
  const shownTrending = (cityTrending.length > 0 ? cityTrending : trending).slice(0, 4);
  const savedItems = allPkgs.filter((p) => wishlistIds.includes(p.id)).slice(0, 4);
  const recentItems = recentIds
    .map((id) => allPkgs.find((p) => p.id === id))
    .filter(Boolean) as MehfilPackage[];
  const domesticDests = destinations.filter((d) => !d.is_international);
  const intlDests = destinations.filter((d) => !!d.is_international);

  return (
    <div className="space-y-16 sm:space-y-24 pb-8">
      {/* ==================== HERO ==================== */}
      <section className="relative overflow-hidden bg-[#210519] text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=2000&q=80"
            alt="Authentic Indian celebration atmosphere"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#491039]/75 via-[#210519]/60 to-[#210519]/90" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-14 sm:pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-white mb-5 border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-[#FF485B]" />
            <span>{BRAND.tagline}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-4xl mx-auto">
            {BRAND.heroHeadline}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl mx-auto font-medium">
            {BRAND.heroSubheading}
          </p>

          {/* Search mode switcher */}
          <div className="mt-8 inline-flex p-1 rounded-full bg-black/30 backdrop-blur-md border border-white/15 text-xs font-bold">
            <button
              onClick={() => setSearchMode('structured')}
              className={`px-4 py-1.5 rounded-full transition-colors ${searchMode === 'structured' ? 'bg-white text-[#491039]' : 'text-white/80 hover:text-white'}`}
            >
              Search Experiences
            </button>
            <button
              onClick={() => setSearchMode('nl')}
              className={`px-4 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${searchMode === 'nl' ? 'bg-[#FF485B] text-white' : 'text-white/80 hover:text-white'}`}
            >
              <Wand2 className="w-3.5 h-3.5" /> Ask AI in plain English / Hinglish
            </button>
          </div>

          {/* Search bar */}
          <div className="mt-4 max-w-5xl mx-auto">
            {searchMode === 'structured' ? (
              <form
                onSubmit={handleStructuredSearch}
                className="bg-white text-[#222222] rounded-3xl md:rounded-full p-3 md:p-2 shadow-elevated grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 items-center text-left"
              >
                <div className="px-3 py-1.5 lg:border-r border-gray-100">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#68606E]">Occasion</label>
                  <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="w-full text-xs font-bold bg-transparent focus:outline-none">
                    <option value="all">Any Celebration</option>
                    <option value="bachelor">Bachelor Party</option>
                    <option value="bachelorette">Bachelorette</option>
                    <option value="pre-wedding">Pre-Wedding Shoot</option>
                    <option value="stays">Private Villa / Stay</option>
                    <option value="experiences">Experiences</option>
                  </select>
                </div>
                <div className="px-3 py-1.5 lg:border-r border-gray-100">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#68606E]">Destination</label>
                  <select
                    value={destCity}
                    onChange={(e) => { setDestCity(e.target.value); setSelectedCity(e.target.value); }}
                    className="w-full text-xs font-bold bg-transparent focus:outline-none"
                  >
                    <option value="All">All Destinations</option>
                    {domesticDests.map((d) => (
                      <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div className="px-3 py-1.5 lg:border-r border-gray-100">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#68606E]">Date</label>
                  <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full text-xs font-bold bg-transparent focus:outline-none" />
                </div>
                <div className="px-3 py-1.5 lg:border-r border-gray-100">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#68606E]">Guests</label>
                  <input type="number" min={1} max={100} value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full text-xs font-bold bg-transparent focus:outline-none tabular-nums" />
                </div>
                <div className="px-3 py-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#68606E]">Budget / Person</label>
                  <select value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full text-xs font-bold bg-transparent focus:outline-none tabular-nums">
                    <option value="8000">Under ₹8,000</option>
                    <option value="12000">Under ₹12,000</option>
                    <option value="15000">Under ₹15,000</option>
                    <option value="25000">Under ₹25,000</option>
                    <option value="100000">Any Budget</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="h-12 w-full rounded-2xl md:rounded-full bg-[#FF485B] hover:bg-[#E82E42] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-coral"
                >
                  <Search className="w-4 h-4" /> Search
                </button>
              </form>
            ) : (
              <form
                onSubmit={handleNaturalSearch}
                className="bg-white text-[#222222] rounded-3xl p-2.5 shadow-elevated flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
              >
                <input
                  value={nlQuery}
                  onChange={(e) => setNlQuery(e.target.value)}
                  placeholder='e.g. "Plan a bachelor party in Goa for 10 friends under ₹15,000 per person."'
                  className="flex-1 px-4 py-3 text-sm font-medium bg-transparent focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-[#FF485B] hover:bg-[#E82E42] text-white text-sm font-bold flex items-center justify-center gap-2 shrink-0"
                >
                  <Wand2 className="w-4 h-4" /> Plan My Mehfil
                </button>
              </form>
            )}
          </div>

          {/* 3 Primary Customer Journeys directly below hero */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-3 max-w-4xl mx-auto text-left">
            {[
              { title: 'Explore Experiences', desc: 'Inspiration & ready-made packages', icon: Compass, action: () => navigate('explore'), accent: 'bg-white text-[#222222]' },
              { title: 'Build My Own', desc: 'Pick villa, DJ, chef, shoot & transport', icon: Hammer, action: () => navigate('builder'), accent: 'bg-white text-[#222222]' },
              { title: 'Plan It For Me', desc: 'Share budget & get AI or organiser quotes', icon: Wand2, action: () => navigate('ai-planner'), accent: 'bg-[#FF485B] text-white' },
            ].map((j) => {
              const Icon = j.icon;
              return (
                <button
                  key={j.title}
                  onClick={j.action}
                  className={`group rounded-2xl p-4 flex items-center justify-between gap-3 transition-transform hover:-translate-y-0.5 shadow-card ${j.accent}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${j.title === 'Plan It For Me' ? 'bg-white/20' : 'bg-[#FBF3F8] text-[#491039]'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-sm leading-tight">{j.title}</div>
                      <div className={`text-[11px] mt-0.5 truncate ${j.title === 'Plan It For Me' ? 'text-white/85' : 'text-[#68606E]'}`}>{j.desc}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 1. What are you celebrating? */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">What are you celebrating?</h2>
              <p className="text-sm text-[#68606E] mt-1">Party & Studios launch first, with stays, experiences & moments ready to customize.</p>
            </div>
            <button onClick={() => navigate('explore')} className="text-xs font-bold text-[#491039] hover:text-[#FF485B] whitespace-nowrap flex items-center gap-1">
              See all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {OCCASION_TILES.map((t) => (
              <button
                key={t.key}
                onClick={() => {
                  if (t.vertical === 'studios') navigate('studios');
                  else if (t.vertical === 'party') {
                    setListingFilters({ category: t.key === 'bachelorette' ? 'bachelorette' : 'bachelor' });
                    navigate('party');
                  } else navigate(t.vertical as any);
                }}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden text-left shadow-soft hover:shadow-card transition-all"
              >
                <img src={t.image} alt={t.label} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#210519]/90 via-[#210519]/20 to-transparent" />
                <div className="absolute bottom-3 inset-x-3 text-white">
                  <div className="font-bold text-sm leading-tight">{t.label}</div>
                  <div className="text-[11px] text-white/80 mt-0.5 line-clamp-1">{t.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 2. Plan My Mehfil with AI */}
        <section className="rounded-3xl bg-[#491039] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-elevated">
          <div className="lg:col-span-7 p-7 sm:p-11 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold">
              <Wand2 className="w-3.5 h-3.5 text-[#FF485B]" /> Conversational Planner • English / Hindi / Hinglish
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Plan My Mehfil with AI.
            </h2>
            <p className="text-sm sm:text-base text-white/80 max-w-xl">
              Just describe your vibe, group size, city & budget. Modify instantly with commands like <em>“Remove the DJ”</em>, <em>“Change Goa to Lonavala”</em> or <em>“Add a yacht party”</em> — backed by real database prices, never guessed numbers.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                '10 friends from Vapi, ₹12k/person, pool villa + DJ',
                'Royal pre-wedding shoot in Udaipur under ₹50k',
                'Change Goa to Lonavala & add transport',
              ].map((chip) => (
                <button
                  key={chip}
                  onClick={() => navigate('ai-planner', { q: chip })}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors"
                >
                  “{chip}”
                </button>
              ))}
            </div>
            <button
              onClick={() => navigate('ai-planner')}
              className="px-6 py-3 rounded-full bg-[#FF485B] hover:bg-[#E82E42] text-white text-sm font-bold inline-flex items-center gap-2 shadow-coral"
            >
              Open AI Planner <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-5 h-64 lg:h-full relative">
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80"
              alt="Private pool villa celebration"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-3.5 text-[#222222] shadow-card">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#FF485B]">Sample Output • Best Value</div>
              <div className="text-sm font-bold mt-0.5">Casa Coral Cliffs — Goa (10 pax)</div>
              <div className="text-xs text-[#68606E] flex justify-between mt-1 tabular-nums">
                <span>Villa + BBQ + DJ + Van</span>
                <strong className="text-[#491039]">₹7,800 / person</strong>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Trending Near You */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">
                Trending {selectedCity === 'All' ? 'Across India' : `Near ${selectedCity}`}
              </h2>
              <p className="text-sm text-[#68606E] mt-1">Deduplicated canonical listings — when 20 organisers offer the same villa, you see 1 clean card.</p>
            </div>
            <button onClick={() => navigate('explore')} className="text-xs font-bold text-[#491039] hover:text-[#FF485B] flex items-center gap-1 whitespace-nowrap">
              View marketplace <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {shownTrending.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} onOpenOffers={setOffersPkg} />
            ))}
          </div>
        </section>

        {/* 4. Explore by Mood */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">Explore by Mood</h2>
              <p className="text-sm text-[#68606E] mt-1">Pick a vibe first. We’ll match properties, packages & services around it.</p>
            </div>
            <button onClick={() => navigate('moods')} className="text-xs font-bold text-[#491039] hover:text-[#FF485B] whitespace-nowrap">
              All 12 moods →
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {MOODS.slice(0, 12).map((m) => (
              <button
                key={m.slug}
                onClick={() => navigate('moods', { mood: m.slug })}
                className="group relative h-28 rounded-2xl overflow-hidden text-left shadow-soft hover:shadow-card transition-all"
              >
                <img src={m.image} alt={m.label} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute bottom-2.5 inset-x-3 text-white">
                  <div className="font-bold text-xs sm:text-sm leading-tight">{m.label}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 5. Popular Celebration Packages */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">Popular Celebration Packages</h2>
              <p className="text-sm text-[#68606E] mt-1">Ready-made, transparent packages with itemised inclusions & cancellation clarity. (Demo data)</p>
            </div>
            <button onClick={() => navigate('party')} className="text-xs font-bold text-[#491039] hover:text-[#FF485B] whitespace-nowrap">
              All parties →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {allPkgs.filter((p) => p.vertical === 'party').slice(0, 4).map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} onOpenOffers={setOffersPkg} />
            ))}
          </div>
        </section>

        {/* 6. Watch & Book (Reels) */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">Watch & Book</h2>
              <p className="text-sm text-[#68606E] mt-1">Vertical discovery reels linked directly to bookable villas, shoots & trips. Muted by default.</p>
            </div>
            <button onClick={() => navigate('reels')} className="text-xs font-bold text-[#FF485B] whitespace-nowrap flex items-center gap-1">
              Open full feed <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {reels.map((r) => (
              <button
                key={r.id}
                onClick={() => navigate('reels', { id: r.id })}
                className="group relative w-48 sm:w-52 shrink-0 aspect-[9/16] rounded-2xl overflow-hidden text-left shadow-card bg-[#210519]"
              >
                <img src={r.poster_image} alt={r.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />
                <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-[#491039] fill-[#491039] ml-0.5" />
                </div>
                <div className="absolute bottom-3 inset-x-3 text-white space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF485B]">{r.category}</span>
                  <div className="text-sm font-bold leading-snug line-clamp-2">{r.title}</div>
                  <div className="flex items-center justify-between text-[11px] text-white/85 pt-0.5 tabular-nums">
                    <span>{r.location}</span>
                    <span className="font-bold">{r.price_label}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 7. Explore Destinations */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">Explore Destinations</h2>
              <p className="text-sm text-[#68606E] mt-1">16 live demo domestic destinations across Gujarat, West Coast, Rajasthan & Mountains — plus 6 upcoming international hubs.</p>
            </div>
            <button onClick={() => navigate('destinations')} className="text-xs font-bold text-[#491039] hover:text-[#FF485B] whitespace-nowrap">
              View all 22 →
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {domesticDests.slice(0, 8).map((d) => (
              <button
                key={d.id}
                onClick={() => navigate('destination-detail', { slug: d.slug })}
                className="group space-y-2 text-left"
              >
                <div className="aspect-square rounded-2xl overflow-hidden bg-[#F9EFE2] shadow-soft">
                  <img src={d.hero_image} alt={d.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div>
                  <div className="font-bold text-xs text-[#222222] group-hover:text-[#491039]">{d.name}</div>
                  <div className="text-[10px] text-[#68606E] tabular-nums">{d.packages_count} listings</div>
                </div>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#68606E] mr-1">Coming Soon Intl:</span>
            {intlDests.map((d) => (
              <button
                key={d.id}
                onClick={() => navigate('destination-detail', { slug: d.slug })}
                className="px-3 py-1 rounded-full bg-white border border-[#491039]/12 text-xs font-semibold text-[#491039] hover:border-[#FF485B]"
              >
                {d.name}
              </button>
            ))}
          </div>
        </section>

        {/* 8. Pre-Wedding Inspiration (Mehfil Studios) */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF485B]">Mehfil Studios</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#222222] mt-0.5">Pre-Wedding Inspiration</h2>
              <p className="text-sm text-[#68606E] mt-1">Pinterest-style concepts with transparent deliverables. Tap any frame to Book This Look.</p>
            </div>
            <button onClick={() => navigate('studios')} className="px-4 py-2 rounded-full bg-[#491039] text-white text-xs font-bold whitespace-nowrap">
              Open Studios
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STUDIO_CONCEPTS.slice(0, 8).map((c, idx) => (
              <button
                key={c.slug}
                onClick={() => navigate('studios', { concept: c.slug })}
                className={`group relative rounded-2xl overflow-hidden text-left shadow-soft ${idx === 0 || idx === 5 ? 'md:row-span-2 aspect-[3/4] md:aspect-auto' : 'aspect-[4/3]'}`}
              >
                <img src={c.image} alt={c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 inset-x-3 text-white">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF77]">{c.city}</div>
                  <div className="font-serif text-lg font-semibold leading-tight">{c.name}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 9. Experiences Within Your Budget */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">Experiences Within Your Budget</h2>
              <p className="text-sm text-[#68606E] mt-1">Filter instant options by per-person spend.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[6000, 10000, 15000, 25000].map((cap) => (
                <button
                  key={cap}
                  onClick={() => setBudgetCap(cap)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold tabular-nums transition-colors ${
                    budgetCap === cap ? 'bg-[#491039] text-white' : 'bg-white border border-[#491039]/15 text-[#222222] hover:border-[#491039]'
                  }`}
                >
                  Under ₹{cap.toLocaleString('en-IN')}/pp
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {budgetItems.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} onOpenOffers={setOffersPkg} />
            ))}
          </div>
        </section>

        {/* 10. Build Your Own Mehfil */}
        <section className="rounded-3xl bg-white border border-[#491039]/10 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center shadow-card">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF3F8] text-[#491039] text-xs font-bold">
              <Hammer className="w-3.5 h-3.5 text-[#FF485B]" /> 14-Step Custom Builder + Compatibility Engine
            </span>
            <h2 className="text-3xl font-extrabold text-[#222222] leading-tight">Build Your Own Mehfil.</h2>
            <p className="text-sm text-[#68606E] leading-relaxed">
              Combine your villa, catering, DJ, activities, photography, decor & transport. Our live compatibility engine flags guest capacity conflicts, loud-music curfews, overlapping hours & duplicate transport before you pay a rupee.
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-[#4C4552]">
              {['Skip optional steps freely', 'Live budget & per-person math', 'Save draft & resume later', 'Auto conflict detection'].map((x) => (
                <span key={x} className="flex items-center gap-1.5 font-semibold"><Check className="w-4 h-4 text-[#15803D]" /> {x}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={() => navigate('builder')} className="px-6 py-3 rounded-full bg-[#491039] hover:bg-[#340A29] text-white text-sm font-bold">
                Start Building
              </button>
              <button onClick={() => navigate('quotations')} className="px-6 py-3 rounded-full bg-[#FFF9F2] border border-[#491039]/20 text-[#491039] text-sm font-bold">
                Request Custom Quote
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: '1. Villa / Stay', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80' },
              { label: '2. Food & BBQ', img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80' },
              { label: '3. DJ & Sound', img: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80' },
              { label: '4. Photo & Reels', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80' },
            ].map((s) => (
              <div key={s.label} className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <img src={s.img} alt={s.label} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/35 flex items-end p-3">
                  <span className="text-white text-xs font-bold">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 11. Book Individual Services */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">Book Individual Services</h2>
              <p className="text-sm text-[#68606E] mt-1">Need just a photographer, private villa, DJ, caterer or Force Urbania? Book standalone.</p>
            </div>
            <button onClick={() => navigate('experiences')} className="text-xs font-bold text-[#491039] hover:text-[#FF485B]">All services →</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {[
              { label: 'Photographers', cat: 'photography', icon: Camera, note: '30 demo studios' },
              { label: 'Private Villas', cat: 'accommodation', icon: Home, note: '42 properties' },
              { label: 'DJs & Entertainment', cat: 'entertainment', icon: Music, note: '15 demo acts' },
              { label: 'Catering & Chefs', cat: 'food', icon: Utensils, note: '15 kitchens' },
              { label: 'Yachts & Water', cat: 'activities', icon: Waves, note: 'Curated charters' },
              { label: 'Transportation', cat: 'transportation', icon: Car, note: '10 fleet partners' },
              { label: 'Makeup Artists', cat: 'makeup', icon: Sparkles, note: '15 demo MUAs' },
              { label: 'Group Circle Split', cat: 'circle', icon: Heart, note: 'Vote & sponsor' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => (item.cat === 'circle' ? navigate('circle') : navigate('builder', { stepCategory: item.cat }))}
                  className="bg-white rounded-2xl p-4 border border-[#491039]/10 hover:border-[#FF485B]/60 text-left shadow-soft hover:shadow-card transition-all flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FBF3F8] text-[#491039] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-xs sm:text-sm text-[#222222] truncate">{item.label}</div>
                    <div className="text-[11px] text-[#68606E]">{item.note}</div>
                  </div>
                </button>
              );
            })}
          </div>
          {services.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {services.slice(0, 4).map((s) => (
                <button
                  key={s.id}
                  onClick={() => navigate('builder', { preselectServiceId: s.id })}
                  className="bg-white rounded-2xl overflow-hidden border border-[#491039]/10 text-left hover:shadow-card transition-all"
                >
                  <img src={s.image} alt={s.name} loading="lazy" className="w-full h-32 object-cover" />
                  <div className="p-3.5">
                    <span className="text-[10px] font-bold uppercase text-[#FF485B]">{s.category} • {s.city}</span>
                    <h4 className="font-bold text-xs text-[#222222] line-clamp-1 mt-0.5">{s.name}</h4>
                    <div className="text-sm font-extrabold text-[#491039] mt-1 tabular-nums">
                      ₹{s.price.toLocaleString('en-IN')} <span className="text-[10px] font-normal text-[#68606E]">{s.pricing_unit}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* 12. Luxury & Signature Experiences */}
        <section className="rounded-3xl bg-[#210519] text-white p-7 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D4AF77]">
                <Crown className="w-4 h-4" /> Mehfil Signature
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">Exclusive estates & concierge celebrations</h2>
            </div>
            <button onClick={() => navigate('signature')} className="px-5 py-2.5 rounded-full bg-[#D4AF77] text-[#210519] text-xs font-bold whitespace-nowrap">
              Explore Signature
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {signature.map((s) => (
              <button
                key={s.id}
                onClick={() => navigate('package-details', { id: s.id })}
                className="group rounded-2xl overflow-hidden bg-white/5 border border-[#D4AF77]/25 hover:border-[#D4AF77] text-left transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={s.cover_image} alt={s.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4 space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-[#D4AF77] font-bold flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {s.city}
                  </span>
                  <div className="font-serif text-base font-semibold line-clamp-1">{s.title}</div>
                  <div className="text-sm font-bold text-[#D4AF77] tabular-nums">₹{s.selling_price.toLocaleString('en-IN')}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 13. Recently Viewed & 14. Saved Experiences */}
        {(recentItems.length > 0 || savedItems.length > 0) && (
          <div className="space-y-14">
            {recentItems.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#222222]">Recently Viewed</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {recentItems.slice(0, 4).map((p) => (
                    <PackageCard key={p.id} pkg={p} onOpenOffers={setOffersPkg} />
                  ))}
                </div>
              </section>
            )}
            {savedItems.length > 0 && (
              <section className="space-y-4">
                <div className="flex items-end justify-between">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#222222]">Saved Experiences</h2>
                  <button onClick={() => navigate('saved')} className="text-xs font-bold text-[#FF485B]">Manage wishlist →</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {savedItems.map((p) => (
                    <PackageCard key={p.id} pkg={p} onOpenOffers={setOffersPkg} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* 15. Real Celebrations and Reviews */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">Celebration Stories</h2>
              <p className="text-xs text-[#68606E] mt-1">Sample demonstration reviews clearly tagged until live customer bookings go live.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {reviews.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl p-5 border border-[#491039]/10 shadow-soft flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-0.5 text-[#FF485B] text-xs font-bold tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#FF485B]" /> {r.rating}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF9F2] text-[#68606E]">DEMO</span>
                  </div>
                  <p className="text-xs text-[#4C4552] leading-relaxed">“{r.comment}”</p>
                </div>
                <div className="flex items-center gap-2.5 pt-2 border-t border-gray-100">
                  {r.user_avatar && <img src={r.user_avatar} alt={r.user_name} className="w-8 h-8 rounded-full object-cover" />}
                  <div>
                    <div className="text-xs font-bold text-[#222222]">{r.user_name}</div>
                    <div className="text-[10px] text-[#68606E]">{r.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 16. Become a Mehfil Partner */}
        <section className="rounded-3xl bg-[#F9EFE2] border border-[#491039]/10 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#491039]">
              <Briefcase className="w-4 h-4 text-[#FF485B]" /> Mehfil Partner & Organiser Ecosystem
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">Own a villa, studio, DJ crew or event agency?</h2>
            <p className="text-sm text-[#68606E]">
              Category-specific onboarding, fair explainable rankings, organiser margin tools, private supplier directories, and transparent settlements.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button onClick={() => navigate('partner')} className="px-5 py-3 rounded-full bg-[#491039] text-white text-xs font-bold hover:bg-[#340A29]">
              Become a Partner
            </button>
            <button onClick={() => navigate('organiser')} className="px-5 py-3 rounded-full bg-white border border-[#491039]/20 text-[#491039] text-xs font-bold hover:border-[#491039]">
              Organiser Portal
            </button>
          </div>
        </section>
      </div>

      {offersPkg && <OffersModal pkg={offersPkg} onClose={() => setOffersPkg(null)} />}
    </div>
  );
};
