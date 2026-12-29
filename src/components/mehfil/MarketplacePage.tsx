import React, { useEffect, useState, useCallback } from 'react';
import { SlidersHorizontal, Grid, Map as MapIcon, X, RotateCcw, MapPin, Search } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import { MOODS } from '../../config/brandConfig';
import type { MehfilPackage } from '../../types/mehfil';
import { PackageCard } from './PackageCard';
import { Pagination } from './Pagination';
import { OffersModal } from './OffersModal';

interface MarketplacePageProps {
  vertical?: string;
  title: string;
  subtitle: string;
  initialMood?: string;
}

export const MarketplacePage: React.FC<MarketplacePageProps> = ({ vertical = 'all', title, subtitle, initialMood }) => {
  const { destinations, listingFilters, setListingFilters, selectedCity, navigate } = useMehfil();
  const [items, setItems] = useState<MehfilPackage[]>([]);
  const [total, setTotal] = useState(0);
  const [rawCount, setRawCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [mobileFilters, setMobileFilters] = useState(false);
  const [offersPkg, setOffersPkg] = useState<MehfilPackage | null>(null);

  const [city, setCity] = useState<string>(listingFilters.city || (selectedCity !== 'All' ? selectedCity : 'all'));
  const [searchQ, setSearchQ] = useState<string>('');
  const [mood, setMood] = useState<string>(initialMood || 'all');
  const [category, setCategory] = useState<string>(listingFilters.category || 'all');
  const [maxPP, setMaxPP] = useState<string>(listingFilters.max_pp ? String(listingFilters.max_pp) : '');
  const [guests, setGuests] = useState<string>(listingFilters.guests ? String(listingFilters.guests) : '');
  const [hasPool, setHasPool] = useState(false);
  const [hasDj, setHasDj] = useState(false);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [hasTransport, setHasTransport] = useState(false);
  const [instantOnly, setInstantOnly] = useState(false);
  const [flex, setFlex] = useState('all');
  const [food, setFood] = useState('all');
  const [minRating, setMinRating] = useState('');
  const [dedupe, setDedupe] = useState(true);
  const [sort, setSort] = useState('recommended');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  useEffect(() => {
    if (initialMood) setMood(initialMood);
  }, [initialMood]);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const usp = new URLSearchParams();
      if (vertical !== 'all') usp.set('vertical', vertical);
      if (category !== 'all') usp.set('category', category);
      if (city !== 'all') usp.set('city', city);
      if (mood !== 'all') usp.set('mood', mood);
      if (searchQ.trim()) usp.set('q', searchQ.trim());
      if (maxPP) usp.set('max_pp', maxPP);
      if (guests) usp.set('guests', guests);
      if (hasPool) usp.set('has_pool', '1');
      if (hasDj) usp.set('has_dj', '1');
      if (hasPhoto) usp.set('has_photo', '1');
      if (hasTransport) usp.set('has_transport', '1');
      if (instantOnly) usp.set('instant', '1');
      if (flex !== 'all') usp.set('flex', flex);
      if (food !== 'all') usp.set('food', food);
      if (minRating) usp.set('min_rating', minRating);
      usp.set('dedupe', dedupe ? 'true' : 'false');
      usp.set('sort', sort);
      usp.set('page', String(page));
      usp.set('page_size', String(pageSize));
      const res = await api.get(`/api/packages?${usp.toString()}`);
      setItems(res.items || []);
      setTotal(res.total || 0);
      setRawCount(res.raw_listings_count || 0);
    } finally {
      setLoading(false);
    }
  }, [vertical, category, city, mood, searchQ, maxPP, guests, hasPool, hasDj, hasPhoto, hasTransport, instantOnly, flex, food, minRating, dedupe, sort, page, pageSize]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const resetAll = () => {
    setCity('all'); setSearchQ(''); setMood('all'); setCategory('all'); setMaxPP(''); setGuests('');
    setHasPool(false); setHasDj(false); setHasPhoto(false); setHasTransport(false); setInstantOnly(false);
    setFlex('all'); setFood('all'); setMinRating(''); setSort('recommended'); setPage(1);
    setListingFilters({});
  };

  const filterPanel = (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-bold text-sm text-[#222222]">Filters</span>
        <button onClick={resetAll} className="text-[#FF485B] font-bold flex items-center gap-1">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      <div>
        <label className="font-bold text-[#68606E] block mb-1">Destination</label>
        <select value={city} onChange={(e) => { setCity(e.target.value); setPage(1); }} className="w-full p-2.5 rounded-xl bg-white border border-[#491039]/15 font-semibold">
          <option value="all">All Destinations</option>
          {destinations.filter((d) => !d.is_international).map((d) => (
            <option key={d.id} value={d.name}>{d.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="font-bold text-[#68606E] block mb-1">Occasion / Sub-category</label>
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} className="w-full p-2.5 rounded-xl bg-white border border-[#491039]/15 font-semibold">
          <option value="all">All</option>
          <option value="bachelor">Bachelor Party</option>
          <option value="bachelorette">Bachelorette Party</option>
          <option value="pre-wedding">Pre-Wedding Shoot</option>
          <option value="stays">Stays & Villas</option>
          <option value="experiences">Experiences</option>
          <option value="signature">Signature</option>
          <option value="moments">Moments</option>
        </select>
      </div>

      <div>
        <label className="font-bold text-[#68606E] block mb-1">Mood</label>
        <select value={mood} onChange={(e) => { setMood(e.target.value); setPage(1); }} className="w-full p-2.5 rounded-xl bg-white border border-[#491039]/15 font-semibold">
          <option value="all">Any Mood</option>
          {MOODS.map((m) => (
            <option key={m.slug} value={m.slug}>{m.label}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="font-bold text-[#68606E] block mb-1">Max ₹/person</label>
          <input type="number" placeholder="15000" value={maxPP} onChange={(e) => { setMaxPP(e.target.value); setPage(1); }} className="w-full p-2 rounded-xl bg-white border border-[#491039]/15 font-semibold tabular-nums" />
        </div>
        <div>
          <label className="font-bold text-[#68606E] block mb-1">Guests</label>
          <input type="number" placeholder="10" value={guests} onChange={(e) => { setGuests(e.target.value); setPage(1); }} className="w-full p-2 rounded-xl bg-white border border-[#491039]/15 font-semibold tabular-nums" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="font-bold text-[#68606E] block mb-1">Food</label>
          <select value={food} onChange={(e) => { setFood(e.target.value); setPage(1); }} className="w-full p-2 rounded-xl bg-white border border-[#491039]/15 font-semibold">
            <option value="all">Any</option>
            <option value="veg">Veg</option>
            <option value="jain">Jain</option>
            <option value="non-veg">Non-Veg</option>
          </select>
        </div>
        <div>
          <label className="font-bold text-[#68606E] block mb-1">Flexibility</label>
          <select value={flex} onChange={(e) => { setFlex(e.target.value); setPage(1); }} className="w-full p-2 rounded-xl bg-white border border-[#491039]/15 font-semibold">
            <option value="all">Any</option>
            <option value="Flexible">Flexible</option>
            <option value="Moderate">Moderate</option>
          </select>
        </div>
      </div>

      <div>
        <label className="font-bold text-[#68606E] block mb-1">Min Rating</label>
        <select value={minRating} onChange={(e) => { setMinRating(e.target.value); setPage(1); }} className="w-full p-2 rounded-xl bg-white border border-[#491039]/15 font-semibold">
          <option value="">Any rating</option>
          <option value="4.5">4.5+ ★</option>
          <option value="4.8">4.8+ ★</option>
        </select>
      </div>

      <div className="space-y-2 pt-2 border-t border-gray-100">
        {[
          ['Private Pool', hasPool, setHasPool],
          ['DJ / Entertainment', hasDj, setHasDj],
          ['Photography Included', hasPhoto, setHasPhoto],
          ['Transportation', hasTransport, setHasTransport],
          ['Instant Confirmation', instantOnly, setInstantOnly],
          ['Group duplicate villa offers', dedupe, setDedupe],
        ].map(([label, val, setter]: any) => (
          <label key={label} className="flex items-center gap-2 cursor-pointer font-semibold text-[#222222]">
            <input type="checkbox" checked={val} onChange={(e) => { setter(e.target.checked); setPage(1); }} className="rounded accent-[#491039] w-4 h-4" />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#222222]">{title}</h1>
          <p className="text-sm text-[#68606E] mt-1">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-[#68606E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={searchQ}
              onChange={(e) => { setSearchQ(e.target.value); setPage(1); }}
              placeholder="Search villa, city, theme..."
              className="w-full pl-9 pr-3 py-2.5 rounded-full bg-white border border-[#491039]/15 text-xs font-semibold focus:outline-none focus:border-[#491039]"
            />
          </div>
          <button
            onClick={() => setMobileFilters(true)}
            className="lg:hidden p-2.5 rounded-full bg-white border border-[#491039]/15"
            aria-label="Open filters"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#491039]" />
          </button>
        </div>
      </div>

      {/* Mood strip if moods page */}
      {vertical === 'all' && initialMood !== undefined && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => { setMood('all'); setPage(1); }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 ${mood === 'all' ? 'bg-[#491039] text-white' : 'bg-white border border-[#491039]/15'}`}
          >
            All Moods
          </button>
          {MOODS.map((m) => (
            <button
              key={m.slug}
              onClick={() => { setMood(m.slug); setPage(1); }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 ${mood === m.slug ? 'bg-[#FF485B] text-white' : 'bg-white border border-[#491039]/15 hover:border-[#491039]'}`}
            >
              {m.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 bg-white rounded-2xl p-5 border border-[#491039]/10 shadow-soft">
            {filterPanel}
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-5">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl px-4 py-3 border border-[#491039]/10 shadow-soft">
            <div className="text-xs text-[#68606E] tabular-nums">
              <strong className="text-[#222222]">{total}</strong> unique experiences
              {dedupe && rawCount > total && (
                <span className="ml-1.5 px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039] font-bold">
                  {rawCount - total} duplicate villa offers grouped
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} className="px-3 py-1.5 rounded-xl bg-[#FFF9F2] border border-[#491039]/15 text-xs font-bold">
                <option value="recommended">Sort: Recommended</option>
                <option value="best_value">Best Value</option>
                <option value="price_low">Lowest Total Price</option>
                <option value="price_high">Highest Total Price</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
                <option value="recent">Recently Added</option>
              </select>
              <div className="flex rounded-xl border border-[#491039]/15 overflow-hidden">
                <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-[#491039] text-white' : 'bg-white text-[#222222]'}`} aria-label="Grid view">
                  <Grid className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => setViewMode('map')} className={`p-2 ${viewMode === 'map' ? 'bg-[#491039] text-white' : 'bg-white text-[#222222]'}`} aria-label="Map view">
                  <MapIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-[#491039]/5" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#491039]/10 space-y-3">
              <h3 className="text-lg font-bold text-[#222222]">No matching experiences right now</h3>
              <p className="text-xs text-[#68606E] max-w-md mx-auto">Try relaxing filters, choosing All Destinations, or request a custom quotation from our organisers.</p>
              <div className="flex justify-center gap-2 pt-2">
                <button onClick={resetAll} className="px-5 py-2.5 rounded-full bg-[#491039] text-white text-xs font-bold">Reset Filters</button>
                <button onClick={() => navigate('quotations')} className="px-5 py-2.5 rounded-full bg-[#FFF1F2] text-[#C41D31] text-xs font-bold">Request Custom Quote</button>
              </div>
            </div>
          ) : viewMode === 'map' ? (
            <div className="bg-white rounded-3xl border border-[#491039]/10 overflow-hidden shadow-card">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between text-xs">
                <span className="font-bold text-[#222222]">Interactive Regional Pin Explorer (Demo Coordinates — Mapbox/Google Maps optional)</span>
                <span className="text-[#68606E]">{items.length} pins on page</span>
              </div>
              <div className="relative h-[420px] bg-gradient-to-br from-[#F9EFE2] via-[#FFF9F2] to-[#FBF3F8] p-6 overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#491039 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
                <div className="relative h-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 content-center">
                  {items.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => navigate('package-details', { id: p.id })}
                      className="bg-white hover:bg-[#491039] hover:text-white rounded-2xl p-3 text-left shadow-card transition-all group border border-[#491039]/15"
                    >
                      <div className="flex items-center gap-1 text-[10px] font-bold text-[#FF485B] group-hover:text-[#D4AF77]">
                        <MapPin className="w-3 h-3" /> {p.city}
                      </div>
                      <div className="text-xs font-bold line-clamp-1 mt-0.5">{p.title}</div>
                      <div className="text-xs font-extrabold text-[#491039] group-hover:text-white mt-1 tabular-nums">
                        ₹{p.selling_price.toLocaleString('en-IN')}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {items.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} onOpenOffers={setOffersPkg} />
              ))}
            </div>
          )}

          <Pagination
            page={page}
            pageSize={pageSize}
            total={total}
            onPage={(p) => { setPage(p); window.scrollTo({ top: 120, behavior: 'smooth' }); }}
            onPageSize={(s) => { setPageSize(s); setPage(1); }}
          />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilters && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50 flex items-end">
          <div className="bg-[#FFF9F2] w-full max-h-[85vh] overflow-y-auto rounded-t-3xl p-5 space-y-4">
            <div className="flex justify-end">
              <button onClick={() => setMobileFilters(false)} className="p-1.5 rounded-full bg-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            {filterPanel}
            <button onClick={() => setMobileFilters(false)} className="w-full py-3 rounded-full bg-[#491039] text-white text-sm font-bold">
              Show {total} Results
            </button>
          </div>
        </div>
      )}

      {offersPkg && <OffersModal pkg={offersPkg} onClose={() => setOffersPkg(null)} />}
    </div>
  );
};
