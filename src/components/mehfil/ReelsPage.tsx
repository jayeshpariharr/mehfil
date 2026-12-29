import React, { useEffect, useState } from 'react';
import { Heart, Share2, Bookmark, UserPlus, VolumeX, ChevronUp, ChevronDown, ArrowRight, Users } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';

const REEL_CATS = ['all', 'Bachelor Parties', 'Bachelorette Parties', 'Villa Tours', 'Destination Experiences', 'Pre-Wedding Shoots', 'Behind the Scenes', 'Event Transformations'];

export const ReelsPage: React.FC<{ initialId?: string }> = ({ initialId }) => {
  const { navigate, showToast } = useMehfil();
  const [cat, setCat] = useState('all');
  const [reels, setReels] = useState<any[]>([]);
  const [idx, setIdx] = useState(0);

  const load = () => {
    const qs = cat !== 'all' ? `?category=${encodeURIComponent(cat)}` : '';
    api.get(`/api/reels${qs}`).then((r) => {
      const list = r.reels || [];
      setReels(list);
      if (initialId) {
        const hit = list.findIndex((x: any) => x.id === initialId);
        setIdx(hit >= 0 ? hit : 0);
      } else setIdx(0);
    }).catch(() => {});
  };
  useEffect(() => { load(); }, [cat]);

  const cur = reels[idx];

  const toggleSave = async () => {
    if (!cur) return;
    const r = await api.post(`/api/reels/${cur.id}/toggle-save`);
    setReels((prev) => prev.map((x) => (x.id === cur.id ? { ...x, saved: r.saved, saves_count: x.saves_count + (r.saved ? 1 : -1) } : x)));
    showToast(r.saved ? 'Saved reel' : 'Unsaved reel', 'info');
  };

  const toggleFollow = async () => {
    if (!cur?.vendor_id) return;
    const r = await api.post(`/api/vendors/${cur.vendor_id}/follow`);
    setReels((prev) => prev.map((x) => (x.vendor_id === cur.vendor_id ? { ...x, following: r.following } : x)));
    showToast(r.following ? `Following ${cur.vendor_name}` : 'Unfollowed vendor', 'info');
  };

  const addToCircle = async () => {
    if (!cur) return;
    await api.post('/api/groups/grp-rahul/items', {
      item_type: 'package',
      item_id: cur.package_id || '',
      title: cur.title,
      image: cur.poster_image,
      price: 15000,
    });
    showToast('Added to Rahul’s Bachelor Trip shortlist!');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">Mehfil Reels — Watch & Book</h1>
          <p className="text-xs text-[#68606E]">Audio muted by default • Clearly marked demo visual reels linked to live bookable inventory.</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-white border border-[#491039]/15 text-[10px] font-bold text-[#68606E] inline-flex items-center gap-1 self-start">
          <VolumeX className="w-3.5 h-3.5" /> Muted Preview
        </span>
      </div>

      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {REEL_CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 ${cat === c ? 'bg-[#491039] text-white' : 'bg-white border border-[#491039]/15'}`}>
            {c === 'all' ? 'All Reels' : c}
          </button>
        ))}
      </div>

      {cur && (
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <div className="relative w-full max-w-[360px] aspect-[9/16] max-h-[70vh] rounded-3xl overflow-hidden bg-[#210519] shadow-elevated">
            <img src={cur.poster_image} alt={cur.title} className="w-full h-full object-cover reel-ken-burns" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/30" />

            <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-[10px] font-bold text-white">
              <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur">{cur.category}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#FF485B]">DEMO REEL</span>
            </div>

            {/* Right vertical action rail */}
            <div className="absolute right-3 bottom-28 flex flex-col gap-3 items-center text-white">
              <button onClick={toggleSave} className="flex flex-col items-center gap-0.5">
                <span className="w-10 h-10 rounded-full bg-black/45 backdrop-blur flex items-center justify-center">
                  <Bookmark className={`w-5 h-5 ${cur.saved ? 'fill-[#FF485B] text-[#FF485B]' : ''}`} />
                </span>
                <span className="text-[10px] font-bold tabular-nums">{cur.saves_count}</span>
              </button>
              <button onClick={toggleFollow} className="flex flex-col items-center gap-0.5">
                <span className={`w-10 h-10 rounded-full backdrop-blur flex items-center justify-center ${cur.following ? 'bg-[#FF485B]' : 'bg-black/45'}`}>
                  <UserPlus className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-bold">{cur.following ? 'Following' : 'Follow'}</span>
              </button>
              <button onClick={addToCircle} className="flex flex-col items-center gap-0.5">
                <span className="w-10 h-10 rounded-full bg-black/45 backdrop-blur flex items-center justify-center"><Users className="w-4 h-4" /></span>
                <span className="text-[10px] font-bold">Circle</span>
              </button>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href).catch(() => {});
                  showToast('Reel link copied!');
                }}
                className="flex flex-col items-center gap-0.5"
              >
                <span className="w-10 h-10 rounded-full bg-black/45 backdrop-blur flex items-center justify-center"><Share2 className="w-4 h-4" /></span>
                <span className="text-[10px] font-bold">Share</span>
              </button>
            </div>

            {/* Bottom info & Book Similar */}
            <div className="absolute bottom-4 left-4 right-16 text-white space-y-2">
              <div className="text-xs font-semibold text-white/80">@{cur.vendor_name || 'Mehfil Partner'} • {cur.location}</div>
              <h2 className="text-lg font-extrabold leading-tight">{cur.title}</h2>
              <p className="text-xs text-white/85">{cur.caption}</p>
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => cur.package_id && navigate('package-details', { id: cur.package_id })}
                  className="px-4 py-2 rounded-full bg-[#FF485B] hover:bg-[#E82E42] text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  Book Similar • {cur.price_label} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex md:flex-col items-center gap-3">
            <button disabled={idx <= 0} onClick={() => setIdx((i) => Math.max(0, i - 1))} className="w-11 h-11 rounded-full bg-white border border-[#491039]/15 flex items-center justify-center disabled:opacity-35 shadow-soft" aria-label="Previous reel">
              <ChevronUp className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-[#68606E] tabular-nums">{idx + 1} / {reels.length}</span>
            <button disabled={idx >= reels.length - 1} onClick={() => setIdx((i) => Math.min(reels.length - 1, i + 1))} className="w-11 h-11 rounded-full bg-white border border-[#491039]/15 flex items-center justify-center disabled:opacity-35 shadow-soft" aria-label="Next reel">
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
