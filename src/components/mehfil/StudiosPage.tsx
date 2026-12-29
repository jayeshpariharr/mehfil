import React, { useEffect, useState } from 'react';
import { Camera, Upload, Sparkles, X, Check, Info } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import { STUDIO_CONCEPTS } from '../../config/brandConfig';
import type { MehfilPackage } from '../../types/mehfil';

export const StudiosPage: React.FC<{ initialConcept?: string }> = ({ initialConcept }) => {
  const { navigate, showToast } = useMehfil();
  const [concept, setConcept] = useState(initialConcept || 'all');
  const [items, setItems] = useState<MehfilPackage[]>([]);
  const [lookPkg, setLookPkg] = useState<MehfilPackage | null>(null);
  const [inspLabel, setInspLabel] = useState('');
  const [inspUrl, setInspUrl] = useState('');
  const [inspImg, setInspImg] = useState('');
  const [inspCity, setInspCity] = useState('Udaipur');
  const [inspBudget, setInspBudget] = useState(45000);
  const [inspResult, setInspResult] = useState<any>(null);
  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    const usp = new URLSearchParams({ vertical: 'studios', page_size: '48', dedupe: 'false' });
    if (concept !== 'all') usp.set('concept', concept);
    api.get(`/api/packages?${usp.toString()}`).then((res) => setItems(res.items || [])).catch(() => {});
  }, [concept]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1500000) {
      showToast('Please pick an image under 1.5 MB for local preview', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setInspImg(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const submitInspiration = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/api/studios/inspiration', {
        label: inspLabel || 'Custom moodboard',
        reference_url: inspUrl,
        image_preview_data: inspImg,
        city: inspCity,
        budget: inspBudget,
      });
      setInspResult(res);
      showToast('Matched inspiration to curated concepts!');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Editorial Hero */}
      <section className="rounded-3xl bg-[#491039] text-white p-7 sm:p-11 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D4AF77]">
            <Camera className="w-4 h-4" /> Mehfil Studios • Pre-Wedding Experience
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
            Save the mood. Book the exact look.
          </h1>
          <p className="text-sm text-white/80">
            Explore 13 editorial pre-wedding concepts with transparent crew headcounts, edited photo guarantees, outfits, revisions & private Mehfil Memories delivery.
          </p>
        </div>
        <button onClick={() => setShowUpload(true)} className="px-5 py-3 rounded-full bg-[#FF485B] hover:bg-[#E82E42] text-white text-xs font-bold inline-flex items-center gap-2 shrink-0 shadow-coral">
          <Upload className="w-4 h-4" /> Upload Your Inspiration
        </button>
      </section>

      {/* Explore by Concept Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          onClick={() => setConcept('all')}
          className={`px-3.5 py-2 rounded-full text-xs font-bold shrink-0 ${concept === 'all' ? 'bg-[#491039] text-white' : 'bg-white border border-[#491039]/15'}`}
        >
          All 13 Concepts ({items.length})
        </button>
        {STUDIO_CONCEPTS.map((c) => (
          <button
            key={c.slug}
            onClick={() => setConcept(c.slug)}
            className={`px-3.5 py-2 rounded-full text-xs font-bold shrink-0 ${concept === c.slug ? 'bg-[#FF485B] text-white' : 'bg-white border border-[#491039]/15 hover:border-[#491039]'}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Pinterest-style Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {items.map((p, idx) => (
          <div key={p.id} className="break-inside-avoid bg-white rounded-3xl overflow-hidden border border-[#491039]/10 shadow-soft hover:shadow-card transition-all group">
            <div className={`relative overflow-hidden ${idx % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
              <img src={p.cover_image} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/25 to-transparent text-white flex items-end justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF77]">{p.city}</span>
                  <h3 className="font-serif text-lg font-semibold leading-tight">{p.title}</h3>
                </div>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-[#4C4552]">
                {p.specs?.edited_photos && <span className="px-2 py-0.5 rounded-full bg-[#FFF9F2]">{p.specs.edited_photos} edited stills</span>}
                {p.specs?.outfits && <span className="px-2 py-0.5 rounded-full bg-[#FFF9F2]">{p.specs.outfits} outfits</span>}
                {p.specs?.reels_count > 0 && <span className="px-2 py-0.5 rounded-full bg-[#FFF9F2]">{p.specs.reels_count} reels</span>}
                {p.specs?.delivery_days && <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#15803D]">{p.specs.delivery_days}-day delivery</span>}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <div className="tabular-nums">
                  <div className="text-lg font-extrabold text-[#491039]">₹{p.selling_price.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] text-[#68606E]">Complete look • Demo</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setLookPkg(p)} className="px-3.5 py-2 rounded-full bg-[#FF485B] hover:bg-[#E82E42] text-white text-xs font-bold">
                    Book This Look
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Book This Look Modal */}
      {lookPkg && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="bg-[#FFF9F2] rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#FF485B]">Book This Look</span>
                <h3 className="font-serif text-2xl font-semibold text-[#222222]">{lookPkg.title}</h3>
              </div>
              <button onClick={() => setLookPkg(null)} className="p-2 rounded-full bg-white"><X className="w-4 h-4" /></button>
            </div>
            <img src={lookPkg.cover_image} alt={lookPkg.title} className="w-full h-56 object-cover rounded-2xl" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              {Object.entries({
                Photographer: `${lookPkg.specs?.photographers || 1} Lead`,
                Cinematographer: lookPkg.specs?.cinematographers ? `${lookPkg.specs.cinematographers} Film` : 'Optional',
                Outfits: lookPkg.specs?.outfits || 2,
                Locations: lookPkg.specs?.locations || 1,
                Edited: lookPkg.specs?.edited_photos || 40,
                RAW: lookPkg.specs?.raw_files ? 'Included' : 'Optional',
                Revisions: `${lookPkg.specs?.revisions || 2} rounds`,
                Timeline: `${lookPkg.specs?.delivery_days || 14} days`,
              }).map(([k, v]) => (
                <div key={k} className="bg-white p-2.5 rounded-xl border border-[#491039]/10">
                  <div className="text-[10px] text-[#68606E]">{k}</div>
                  <div className="font-bold text-[#491039]">{String(v)}</div>
                </div>
              ))}
            </div>
            <div className="space-y-1 text-xs">
              {lookPkg.inclusions.map((i, idx) => (
                <p key={idx} className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#15803D]" /> {i}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#491039]/10">
              <button onClick={() => { setLookPkg(null); navigate('package-details', { id: lookPkg.id }); }} className="flex-1 py-3 rounded-full bg-[#491039] text-white text-xs font-bold">
                Full Details & Book — ₹{lookPkg.selling_price.toLocaleString('en-IN')}
              </button>
              <button onClick={() => { setLookPkg(null); navigate('builder'); }} className="px-5 py-3 rounded-full bg-white border border-[#491039]/20 text-[#491039] text-xs font-bold">
                Customize
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Inspiration Modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="bg-[#FFF9F2] rounded-3xl max-w-xl w-full max-h-[88vh] overflow-y-auto p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-extrabold text-[#222222] flex items-center gap-2"><Sparkles className="w-5 h-5 text-[#FF485B]" /> Upload Your Inspiration</h3>
                <p className="text-xs text-[#68606E] mt-1">Share a Pinterest/Instagram link or upload a mood image.</p>
              </div>
              <button onClick={() => setShowUpload(false)} className="p-1.5 rounded-full bg-white"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-3 rounded-xl bg-white border border-[#D4AF77]/50 text-[11px] text-[#4C4552] flex gap-2">
              <Info className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
              <span>Honest disclosure: matching uses keyword & metadata tagging (no computer-vision AI model is claimed). Your uploaded reference stays private.</span>
            </div>
            <form onSubmit={submitInspiration} className="space-y-3 text-xs">
              <input value={inspLabel} onChange={(e) => setInspLabel(e.target.value)} placeholder="Describe vibe (e.g. Royal palace Udaipur sunset)" className="w-full p-3 rounded-xl bg-white border border-[#491039]/15" required />
              <input value={inspUrl} onChange={(e) => setInspUrl(e.target.value)} placeholder="Reference URL (optional)" className="w-full p-3 rounded-xl bg-white border border-[#491039]/15" />
              <div className="grid grid-cols-2 gap-2">
                <input value={inspCity} onChange={(e) => setInspCity(e.target.value)} placeholder="Preferred city" className="p-3 rounded-xl bg-white border border-[#491039]/15" />
                <input type="number" value={inspBudget} onChange={(e) => setInspBudget(Number(e.target.value))} placeholder="Budget" className="p-3 rounded-xl bg-white border border-[#491039]/15 tabular-nums" />
              </div>
              <input type="file" accept="image/*" onChange={handleFile} className="block w-full text-xs" />
              {inspImg && <img src={inspImg} alt="Uploaded reference preview" className="h-32 rounded-xl object-cover" />}
              <button type="submit" className="w-full py-3 rounded-full bg-[#491039] text-white font-bold text-xs">Find Similar Concepts</button>
            </form>
            {inspResult && (
              <div className="space-y-2 pt-3 border-t border-gray-200">
                <div className="text-xs font-bold text-[#15803D]">Matched Concept: {inspResult.matched_concept_slug.replace(/-/g, ' ')}</div>
                <p className="text-[11px] text-[#68606E]">{inspResult.disclosure}</p>
                <div className="grid grid-cols-2 gap-2">
                  {(inspResult.suggestions || []).map((s: MehfilPackage) => (
                    <button key={s.id} onClick={() => { setShowUpload(false); navigate('package-details', { id: s.id }); }} className="bg-white rounded-xl overflow-hidden border border-[#491039]/10 text-left">
                      <img src={s.cover_image} alt={s.title} className="w-full h-24 object-cover" />
                      <div className="p-2 text-[11px] font-bold line-clamp-1">{s.title}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
