import React, { useState, useMemo } from 'react';
import { 
  Heart, 
  Star, 
  MapPin, 
  SlidersHorizontal, 
  Grid, 
  List, 
  CheckCircle2, 
  Sparkles, 
  Search, 
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Layers,
  ArrowRight,
  Plus
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { POPULAR_DESTINATIONS } from '../../data/mockData';
import { ExperiencePackage, ExperienceType } from '../../types';
import { NumberedPagination } from '../common/NumberedPagination';

interface MarketplaceListingProps {
  category: ExperienceType;
  pageTitle: string;
  pageSubtitle: string;
}

export const MarketplaceListing: React.FC<MarketplaceListingProps> = ({ 
  category, 
  pageTitle, 
  pageSubtitle 
}) => {
  const { 
    packages, 
    selectedCity, 
    setSelectedCity, 
    setActiveView, 
    toggleWishlist, 
    isInWishlist
  } = useMarketplace();

  // Filters state — explicitly default to 'all' so no silent city lock occurs
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [minBudget, setMinBudget] = useState<number>(2000);
  const [maxBudget, setMaxBudget] = useState<number>(1000000);
  const [photographyStyle, setPhotographyStyle] = useState<string>('all');
  const [customerSegmentFilter, setCustomerSegmentFilter] = useState<string>('all');
  const [durationFilter, setDurationFilter] = useState<string>('all');
  const [indoorOutdoor, setIndoorOutdoor] = useState<string>('all');
  const [venueTypeFilter, setVenueTypeFilter] = useState<string>('all');
  const [droneOnly, setDroneOnly] = useState<boolean>(false);
  const [makeupOnly, setMakeupOnly] = useState<boolean>(false);
  const [poolOnly, setPoolOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-low' | 'price-high' | 'rating' | 'reviews'>('recommended');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [keywordSearch, setKeywordSearch] = useState('');

  // Pagination state: Numbered pagination with selectable page size
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(12);

  const resetAllFilters = () => {
    setCityFilter('all');
    setMinBudget(2000);
    setMaxBudget(1000000);
    setPhotographyStyle('all');
    setCustomerSegmentFilter('all');
    setDurationFilter('all');
    setIndoorOutdoor('all');
    setVenueTypeFilter('all');
    setDroneOnly(false);
    setMakeupOnly(false);
    setPoolOnly(false);
    setKeywordSearch('');
    setCurrentPage(1);
    setSortBy('recommended');
  };

  // Filter packages
  const filteredPackages = useMemo(() => {
    return packages.filter(pkg => {
      // Category match
      if (pkg.category !== category) return false;

      // Explicit City match (All Destinations returns all)
      if (cityFilter !== 'all' && pkg.location.toLowerCase() !== cityFilter.toLowerCase()) {
        return false;
      }

      // Budget match - accommodates ₹2,999 to ₹9,99,999+
      if (pkg.price < minBudget || pkg.price > maxBudget) return false;

      // Customer Segment match
      if (customerSegmentFilter !== 'all' && pkg.customerSegment !== customerSegmentFilter) {
        return false;
      }

      // Photography Style match
      if (photographyStyle !== 'all' && pkg.photographyStyle !== photographyStyle) {
        return false;
      }

      // Duration match
      if (durationFilter !== 'all') {
        if (durationFilter === 'half-day' && (pkg.durationHours || 0) > 6) return false;
        if (durationFilter === 'full-day' && ((pkg.durationHours || 0) <= 6 || pkg.durationDays > 1)) return false;
        if (durationFilter === 'multi-day' && pkg.durationDays <= 1) return false;
      }

      // Indoor / Outdoor
      if (indoorOutdoor !== 'all' && pkg.indoorOutdoor && pkg.indoorOutdoor !== indoorOutdoor && pkg.indoorOutdoor !== 'Both') {
        return false;
      }

      // Venue type
      if (venueTypeFilter !== 'all' && pkg.venueType && !pkg.venueType.toLowerCase().includes(venueTypeFilter.toLowerCase())) {
        return false;
      }

      // Flags
      if (droneOnly && !pkg.hasDrone) return false;
      if (makeupOnly && !pkg.hasMakeup) return false;
      if (poolOnly && !pkg.hasPool) return false;

      // Keyword
      if (keywordSearch.trim()) {
        const query = keywordSearch.toLowerCase();
        const matchesTitle = pkg.title.toLowerCase().includes(query);
        const matchesTagline = pkg.tagline.toLowerCase().includes(query);
        const matchesLocation = pkg.specificLocation.toLowerCase().includes(query);
        const matchesVendor = pkg.vendorName.toLowerCase().includes(query);
        if (!matchesTitle && !matchesTagline && !matchesLocation && !matchesVendor) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [
    packages, 
    category, 
    cityFilter, 
    minBudget,
    maxBudget, 
    customerSegmentFilter,
    photographyStyle, 
    durationFilter,
    venueTypeFilter, 
    indoorOutdoor, 
    droneOnly, 
    makeupOnly, 
    poolOnly, 
    keywordSearch, 
    sortBy
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredPackages.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPackages = filteredPackages.slice((safePage - 1) * pageSize, safePage * pageSize);

  // Collect unique available cities in dataset for current category
  const availableCities = useMemo(() => {
    const set = new Set<string>();
    packages.filter(p => p.category === category).forEach(p => set.add(p.location));
    return Array.from(set).sort();
  }, [packages, category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-20">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D4AF77]/30 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#721C3B]/10 text-[#721C3B] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF77]" />
            Verified Marketplace Listings & Vendor Directory
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#222222]">
            {pageTitle}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {pageSubtitle}
          </p>

          <div className="pt-2 flex flex-wrap gap-2 text-[11px] text-gray-500 font-medium">
            <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-gray-200">
              ⚡ 25 Distinct Package Tiers
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-gray-200">
              🛡️ 100+ Verified Vendor Listings
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-gray-200">
              💎 Range: ₹2,999 to ₹9,99,999+
            </span>
          </div>
        </div>

        {/* Search Bar in Header */}
        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
            <input 
              type="text"
              placeholder="Search by keywords, venue, style..."
              value={keywordSearch}
              onChange={(e) => {
                setKeywordSearch(e.target.value);
                setDisplayCount(12);
              }}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D4AF77]/40 text-xs font-medium focus:outline-none focus:border-[#721C3B] bg-[#FAF8F5]"
            />
          </div>
        </div>
      </div>

      {/* Main Grid: Sidebar Filters + Package Results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#D4AF77]/30 shadow-subtle space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <span className="font-serif font-bold text-base text-[#222222] flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#721C3B]" /> Filters
              </span>
              <button 
                onClick={resetAllFilters}
                className="text-xs font-semibold text-[#721C3B] hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset All
              </button>
            </div>

            {/* Destination Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#222222]">Destination City</label>
              <select 
                value={cityFilter}
                onChange={(e) => {
                  setCityFilter(e.target.value);
                  setDisplayCount(12);
                }}
                className="w-full text-xs font-semibold p-2.5 rounded-xl border border-gray-200 bg-[#FAF8F5] focus:outline-none focus:border-[#721C3B]"
              >
                <option value="all">All Destinations (All India & Int'l)</option>
                {availableCities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Customer Segment */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#222222]">Customer Segment</label>
              <select 
                value={customerSegmentFilter}
                onChange={(e) => {
                  setCustomerSegmentFilter(e.target.value);
                  setDisplayCount(12);
                }}
                className="w-full text-xs font-semibold p-2.5 rounded-xl border border-gray-200 bg-[#FAF8F5] focus:outline-none focus:border-[#721C3B]"
              >
                <option value="all">All Segments (Essential to Ultra Luxury)</option>
                <option value="Essential">Essential (₹2,999 - ₹4,999)</option>
                <option value="Budget">Budget (₹5,999 - ₹9,999)</option>
                <option value="Classic">Classic (₹12,999 - ₹29,999)</option>
                <option value="Mid-range">Mid-range (₹34,999 - ₹59,999)</option>
                <option value="Premium">Premium (₹69,999 - ₹99,999)</option>
                <option value="Luxury">Luxury (₹1,25,000 - ₹2,49,999)</option>
                <option value="Ultra Luxury">Ultra Luxury (₹4,99,999 - ₹9,99,999+)</option>
              </select>
            </div>

            {/* Budget Range Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#222222]">Max Budget</span>
                <span className="font-bold text-[#721C3B]">
                  {maxBudget >= 1000000 ? 'Any Budget (All Tiers)' : `Up to ₹${maxBudget.toLocaleString('en-IN')}`}
                </span>
              </div>
              <input 
                type="range"
                min={2000}
                max={1000000}
                step={5000}
                value={maxBudget}
                onChange={(e) => {
                  setMaxBudget(Number(e.target.value));
                  setDisplayCount(12);
                }}
                className="w-full accent-[#721C3B] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-medium">
                <span>₹2,999 (Mini)</span>
                <span>₹10,00,000+ (Crown Jewel)</span>
              </div>
            </div>

            {/* Photography Style */}
            {category === 'pre-wedding' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#222222]">Photography Style</label>
                <select 
                  value={photographyStyle}
                  onChange={(e) => {
                    setPhotographyStyle(e.target.value);
                    setDisplayCount(12);
                  }}
                  className="w-full text-xs font-medium p-2.5 rounded-xl border border-gray-200 bg-[#FAF8F5] focus:outline-none"
                >
                  <option value="all">All Photography Styles</option>
                  <option value="Candid">Candid Romantic</option>
                  <option value="Cinematic">Cinematic 4K Film</option>
                  <option value="Vintage Royal">Vintage Royal Heritage</option>
                  <option value="Editorial">Editorial High Fashion</option>
                  <option value="Natural Light">Natural Light & Botanical</option>
                </select>
              </div>
            )}

            {/* Duration */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#222222]">Shoot Duration</label>
              <select 
                value={durationFilter}
                onChange={(e) => {
                  setDurationFilter(e.target.value);
                  setDisplayCount(12);
                }}
                className="w-full text-xs font-medium p-2.5 rounded-xl border border-gray-200 bg-[#FAF8F5] focus:outline-none"
              >
                <option value="all">All Durations</option>
                <option value="half-day">Mini & Half-Day (1.5 - 6 Hours)</option>
                <option value="full-day">Full Day Production (8 - 12 Hours)</option>
                <option value="multi-day">Multi-Day Destination (2 - 5 Days)</option>
              </select>
            </div>

            {/* Indoor / Outdoor */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#222222]">Setting & Backdrops</label>
              <select 
                value={indoorOutdoor}
                onChange={(e) => {
                  setIndoorOutdoor(e.target.value);
                  setDisplayCount(12);
                }}
                className="w-full text-xs font-medium p-2.5 rounded-xl border border-gray-200 bg-[#FAF8F5] focus:outline-none"
              >
                <option value="all">All Settings</option>
                <option value="Outdoor">Scenic Outdoor & Heritage</option>
                <option value="Indoor">Studio / Palace Indoor</option>
                <option value="Both">Both Indoor & Outdoor</option>
              </select>
            </div>

            {/* Checkbox Inclusions */}
            <div className="space-y-2.5 pt-2 border-t border-gray-100">
              <label className="text-xs font-bold text-[#222222] block">Must Include</label>
              
              <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={droneOnly}
                  onChange={(e) => {
                    setDroneOnly(e.target.checked);
                    setDisplayCount(12);
                  }}
                  className="rounded accent-[#721C3B]"
                />
                <span>4K Aerial Drone Coverage</span>
              </label>

              <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={makeupOnly}
                  onChange={(e) => {
                    setMakeupOnly(e.target.checked);
                    setDisplayCount(12);
                  }}
                  className="rounded accent-[#721C3B]"
                />
                <span>Bridal Makeup & Hair Styling</span>
              </label>

              <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={poolOnly}
                  onChange={(e) => {
                    setPoolOnly(e.target.checked);
                    setDisplayCount(12);
                  }}
                  className="rounded accent-[#721C3B]"
                />
                <span>Waterfront / Pool / Lake View</span>
              </label>
            </div>

          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Numbered Pagination Control (Top & Bottom) */}
          <div className="bg-white rounded-2xl p-4 border border-[#D4AF77]/30 shadow-subtle flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs font-semibold text-gray-700">
              Showing <span className="font-bold text-[#721C3B]">{filteredPackages.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filteredPackages.length)}</span> of <span className="font-bold text-[#222222]">{filteredPackages.length}</span> curated experiences
              {cityFilter !== 'all' && <span className="ml-1 text-gray-500">in {cityFilter}</span>}
            </div>

            <div className="flex items-center gap-3">
              {/* Page Size Switcher */}
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                <span>Per page:</span>
                <div className="inline-flex rounded-lg border border-gray-200 p-0.5 bg-[#FAF8F5]">
                  {[12, 24, 48].map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        setPageSize(size);
                        setCurrentPage(1);
                      }}
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-all ${
                        pageSize === size 
                          ? 'bg-[#721C3B] text-white shadow-xs' 
                          : 'text-gray-600 hover:text-[#721C3B]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Filter Button */}
              <button 
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#D4AF77]/50 text-xs font-semibold text-[#721C3B]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              {/* Sort Dropdown */}
              <select 
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="text-xs font-semibold text-[#222222] bg-[#FAF8F5] border border-gray-200 rounded-xl px-3 py-1.5 focus:outline-none"
              >
                <option value="recommended">Featured & Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
              </select>

              {/* View Switcher */}
              <div className="hidden sm:flex items-center rounded-xl border border-gray-200 p-0.5 bg-[#FAF8F5]">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg ${viewMode === 'grid' ? 'bg-white shadow-sm text-[#721C3B]' : 'text-gray-400'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg ${viewMode === 'list' ? 'bg-white shadow-sm text-[#721C3B]' : 'text-gray-400'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Empty State with Intelligent Alternatives */}
          {filteredPackages.length === 0 && (
            <div className="bg-white rounded-3xl p-10 text-center border border-[#D4AF77]/30 shadow-card space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#D4AF77]/40 flex items-center justify-center mx-auto text-[#721C3B]">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#222222]">
                No experiences match your specific filters
              </h3>
              <p className="text-xs text-gray-600 max-w-md mx-auto leading-relaxed">
                We couldn't find listings matching your current criteria in {cityFilter === 'all' ? 'this price range' : cityFilter}. Try resetting filters or exploring our nearby destination networks.
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button 
                  onClick={resetAllFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F] transition-all"
                >
                  Clear All Filters (Show All 100+ Listings)
                </button>
                <button 
                  onClick={() => setActiveView('builder')}
                  className="px-5 py-2.5 rounded-xl border border-[#721C3B] text-[#721C3B] text-xs font-bold hover:bg-[#721C3B]/5 transition-all"
                >
                  Launch Custom Package Builder
                </button>
              </div>
            </div>
          )}

          {/* Grid View */}
          {viewMode === 'grid' && paginatedPackages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginatedPackages.map(pkg => (
                <div 
                  key={pkg.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#D4AF77]/30 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <img 
                      src={pkg.coverImage} 
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button 
                      onClick={() => toggleWishlist(pkg.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm text-[#721C3B] shadow-sm hover:scale-110 transition-transform"
                    >
                      <Heart className={`w-4 h-4 ${isInWishlist(pkg.id) ? 'fill-[#721C3B]' : ''}`} />
                    </button>
                    
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                      <div className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm text-[11px] font-bold text-[#222222] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#721C3B]" />
                        <span>{pkg.location}</span>
                      </div>
                      {pkg.customerSegment && (
                        <div className="px-2 py-1 rounded-md bg-[#721C3B]/90 backdrop-blur-sm text-[10px] font-bold text-[#FAF8F5]">
                          {pkg.customerSegment}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-[11px] font-bold text-[#721C3B] flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          {pkg.vendorName}
                        </span>
                        <div className="flex items-center gap-1 font-bold text-[#222222]">
                          <Star className="w-3.5 h-3.5 fill-[#D4AF77] text-[#D4AF77]" />
                          <span>{pkg.rating}</span>
                          <span className="text-[10px] text-gray-400">({pkg.reviewCount})</span>
                        </div>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-[#222222] group-hover:text-[#721C3B] transition-colors line-clamp-1">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">
                        {pkg.tagline}
                      </p>

                      {/* Transparent Package Deliverable Badges */}
                      <div className="mt-2.5 pt-2 border-t border-gray-100 flex flex-wrap gap-1.5 text-[10px] font-semibold text-gray-600">
                        {pkg.preWeddingSpecs ? (
                          <>
                            <span className="bg-[#FAF8F5] border border-gray-200 px-2 py-0.5 rounded">
                              📷 {pkg.preWeddingSpecs.photographersCount} Photo{pkg.preWeddingSpecs.videographersCount > 0 ? ` + ${pkg.preWeddingSpecs.videographersCount} Video` : ''}
                            </span>
                            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded">
                              ✨ {pkg.preWeddingSpecs.editedPhotosCount} Edited Stills
                            </span>
                            {pkg.preWeddingSpecs.reelsCount > 0 && (
                              <span className="bg-purple-50 text-purple-800 border border-purple-200 px-2 py-0.5 rounded">
                                🎬 {pkg.preWeddingSpecs.reelsCount} Reels
                              </span>
                            )}
                            <span className="bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded">
                              ⏱️ {pkg.durationHours}h ({pkg.preWeddingSpecs.outfitChanges} Outfits)
                            </span>
                          </>
                        ) : pkg.partySpecs ? (
                          <>
                            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded">
                              👥 {pkg.partySpecs.includedGuestCount} Guests Included
                            </span>
                            <span className="bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded">
                              💰 ~₹{pkg.partySpecs.perPersonEstimate}/head
                            </span>
                            {pkg.partySpecs.swimmingPoolAccess && (
                              <span className="bg-cyan-50 text-cyan-800 border border-cyan-200 px-2 py-0.5 rounded">
                                🏊 Pool Access
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="bg-gray-100 px-2 py-0.5 rounded">
                            ⏱️ {pkg.durationHours || pkg.durationDays * 6} Hours
                          </span>
                        )}
                      </div>

                      <div className="mt-2 space-y-1 text-[11px] text-gray-500">
                        {pkg.inclusions.slice(0, 2).map((inc, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF77] shrink-0" />
                            <span className="truncate">{inc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">
                          Starting From
                        </span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-serif text-xl font-bold text-[#721C3B]">
                            ₹{pkg.price.toLocaleString('en-IN')}
                          </span>
                          {pkg.originalPrice && (
                            <span className="text-xs text-gray-400 line-through">
                              ₹{pkg.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                      </div>

                      <button 
                        onClick={() => setActiveView('package-details', { packageId: pkg.id })}
                        className="px-4 py-2 rounded-xl bg-[#721C3B] text-white hover:bg-[#5A162F] text-xs font-bold transition-all shadow-sm flex items-center gap-1"
                      >
                        View Details <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* List View */}
          {viewMode === 'list' && paginatedPackages.length > 0 && (
            <div className="space-y-4">
              {paginatedPackages.map(pkg => (
                <div 
                  key={pkg.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#D4AF77]/30 shadow-card p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-stretch hover:shadow-elevated transition-all"
                >
                  <div className="relative w-full sm:w-64 h-48 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                    <img 
                      src={pkg.coverImage} 
                      alt={pkg.title}
                      className="w-full h-full object-cover"
                    />
                    <button 
                      onClick={() => toggleWishlist(pkg.id)}
                      className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 text-[#721C3B]"
                    >
                      <Heart className={`w-4 h-4 ${isInWishlist(pkg.id) ? 'fill-[#721C3B]' : ''}`} />
                    </button>
                    <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-white/90 text-[10px] font-bold text-[#222222]">
                      {pkg.location}
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[11px] font-bold text-[#721C3B] flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          {pkg.vendorName}
                        </span>
                        <div className="flex items-center gap-1 font-bold text-[#222222]">
                          <Star className="w-3 h-3 fill-[#D4AF77] text-[#D4AF77]" />
                          <span>{pkg.rating}</span>
                          <span className="text-[10px] text-gray-400">({pkg.reviewCount})</span>
                        </div>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-[#222222] mt-1">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                        {pkg.tagline}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-gray-500">
                        {pkg.customerSegment && <span className="bg-gray-100 px-2 py-0.5 rounded font-semibold">{pkg.customerSegment}</span>}
                        {pkg.crewSize && <span className="bg-gray-100 px-2 py-0.5 rounded font-semibold">{pkg.crewSize}</span>}
                        {pkg.deliverableQuantities?.retouchedPhotos && (
                          <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-semibold">
                            {pkg.deliverableQuantities.retouchedPhotos} Retouched Photos
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-serif text-xl font-bold text-[#721C3B]">
                          ₹{pkg.price.toLocaleString('en-IN')}
                        </span>
                        {pkg.originalPrice && (
                          <span className="text-xs text-gray-400 line-through">
                            ₹{pkg.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      <button 
                        onClick={() => setActiveView('package-details', { packageId: pkg.id })}
                        className="px-4 py-2 rounded-xl bg-[#721C3B] text-white hover:bg-[#5A162F] text-xs font-bold transition-all shadow-sm"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Numbered Pagination (Bottom) */}
          {filteredPackages.length > 0 && (
            <NumberedPagination
              currentPage={safePage}
              totalItems={filteredPackages.length}
              pageSize={pageSize}
              onPageChange={(page) => setCurrentPage(page)}
              onPageSizeChange={(newSize) => setPageSize(newSize)}
              itemLabel="curated experiences"
              className="mt-8"
            />
          )}

        </div>

      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-end lg:hidden">
          <div className="bg-white w-full max-w-xs h-full p-6 overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <span className="font-bold text-sm text-[#222222]">Filters</span>
              <button 
                onClick={() => setMobileFilterOpen(false)}
                className="text-xs font-bold text-gray-400 hover:text-gray-700"
              >
                ✕ Close
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Destination</label>
                <select 
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg"
                >
                  <option value="all">All Destinations</option>
                  {availableCities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Customer Segment</label>
                <select 
                  value={customerSegmentFilter}
                  onChange={(e) => setCustomerSegmentFilter(e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg"
                >
                  <option value="all">All Segments</option>
                  <option value="Essential">Essential (₹2,999+)</option>
                  <option value="Budget">Budget</option>
                  <option value="Classic">Classic</option>
                  <option value="Mid-range">Mid-range</option>
                  <option value="Premium">Premium</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Ultra Luxury">Ultra Luxury</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Max Budget</label>
                <input 
                  type="range"
                  min={2000}
                  max={1000000}
                  step={10000}
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="w-full accent-[#721C3B]"
                />
                <div className="font-bold text-[#721C3B] mt-1">₹{maxBudget.toLocaleString('en-IN')}</div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex gap-2">
                <button
                  onClick={resetAllFilters}
                  className="w-1/2 py-2.5 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-1/2 py-2.5 rounded-lg bg-[#721C3B] text-white text-xs font-bold"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
