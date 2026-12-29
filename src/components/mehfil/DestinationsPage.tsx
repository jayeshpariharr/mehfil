import React, { useEffect, useState } from 'react';
import { MapPin, ArrowLeft, Calendar, ShieldAlert, Plane, Sparkles } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import type { DestinationItem, MehfilPackage, MehfilProperty } from '../../types/mehfil';
import { PackageCard } from './PackageCard';

export const DestinationsPage: React.FC = () => {
  const { destinations, navigate } = useMehfil();
  const [tab, setTab] = useState<'domestic' | 'international'>('domestic');
  const shown = destinations.filter((d) => (tab === 'domestic' ? !d.is_international : !!d.is_international));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#222222]">Explore Destinations</h1>
          <p className="text-sm text-[#68606E] mt-1">16 live demo Indian celebration hubs plus 6 upcoming international escapes.</p>
        </div>
        <div className="inline-flex p-1 rounded-full bg-white border border-[#491039]/15 text-xs font-bold">
          <button onClick={() => setTab('domestic')} className={`px-4 py-1.5 rounded-full ${tab === 'domestic' ? 'bg-[#491039] text-white' : 'text-[#222222]'}`}>India (16)</button>
          <button onClick={() => setTab('international')} className={`px-4 py-1.5 rounded-full ${tab === 'international' ? 'bg-[#491039] text-white' : 'text-[#222222]'}`}>International (6)</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {shown.map((d) => (
          <button
            key={d.id}
            onClick={() => navigate('destination-detail', { slug: d.slug })}
            className="group bg-white rounded-2xl overflow-hidden border border-[#491039]/10 hover:border-[#491039]/30 shadow-soft hover:shadow-card text-left transition-all flex flex-col"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#F9EFE2]">
              <img src={d.hero_image} alt={d.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <span className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                d.status === 'Active' ? 'bg-[#ECFDF5] text-[#15803D]' : 'bg-white/95 text-[#491039]'
              }`}>
                {d.status}
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg text-[#222222]">{d.name}</h3>
                  <span className="text-[11px] font-semibold text-[#68606E]">{d.region}</span>
                </div>
                <p className="text-xs text-[#68606E] mt-1 line-clamp-2">{d.tagline}</p>
              </div>
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs tabular-nums">
                <span className="text-[#491039] font-extrabold">From ₹{d.starting_price.toLocaleString('en-IN')}</span>
                <span className="text-[#68606E] font-medium">{d.is_international ? 'Concierge' : `${d.packages_count} packages`}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const DestinationDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { navigate, setListingFilters } = useMehfil();
  const [data, setData] = useState<{ destination: DestinationItem; packages: MehfilPackage[]; properties: MehfilProperty[]; vendors: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/api/destinations/${slug}`).then(setData).catch(() => setData(null)).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="max-w-7xl mx-auto p-12 text-center text-sm text-[#68606E]">Loading destination guide…</div>;
  if (!data) return <div className="max-w-7xl mx-auto p-12 text-center">Destination not found.</div>;

  const { destination: d, packages, properties, vendors } = data;

  return (
    <div className="space-y-12 pb-12">
      <section className="relative h-[340px] sm:h-[400px] bg-[#210519] text-white overflow-hidden">
        <img src={d.hero_image} alt={d.name} className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#210519]/90 via-[#210519]/30 to-transparent" />
        <div className="absolute top-6 left-4 sm:left-8">
          <button onClick={() => navigate('destinations')} className="px-3.5 py-2 rounded-full bg-white/90 text-[#222222] text-xs font-bold inline-flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" /> Destinations
          </button>
        </div>
        <div className="absolute bottom-8 inset-x-4 sm:inset-x-8 max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FF485B] text-white text-[10px] font-bold uppercase">{d.status}</span>
            <span className="text-xs text-white/80">{d.state_or_country} • {d.region}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold">{d.name}</h1>
          <p className="text-sm sm:text-base text-white/85 mt-1 max-w-2xl">{d.tagline}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#491039]/10 space-y-1">
            <div className="text-xs font-bold text-[#491039] flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[#FF485B]" /> Best Season</div>
            <p className="text-xs text-[#4C4552]">{d.seasonality}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#491039]/10 space-y-1">
            <div className="text-xs font-bold text-[#491039] flex items-center gap-1.5"><Plane className="w-4 h-4 text-[#FF485B]" /> Travel Options</div>
            <p className="text-xs text-[#4C4552]">{d.travel_options}</p>
          </div>
          <div className="bg-[#FFF9F2] rounded-2xl p-5 border border-[#D4AF77]/50 space-y-1">
            <div className="text-xs font-bold text-[#491039] flex items-center gap-1.5"><ShieldAlert className="w-4 h-4 text-[#B45309]" /> Local Policies</div>
            <p className="text-xs text-[#4C4552]">{d.local_restrictions} {d.policies}</p>
          </div>
        </div>

        {/* Popular experiences */}
        <section className="space-y-4">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-extrabold text-[#222222]">Experiences in {d.name} ({packages.length})</h2>
            <button onClick={() => { setListingFilters({ city: d.name }); navigate('explore'); }} className="text-xs font-bold text-[#FF485B]">Filter in Marketplace →</button>
          </div>
          {packages.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 border border-[#491039]/10 text-center space-y-3">
              <Sparkles className="w-6 h-6 text-[#FF485B] mx-auto" />
              <h3 className="font-bold text-base text-[#222222]">{d.is_international ? `${d.name} opens soon via Mehfil Concierge` : `Limited live inventory in ${d.name}`}</h3>
              <p className="text-xs text-[#68606E] max-w-md mx-auto">Submit a custom requirement and our organisers will source verified stays & vendors directly — no fake confirmed slots shown.</p>
              <button onClick={() => navigate('quotations')} className="px-5 py-2.5 rounded-full bg-[#491039] text-white text-xs font-bold">Request Custom Quotation</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {packages.slice(0, 8).map((p) => <PackageCard key={p.id} pkg={p} />)}
            </div>
          )}
        </section>

        {/* Suggested Itinerary */}
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#222222]">Suggested 3-Day {d.name} Itinerary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {d.suggested_itineraries.map((it) => (
              <div key={it.day} className="bg-white rounded-2xl p-5 border border-[#491039]/10 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF485B]">Day {it.day}</span>
                <h4 className="font-bold text-sm text-[#222222]">{it.title}</h4>
                <p className="text-xs text-[#68606E] leading-relaxed">{it.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Local Stays & Service Providers */}
        {properties.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#222222]">Villas & Stays in {d.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {properties.slice(0, 6).map((pr) => (
                <div key={pr.id} className="bg-white rounded-2xl overflow-hidden border border-[#491039]/10">
                  <img src={pr.cover_image} alt={pr.name} className="w-full h-40 object-cover" />
                  <div className="p-4 space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-[#491039]">{pr.property_type}</span>
                      <span className="text-[#68606E]">Up to {pr.max_guests} guests</span>
                    </div>
                    <h4 className="font-bold text-sm text-[#222222]">{pr.name}</h4>
                    <div className="text-xs font-extrabold text-[#222222] tabular-nums">₹{pr.weekday_price.toLocaleString('en-IN')} / night <span className="text-[#68606E] font-normal">(demo)</span></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {vendors.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#222222]">Local Demo Service Providers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {vendors.map((v) => (
                <div key={v.id} className="bg-white rounded-2xl p-3.5 border border-[#491039]/10 flex items-center gap-3">
                  <img src={v.avatar} alt={v.business_name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#222222] truncate">{v.business_name}</div>
                    <div className="text-[10px] text-[#68606E] capitalize flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5" /> {v.category} • ★ {v.rating}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
