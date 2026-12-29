import React, { useState } from 'react';
import { Heart, Star, MapPin, Users, Clock, ChevronLeft, ChevronRight, Scale, Share2, Layers, Check } from 'lucide-react';
import type { MehfilPackage } from '../../types/mehfil';
import { useMehfil } from '../../context/MehfilContext';

interface PackageCardProps {
  pkg: MehfilPackage;
  onOpenOffers?: (pkg: MehfilPackage) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg, onOpenOffers }) => {
  const { navigate, toggleWishlist, isWishlisted, toggleCompare, compareList, showToast } = useMehfil();
  const images = pkg.gallery && pkg.gallery.length > 0 ? pkg.gallery : [pkg.cover_image];
  const [imgIdx, setImgIdx] = useState(0);
  const saved = isWishlisted(pkg.id);
  const compared = compareList.some((c) => c.id === pkg.id);

  const share = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}#/package-details?id=${pkg.id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    showToast('Shareable link copied!');
  };

  return (
    <article
      onClick={() => navigate('package-details', { id: pkg.id })}
      className="group bg-white rounded-2xl overflow-hidden border border-[#491039]/8 hover:border-[#491039]/25 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Media / Swipeable gallery */}
      <div className="relative aspect-[4/3] bg-[#F9EFE2] overflow-hidden">
        <img
          src={images[imgIdx]}
          alt={pkg.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/35 to-transparent pointer-events-none" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 max-w-[75%]">
          {pkg.offer_count && pkg.offer_count > 1 && (
            <span className="px-2.5 py-1 rounded-full bg-[#491039] text-white text-[10px] font-bold flex items-center gap-1 shadow">
              <Layers className="w-3 h-3 text-[#FF485B]" /> {pkg.offer_count} Offers
            </span>
          )}
          {pkg.vertical === 'signature' && (
            <span className="px-2.5 py-1 rounded-full bg-[#222222] text-[#D4AF77] text-[10px] font-bold uppercase tracking-wide">
              Signature
            </span>
          )}
          {pkg.sponsored && (
            <span className="px-2 py-0.5 rounded-full bg-white/95 text-[#68606E] text-[10px] font-bold">
              Sponsored
            </span>
          )}
          {pkg.instant_confirmation && !pkg.sponsored && (
            <span className="px-2 py-0.5 rounded-full bg-white/95 text-[#15803D] text-[10px] font-bold">
              Instant
            </span>
          )}
        </div>

        {/* Top-right actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            onClick={(e) => { e.stopPropagation(); toggleWishlist(pkg.id); }}
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-transform hover:scale-105"
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-[#FF485B] text-[#FF485B]' : 'text-[#222222]'}`} />
          </button>
          <button
            onClick={share}
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
            aria-label="Share experience"
          >
            <Share2 className="w-3.5 h-3.5 text-[#222222]" />
          </button>
        </div>

        {/* Gallery Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i - 1 + images.length) % images.length); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4 text-[#222222]" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i + 1) % images.length); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4 text-[#222222]" />
            </button>
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1">
              {images.slice(0, 5).map((_, i) => (
                <span key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === imgIdx ? 'bg-white w-3' : 'bg-white/60'}`} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-1 text-[#68606E] font-medium truncate">
              <MapPin className="w-3.5 h-3.5 text-[#FF485B] shrink-0" />
              <span className="truncate">{pkg.location_label || pkg.city}</span>
            </span>
            <span className="flex items-center gap-1 font-bold text-[#222222] shrink-0 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#FF485B] text-[#FF485B]" />
              {pkg.rating}
              <span className="text-[#68606E] font-normal">({pkg.review_count})</span>
            </span>
          </div>

          <h3 className="font-bold text-[15px] text-[#222222] leading-snug line-clamp-2 group-hover:text-[#491039] transition-colors">
            {pkg.title}
          </h3>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#68606E]">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {pkg.duration_nights > 0 ? `${pkg.duration_days}D/${pkg.duration_nights}N` : `${pkg.duration_hours || 6} hrs`}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {pkg.guest_min === pkg.guest_max ? `${pkg.guest_max} guests` : `${pkg.guest_min}–${pkg.guest_max} guests`}
            </span>
            <span className={`font-semibold ${pkg.availability_status === 'Available' ? 'text-[#15803D]' : 'text-[#B45309]'}`}>
              {pkg.availability_status}
            </span>
          </div>

          {/* Major inclusions preview */}
          <div className="pt-1 space-y-1">
            {pkg.inclusions.slice(0, 2).map((inc, idx) => (
              <p key={idx} className="text-[11px] text-[#4C4552] flex items-start gap-1.5 line-clamp-1">
                <Check className="w-3 h-3 text-[#15803D] shrink-0 mt-0.5" />
                <span className="truncate">{inc}</span>
              </p>
            ))}
          </div>

          {pkg.offer_count && pkg.offer_count > 1 && (
            <div className="pt-1 flex flex-wrap gap-1">
              <span className="px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039] text-[10px] font-bold">Best Value</span>
              <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#15803D] text-[10px] font-bold">
                From ₹{(pkg.lowest_offer_price || pkg.selling_price).toLocaleString('en-IN')}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#FFF9F2] text-[#68606E] text-[10px] font-semibold">Most Flexible</span>
            </div>
          )}
        </div>

        {/* Footer price + actions */}
        <div className="pt-3 border-t border-gray-100 flex items-end justify-between gap-2">
          <div className="tabular-nums">
            <span className="text-[10px] uppercase tracking-wider text-[#68606E] font-semibold block">
              {pkg.offer_count && pkg.offer_count > 1 ? 'Best Value Offer' : 'Total Package'}
            </span>
            <span className="text-lg font-extrabold text-[#491039]">
              ₹{pkg.selling_price.toLocaleString('en-IN')}
            </span>
            <span className="block text-[11px] text-[#68606E]">
              ₹{pkg.per_person_price.toLocaleString('en-IN')} / person
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={(e) => { e.stopPropagation(); toggleCompare(pkg); }}
              title="Compare"
              className={`p-2 rounded-xl border text-xs font-bold transition-colors ${
                compared
                  ? 'bg-[#491039] text-white border-[#491039]'
                  : 'bg-white text-[#491039] border-[#491039]/15 hover:border-[#491039]/40'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
            </button>
            {pkg.offer_count && pkg.offer_count > 1 && onOpenOffers ? (
              <button
                onClick={(e) => { e.stopPropagation(); onOpenOffers(pkg); }}
                className="px-3 py-2 rounded-xl bg-[#FF485B] hover:bg-[#E82E42] text-white text-[11px] font-bold transition-colors whitespace-nowrap"
              >
                {pkg.offer_count} Offers
              </button>
            ) : (
              <span className="px-3 py-2 rounded-xl bg-[#FBF3F8] group-hover:bg-[#491039] text-[#491039] group-hover:text-white text-[11px] font-bold transition-colors whitespace-nowrap">
                View
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
