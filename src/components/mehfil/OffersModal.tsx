import React, { useEffect, useState } from 'react';
import { X, Check, Star, ShieldCheck, Info } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import type { CanonicalOffer, MehfilPackage } from '../../types/mehfil';

interface OffersModalProps {
  pkg: MehfilPackage;
  onClose: () => void;
}

export const OffersModal: React.FC<OffersModalProps> = ({ pkg, onClose }) => {
  const { navigate } = useMehfil();
  const [offers, setOffers] = useState<CanonicalOffer[]>(pkg.offers || []);
  const [loading, setLoading] = useState(offers.length === 0);
  const [showExplain, setShowExplain] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/api/packages/${pkg.id}`);
        setOffers(res.offers || pkg.offers || []);
      } finally {
        setLoading(false);
      }
    })();
  }, [pkg.id]);

  return (
    <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="bg-[#FFF9F2] rounded-3xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-elevated">
        <div className="p-5 sm:p-6 bg-white border-b border-[#491039]/10 flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF485B]">
              Canonical Property • Zero Duplicate Clutter
            </span>
            <h3 className="text-xl font-extrabold text-[#222222] mt-0.5">{pkg.title}</h3>
            <p className="text-xs text-[#68606E] mt-1">
              Comparing <strong>{offers.length}</strong> verified organiser/vendor offers on total payable price, inclusions, cancellation flexibility & reliability.
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#68606E]">Loading organiser offers…</div>
          ) : (
            offers.map((o) => (
              <div
                key={o.id}
                className="bg-white rounded-2xl p-4 border border-[#491039]/10 hover:border-[#491039]/30 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold text-sm text-[#222222]">{o.organiser_name}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
                      {o.tags.map((t) => (
                        <span
                          key={t}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            t === 'Best Value'
                              ? 'bg-[#491039] text-white'
                              : t === 'Lowest Total Price'
                              ? 'bg-[#ECFDF5] text-[#15803D]'
                              : 'bg-[#FFF1F2] text-[#C41D31]'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                      {o.sponsored && (
                        <span className="px-2 py-0.5 rounded-full bg-gray-100 text-[#68606E] text-[10px] font-bold">
                          Sponsored
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#68606E]">
                      <span className="flex items-center gap-0.5 font-bold text-[#222222]">
                        <Star className="w-3 h-3 fill-[#FF485B] text-[#FF485B]" /> {o.rating} ({o.review_count})
                      </span>
                      <span>Cancellation: <strong className="text-[#222222]">{o.cancellation_flexibility}</strong></span>
                      <span>Deposit: ₹{o.security_deposit.toLocaleString('en-IN')}</span>
                      <button
                        onClick={() => setShowExplain(showExplain === o.id ? null : o.id)}
                        className="text-[#491039] font-semibold inline-flex items-center gap-0.5 hover:underline"
                      >
                        <Info className="w-3 h-3" /> Score {o.ranking_score}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right tabular-nums">
                      <div className="text-lg font-extrabold text-[#491039]">₹{o.selling_price.toLocaleString('en-IN')}</div>
                      <div className="text-[11px] text-[#68606E]">₹{o.per_person_price.toLocaleString('en-IN')}/pp</div>
                    </div>
                    <button
                      onClick={() => { onClose(); navigate('package-details', { id: o.id }); }}
                      className="px-4 py-2 rounded-xl bg-[#491039] hover:bg-[#340A29] text-white text-xs font-bold whitespace-nowrap"
                    >
                      Select
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#4C4552]">
                  {o.inclusions.map((inc, i) => (
                    <span key={i} className="inline-flex items-center gap-1">
                      <Check className="w-3 h-3 text-[#15803D]" /> {inc}
                    </span>
                  ))}
                </div>

                {showExplain === o.id && (
                  <div className="p-3 rounded-xl bg-[#FFF9F2] border border-[#491039]/10 grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px]">
                    {Object.entries(o.ranking_breakdown || {}).map(([k, v]) => (
                      <div key={k}>
                        <div className="text-[#68606E] capitalize">{k.replace(/_/g, ' ')}</div>
                        <div className="font-bold text-[#491039] tabular-nums">{v}/100</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
