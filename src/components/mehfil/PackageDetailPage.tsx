import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Star,
  MapPin,
  Heart,
  Share2,
  Check,
  X,
  ShieldCheck,
  Users,
  Clock,
  Music,
  AlertTriangle,
  ChevronDown,
  Hammer,
  Calendar,
  Layers,
  Scale,
} from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import type { CanonicalOffer, MehfilPackage, MehfilProperty } from '../../types/mehfil';
import { PackageCard } from './PackageCard';

export const PackageDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const {
    navigate,
    goBack,
    toggleWishlist,
    isWishlisted,
    trackView,
    toggleCompare,
    compareList,
    setBuilderPreset,
    setCheckoutPayload,
    showToast,
  } = useMehfil();

  const [pkg, setPkg] = useState<MehfilPackage | null>(null);
  const [prop, setProp] = useState<MehfilProperty | null>(null);
  const [offers, setOffers] = useState<CanonicalOffer[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [similar, setSimilar] = useState<MehfilPackage[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeImg, setActiveImg] = useState(0);
  const [eventDate, setEventDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 21);
    return d.toISOString().slice(0, 10);
  });
  const [guests, setGuests] = useState(2);
  const [selectedUpgrades, setSelectedUpgrades] = useState<{ id: string; name: string; price: number }[]>([]);
  const [availMsg, setAvailMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [pricing, setPricing] = useState<any>(null);

  useEffect(() => {
    setLoading(true);
    setActiveImg(0);
    setSelectedUpgrades([]);
    setAvailMsg(null);
    api
      .get(`/api/packages/${id}`)
      .then((res) => {
        setPkg(res.package);
        setProp(res.property || null);
        setOffers(res.offers || []);
        setReviews(res.reviews || []);
        setSimilar(res.similar || []);
        setGuests(Math.min(res.package.guest_max, Math.max(res.package.guest_min, res.package.vertical === 'studios' ? 2 : 10)));
        trackView(res.package.id);
      })
      .catch(() => setPkg(null))
      .finally(() => setLoading(false));
  }, [id, trackView]);

  // Dynamic server-side pricing update
  useEffect(() => {
    if (!pkg) return;
    const addonsTotal = selectedUpgrades.reduce((s, a) => s + a.price, 0);
    const extraG = Math.max(0, guests - pkg.guest_max);
    api
      .post('/api/pricing/calculate', {
        base_subtotal: pkg.selling_price,
        addons_total: addonsTotal,
        extra_guest_charges: extraG * 2000,
        category: pkg.vertical,
        security_deposit: pkg.security_deposit || 0,
        vendor_id: pkg.vendor_id,
      })
      .then(setPricing)
      .catch(() => {});
  }, [pkg, selectedUpgrades, guests]);

  if (loading) return <div className="max-w-7xl mx-auto p-16 text-center text-sm text-[#68606E]">Loading experience details…</div>;
  if (!pkg) return <div className="max-w-7xl mx-auto p-16 text-center text-sm">Experience not found.</div>;

  const images = pkg.gallery && pkg.gallery.length ? pkg.gallery : [pkg.cover_image];
  const saved = isWishlisted(pkg.id);
  const compared = compareList.some((c) => c.id === pkg.id);

  const toggleUpgrade = (u: { id: string; name: string; price: number }) => {
    setSelectedUpgrades((prev) => (prev.some((x) => x.id === u.id) ? prev.filter((x) => x.id !== u.id) : [...prev, u]));
  };

  const checkAvailability = async () => {
    try {
      const compat = await api.post('/api/compatibility/check', {
        package_id: pkg.id,
        property_id: pkg.canonical_property_id,
        guests_count: guests,
        city: pkg.city,
        event_date: eventDate,
        duration_nights: pkg.duration_nights || 1,
        estimated_total: pricing?.total_payable || pkg.selling_price,
      });
      if (compat.can_confirm) {
        setAvailMsg({ ok: true, text: `Available on ${eventDate} for ${guests} guests! Proceed to hold slot for 15 mins.` });
      } else {
        setAvailMsg({ ok: false, text: compat.issues[0]?.message || 'Conflict detected for selected options.' });
      }
    } catch (e: any) {
      setAvailMsg({ ok: false, text: e.message });
    }
  };

  const proceedToCheckout = () => {
    setCheckoutPayload({
      package_id: pkg.id,
      title: pkg.title,
      city: pkg.city,
      category: pkg.vertical,
      occasion: pkg.occasion,
      vendor_name: pkg.organiser_name || pkg.vendor_name,
      cover_image: pkg.cover_image,
      event_date: eventDate,
      guests_count: guests,
      addons: selectedUpgrades,
      property_id: pkg.canonical_property_id,
      duration_nights: pkg.duration_nights || 1,
      base_subtotal: pkg.selling_price,
      security_deposit: pkg.security_deposit || 0,
      source_type: 'package',
    });
    navigate('checkout');
  };

  const customizePackage = () => {
    setBuilderPreset({
      occasion: pkg.occasion,
      city: pkg.city,
      eventDate,
      guestsCount: guests,
      durationNights: pkg.duration_nights || 1,
      budget: pricing?.total_payable || pkg.selling_price,
      propertyId: pkg.canonical_property_id || undefined,
      fromPackageTitle: pkg.title,
    });
    navigate('builder');
  };

  const shareWithFriends = () => {
    const url = `${window.location.origin}${window.location.pathname}#/package-details?id=${pkg.id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    showToast('Experience link copied — share in WhatsApp or Mehfil Circle!');
  };

  const totalPayable = pricing?.total_payable ?? pkg.selling_price;
  const pp = Math.round(totalPayable / Math.max(1, guests));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28 space-y-8">
      {/* Top breadcrumb & quick actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={goBack} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#491039] hover:text-[#FF485B]">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="flex items-center gap-2">
          <button onClick={() => toggleCompare(pkg)} className={`px-3 py-1.5 rounded-full border text-xs font-bold inline-flex items-center gap-1 ${compared ? 'bg-[#491039] text-white border-[#491039]' : 'bg-white border-[#491039]/15'}`}>
            <Scale className="w-3.5 h-3.5" /> {compared ? 'Comparing' : 'Compare'}
          </button>
          <button onClick={shareWithFriends} className="px-3 py-1.5 rounded-full bg-white border border-[#491039]/15 text-xs font-bold inline-flex items-center gap-1">
            <Share2 className="w-3.5 h-3.5" /> Share
          </button>
          <button onClick={() => toggleWishlist(pkg.id)} className="px-3 py-1.5 rounded-full bg-white border border-[#491039]/15 text-xs font-bold inline-flex items-center gap-1">
            <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-[#FF485B] text-[#FF485B]' : ''}`} /> {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      {/* Title Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039] font-bold uppercase tracking-wider">{pkg.occasion}</span>
          {pkg.vertical === 'signature' && <span className="px-2.5 py-0.5 rounded-full bg-[#222222] text-[#D4AF77] font-bold uppercase">Signature</span>}
          {pkg.is_demo && <span className="px-2.5 py-0.5 rounded-full bg-[#FFF1F2] text-[#C41D31] font-bold">DEMO LISTING</span>}
          <span className="flex items-center gap-1 font-bold text-[#222222]">
            <Star className="w-3.5 h-3.5 fill-[#FF485B] text-[#FF485B]" /> {pkg.rating} ({pkg.review_count} demo reviews)
          </span>
          <span className="flex items-center gap-1 text-[#68606E]">
            <MapPin className="w-3.5 h-3.5 text-[#FF485B]" /> {pkg.location_label || pkg.city}
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#222222] leading-tight">{pkg.title}</h1>
        <p className="text-sm text-[#68606E]">{pkg.tagline}</p>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-8 aspect-[16/10] rounded-3xl overflow-hidden bg-[#F9EFE2]">
          <img src={images[activeImg]} alt={pkg.title} className="w-full h-full object-cover" />
        </div>
        <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
          {images.slice(0, 3).map((im, i) => (
            <button
              key={i}
              onClick={() => setActiveImg(i)}
              className={`aspect-[16/9] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-[#FF485B]' : 'border-transparent opacity-85 hover:opacity-100'}`}
            >
              <img src={im} alt={`${pkg.title} ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-col layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white rounded-2xl p-4 border border-[#491039]/10">
            <div><span className="text-[10px] font-bold uppercase text-[#68606E] block">Duration</span><span className="text-sm font-bold flex items-center gap-1 mt-0.5"><Clock className="w-4 h-4 text-[#FF485B]" /> {pkg.duration_nights > 0 ? `${pkg.duration_days}D / ${pkg.duration_nights}N` : `${pkg.duration_hours} hrs`}</span></div>
            <div><span className="text-[10px] font-bold uppercase text-[#68606E] block">Capacity</span><span className="text-sm font-bold flex items-center gap-1 mt-0.5"><Users className="w-4 h-4 text-[#FF485B]" /> {pkg.guest_min}–{pkg.guest_max} guests</span></div>
            <div><span className="text-[10px] font-bold uppercase text-[#68606E] block">Cancellation</span><span className="text-sm font-bold mt-0.5 block">{pkg.cancellation_flexibility}</span></div>
            <div><span className="text-[10px] font-bold uppercase text-[#68606E] block">Deposit</span><span className="text-sm font-bold mt-0.5 block tabular-nums">₹{(pkg.security_deposit || 0).toLocaleString('en-IN')}</span></div>
          </div>

          {/* Overview */}
          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#222222]">About this experience</h2>
            <p className="text-sm text-[#4C4552] leading-relaxed">{pkg.description}</p>
          </section>

          {/* Studio Specs if Pre-Wedding */}
          {pkg.vertical === 'studios' && pkg.specs && Object.keys(pkg.specs).length > 0 && (
            <section className="bg-white rounded-2xl p-5 border border-[#491039]/10 space-y-3">
              <h3 className="text-base font-extrabold text-[#222222]">Book This Look — Transparent Deliverables</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  ['Photographers', pkg.specs.photographers],
                  ['Cinematographers', pkg.specs.cinematographers],
                  ['Edited Photos', pkg.specs.edited_photos],
                  ['Film Duration', pkg.specs.film_minutes ? `${pkg.specs.film_minutes} min` : 'Stills only'],
                  ['Reels', pkg.specs.reels_count],
                  ['Outfit Changes', pkg.specs.outfits],
                  ['Locations', pkg.specs.locations],
                  ['Delivery', `${pkg.specs.delivery_days} days`],
                  ['RAW Files', pkg.specs.raw_files ? 'Included' : 'Optional'],
                  ['Revisions', `${pkg.specs.revisions} rounds`],
                  ['Makeup', pkg.specs.makeup_included ? 'Included' : 'Optional'],
                  ['Costumes', pkg.specs.costume_rental],
                ].map(([k, v]) => (
                  <div key={String(k)} className="p-2.5 rounded-xl bg-[#FFF9F2]">
                    <div className="text-[10px] text-[#68606E] font-semibold">{k}</div>
                    <div className="font-bold text-[#491039] mt-0.5">{String(v)}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Competing Canonical Organiser Offers */}
          {offers.length > 1 && (
            <section className="bg-white rounded-2xl p-5 border border-[#491039]/15 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-[#222222] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#FF485B]" /> {offers.length} Organiser Offers for this Property
                </h3>
                <span className="text-[11px] text-[#68606E]">Canonical property deduplication</span>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {offers.slice(0, 8).map((o) => (
                  <div key={o.id} className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${o.id === pkg.id ? 'border-[#491039] bg-[#FBF3F8]' : 'border-gray-100'}`}>
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-[#222222]">{o.organiser_name}</span>
                        {o.tags.map((t) => (
                          <span key={t} className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#491039] text-white">{t}</span>
                        ))}
                      </div>
                      <div className="text-[11px] text-[#68606E]">★ {o.rating} • {o.cancellation_flexibility} cancellation • {o.inclusions.length} inclusions</div>
                    </div>
                    <div className="flex items-center gap-3 tabular-nums">
                      <span className="font-extrabold text-sm text-[#491039]">₹{o.selling_price.toLocaleString('en-IN')}</span>
                      {o.id === pkg.id ? (
                        <span className="text-[10px] font-bold text-[#15803D]">Selected</span>
                      ) : (
                        <button onClick={() => navigate('package-details', { id: o.id })} className="px-3 py-1 rounded-lg bg-[#491039] text-white text-[11px] font-bold">
                          Switch
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Inclusions & Exclusions */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-[#491039]/10 space-y-2.5">
              <h3 className="text-base font-extrabold text-[#15803D]">What’s Included</h3>
              {pkg.inclusions.map((inc, i) => (
                <p key={i} className="text-xs text-[#222222] flex items-start gap-2"><Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" /> {inc}</p>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-5 border border-[#491039]/10 space-y-2.5">
              <h3 className="text-base font-extrabold text-[#C41D31]">Not Included / Separate</h3>
              {pkg.exclusions.map((ex, i) => (
                <p key={i} className="text-xs text-[#4C4552] flex items-start gap-2"><X className="w-4 h-4 text-[#C41D31] shrink-0 mt-0.5" /> {ex}</p>
              ))}
            </div>
          </section>

          {/* Upgrades */}
          {pkg.upgrades.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#222222]">Optional Upgrades</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {pkg.upgrades.map((u) => {
                  const active = selectedUpgrades.some((x) => x.id === u.id);
                  return (
                    <button
                      key={u.id}
                      onClick={() => toggleUpgrade(u)}
                      className={`p-4 rounded-2xl border text-left transition-all ${active ? 'border-[#FF485B] bg-[#FFF1F2]' : 'border-[#491039]/10 bg-white hover:border-[#491039]/30'}`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-xs font-bold text-[#222222]">{u.name}</span>
                        <span className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${active ? 'bg-[#FF485B] text-white' : 'border border-gray-300'}`}>
                          {active && <Check className="w-3 h-3" />}
                        </span>
                      </div>
                      <div className="text-sm font-extrabold text-[#491039] mt-2 tabular-nums">+₹{u.price.toLocaleString('en-IN')}</div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Day-wise Itinerary */}
          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-[#222222]">Day-wise Itinerary</h2>
            <div className="space-y-3">
              {pkg.itinerary.map((it, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-4 border border-[#491039]/10 flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#FBF3F8] text-[#491039] flex flex-col items-center justify-center shrink-0 font-bold">
                    <span className="text-[10px] uppercase">Day</span>
                    <span className="text-lg leading-none">{it.day}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#222222]">{it.title}</h4>
                    <p className="text-xs text-[#68606E] mt-1 leading-relaxed">{it.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Property, Food, Rules & Compliance */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prop && (
              <div className="bg-white rounded-2xl p-5 border border-[#491039]/10 space-y-2 text-xs">
                <h3 className="font-extrabold text-sm text-[#222222]">Accommodation & Rooms</h3>
                <p className="font-semibold text-[#491039]">{prop.name} ({prop.property_type})</p>
                <p className="text-[#68606E]">{prop.bedrooms} Bedrooms • {prop.bathrooms} Bathrooms • {prop.beds} Beds • Check-in {prop.check_in} / Out {prop.check_out}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {prop.amenities.map((a) => (
                    <span key={a} className="px-2 py-0.5 rounded-full bg-[#FFF9F2] text-[#4C4552] text-[10px] font-semibold">{a}</span>
                  ))}
                </div>
              </div>
            )}
            <div className="bg-white rounded-2xl p-5 border border-[#491039]/10 space-y-2 text-xs">
              <h3 className="font-extrabold text-sm text-[#222222] flex items-center gap-1.5"><Music className="w-4 h-4 text-[#FF485B]" /> House Rules & Compliance</h3>
              <p className="text-[#4C4552] flex items-start gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-[#B45309] shrink-0 mt-0.5" /> Music curfew: {pkg.music_restriction}</p>
              <p className="text-[#4C4552] flex items-start gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" /> {pkg.alcohol_policy}</p>
              <p className="text-[#68606E]">Cancellation: {pkg.cancellation_policy}</p>
              {pkg.food_menu.length > 0 && <p className="text-[#68606E]">Food menu: {pkg.food_menu.join(' • ')}</p>}
            </div>
          </section>

          {/* Vendor / Organiser */}
          <section className="bg-white rounded-2xl p-5 border border-[#491039]/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {pkg.vendor_avatar ? (
                <img src={pkg.vendor_avatar} alt={pkg.vendor_name} className="w-12 h-12 rounded-full object-cover" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-[#491039] text-white font-bold flex items-center justify-center">{pkg.vendor_name[0]}</div>
              )}
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm text-[#222222]">{pkg.organiser_name || pkg.vendor_name}</span>
                  <ShieldCheck className="w-4 h-4 text-[#15803D]" />
                </div>
                <p className="text-xs text-[#68606E]">Responds ~{pkg.vendor_response_mins || 35} mins • Provider: {pkg.vendor_name} (Demo)</p>
              </div>
            </div>
            <button onClick={() => navigate('quotations')} className="px-4 py-2 rounded-full border border-[#491039]/20 text-xs font-bold text-[#491039]">
              Request Custom Quote
            </button>
          </section>

          {/* FAQs */}
          {pkg.faqs.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-xl font-extrabold text-[#222222]">Frequently Asked Questions</h2>
              {pkg.faqs.map((f, i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#491039]/10 overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full p-4 text-left flex items-center justify-between gap-3 text-sm font-bold">
                    <span>{f.q}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && <p className="px-4 pb-4 text-xs text-[#68606E]">{f.a}</p>}
                </div>
              ))}
            </section>
          )}

          {/* Reviews */}
          {reviews.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#222222]">Reviews (Demo)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {reviews.slice(0, 4).map((r) => (
                  <div key={r.id} className="bg-white rounded-2xl p-4 border border-[#491039]/10 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#222222]">{r.user_name}</span>
                      <span className="text-[#FF485B] font-bold">★ {r.rating}</span>
                    </div>
                    <p className="text-xs text-[#68606E]">{r.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Booking Panel */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-white rounded-3xl p-6 border border-[#491039]/15 shadow-elevated space-y-5">
            <div className="flex items-end justify-between tabular-nums">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#68606E] block">Estimated Total Payable</span>
                <div className="text-3xl font-extrabold text-[#491039]">₹{totalPayable.toLocaleString('en-IN')}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-[#222222]">₹{pp.toLocaleString('en-IN')}</div>
                <div className="text-[10px] text-[#68606E]">per person</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <label className="p-2.5 rounded-xl bg-[#FFF9F2] border border-[#491039]/10">
                <span className="text-[10px] font-bold uppercase text-[#68606E] flex items-center gap-1"><Calendar className="w-3 h-3" /> Event Date</span>
                <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full bg-transparent font-bold mt-0.5 focus:outline-none" />
              </label>
              <label className="p-2.5 rounded-xl bg-[#FFF9F2] border border-[#491039]/10">
                <span className="text-[10px] font-bold uppercase text-[#68606E] flex items-center gap-1"><Users className="w-3 h-3" /> Guests</span>
                <input type="number" min={1} max={60} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))} className="w-full bg-transparent font-bold mt-0.5 focus:outline-none tabular-nums" />
              </label>
            </div>

            {pricing && (
              <div className="space-y-1.5 text-xs pt-2 border-t border-gray-100 tabular-nums">
                <div className="flex justify-between text-[#4C4552]"><span>Base package</span><span>₹{pricing.subtotal.toLocaleString('en-IN')}</span></div>
                {pricing.addons_total > 0 && <div className="flex justify-between text-[#4C4552]"><span>Selected upgrades</span><span>₹{pricing.addons_total.toLocaleString('en-IN')}</span></div>}
                {pricing.extra_guest_charges > 0 && <div className="flex justify-between text-[#B45309]"><span>Extra guests</span><span>₹{pricing.extra_guest_charges.toLocaleString('en-IN')}</span></div>}
                <div className="flex justify-between text-[#4C4552]"><span>Planning & convenience fee</span><span>₹{(pricing.planning_fee + pricing.convenience_fee).toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between text-[#4C4552]"><span>GST ({pricing.gst_pct}%)</span><span>₹{pricing.gst_tax.toLocaleString('en-IN')}</span></div>
                {pricing.security_deposit > 0 && <div className="flex justify-between text-[#68606E]"><span>Refundable deposit</span><span>₹{pricing.security_deposit.toLocaleString('en-IN')}</span></div>}
              </div>
            )}

            {availMsg && (
              <div className={`p-3 rounded-xl text-xs font-semibold ${availMsg.ok ? 'bg-[#ECFDF5] text-[#15803D]' : 'bg-[#FFF1F2] text-[#C41D31]'}`}>
                {availMsg.text}
              </div>
            )}

            <div className="space-y-2.5">
              <button onClick={proceedToCheckout} className="w-full py-3.5 rounded-full bg-[#FF485B] hover:bg-[#E82E42] text-white text-sm font-bold shadow-coral transition-colors">
                Hold Slot & Checkout (Sandbox)
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={checkAvailability} className="py-2.5 rounded-full bg-[#491039] text-white text-xs font-bold">
                  Check Availability
                </button>
                <button onClick={customizePackage} className="py-2.5 rounded-full bg-[#FBF3F8] text-[#491039] text-xs font-bold inline-flex items-center justify-center gap-1">
                  <Hammer className="w-3.5 h-3.5" /> Customize
                </button>
              </div>
              <button onClick={shareWithFriends} className="w-full py-2.5 rounded-full border border-[#491039]/15 text-xs font-bold text-[#491039] hover:bg-[#FFF9F2]">
                Share with Friends
              </button>
            </div>
            <p className="text-[10px] text-center text-[#68606E]">Demo sandbox — refundable deposits excluded from platform revenue.</p>
          </div>
        </aside>
      </div>

      {/* Similar Experiences */}
      {similar.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-[#491039]/10">
          <h2 className="text-2xl font-extrabold text-[#222222]">Similar Experiences</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {similar.map((s) => <PackageCard key={s.id} pkg={s} />)}
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-16 inset-x-0 z-30 bg-white border-t border-[#491039]/10 px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
        <div className="tabular-nums">
          <div className="text-base font-extrabold text-[#491039]">₹{totalPayable.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-[#68606E]">₹{pp.toLocaleString('en-IN')} / person</div>
        </div>
        <button onClick={proceedToCheckout} className="px-5 py-2.5 rounded-full bg-[#FF485B] text-white text-xs font-bold">
          Check & Book
        </button>
      </div>
    </div>
  );
};
