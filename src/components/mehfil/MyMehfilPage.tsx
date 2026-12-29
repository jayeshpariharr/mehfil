import React, { useEffect, useState } from 'react';
import { Calendar, Heart, Camera, Check, Share2, ShieldAlert, Send, X } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import { PackageCard } from './PackageCard';

export const MyMehfilPage: React.FC<{ initialTab?: 'bookings' | 'memories' | 'saved' | 'support' }> = ({ initialTab = 'bookings' }) => {
  const { user, wishlistIds, navigate, showToast } = useMehfil();
  const [tab, setTab] = useState(initialTab);
  const [bookings, setBookings] = useState<any[]>([]);
  const [savedPkgs, setSavedPkgs] = useState<any[]>([]);
  const [revNote, setRevNote] = useState('');
  const [ticketSub, setTicketSub] = useState('');
  const [ticketMsg, setTicketMsg] = useState('');

  const load = () => {
    api.get('/api/bookings').then((r) => setBookings(r.bookings || [])).catch(() => {});
    api.get('/api/packages?page_size=60&dedupe=true').then((r) => {
      setSavedPkgs((r.items || []).filter((p: any) => wishlistIds.includes(p.id)));
    }).catch(() => {});
  };
  useEffect(() => { setTab(initialTab); }, [initialTab]);
  useEffect(() => { load(); }, [wishlistIds.length]);

  const cancelBooking = async (b: any) => {
    const r = await api.post(`/api/bookings/${b.id}/cancel`, { reason: 'Plan rescheduled by customer' });
    showToast(`${r.policy_note} Refund: ₹${Number(r.refund_amount).toLocaleString('en-IN')}`);
    load();
  };

  const toggleSelectMedia = async (bookingId: string, mediaId: string, next: boolean) => {
    await api.post(`/api/bookings/${bookingId}/memories/select`, { media_id: mediaId, selected: next });
    showToast(next ? 'Photo shortlisted!' : 'Removed from shortlist', 'info');
    load();
  };

  const sendRevision = async (bookingId: string) => {
    if (!revNote.trim()) return;
    await api.post(`/api/bookings/${bookingId}/memories/revision`, { note: revNote.trim() });
    setRevNote('');
    showToast('Editing revision request sent to photographer!');
    load();
  };

  const deliverFinal = async (bookingId: string) => {
    const r = await api.post(`/api/bookings/${bookingId}/memories/deliver`);
    showToast(`Final files delivered! Expiring link token: ${r.share_token}`);
    load();
  };

  const sendTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/api/tickets', { subject: ticketSub, description: ticketMsg, type: 'SUPPORT' });
    setTicketSub(''); setTicketMsg('');
    showToast('Support ticket logged in database!');
  };

  const memoriesBookings = bookings.filter((b) => b.memories && b.memories.length > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-soft flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF485B]">My Mehfil</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">{user ? `Welcome, ${user.name}` : 'My Plans (Guest Demo)'}</h1>
          <p className="text-xs text-[#68606E]">Track celebrations, payments, vendor confirmations, private photography galleries & refunds.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => navigate('builder')} className="px-4 py-2 rounded-full bg-[#491039] text-white text-xs font-bold">Build My Own</button>
          <button onClick={() => navigate('circle')} className="px-4 py-2 rounded-full bg-[#FBF3F8] text-[#491039] text-xs font-bold">Mehfil Circle</button>
          <button onClick={() => navigate('quotations')} className="px-4 py-2 rounded-full border border-[#491039]/15 text-xs font-bold">Custom Quotes</button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {[
          ['bookings', `Bookings (${bookings.length})`],
          ['memories', `Mehfil Memories (${memoriesBookings.length})`],
          ['saved', `Saved (${wishlistIds.length})`],
          ['support', 'Support & Safety'],
        ].map(([k, lbl]) => (
          <button key={k} onClick={() => setTab(k as any)} className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 ${tab === k ? 'bg-[#491039] text-white' : 'bg-white border border-[#491039]/15'}`}>
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'bookings' && (
        <div className="space-y-4">
          {bookings.map((b) => {
            const days = Math.ceil((new Date(b.event_date).getTime() - Date.now()) / 86400000);
            return (
              <div key={b.id} className="bg-white rounded-3xl p-5 sm:p-6 border border-[#491039]/10 shadow-soft space-y-4">
                <div className="flex flex-col md:flex-row gap-4 justify-between">
                  <div className="flex gap-4">
                    {b.cover_image && <img src={b.cover_image} alt={b.title} className="w-24 h-24 rounded-2xl object-cover shrink-0" />}
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                        <span className="px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039]">{b.booking_code}</span>
                        <span className={`px-2 py-0.5 rounded-full ${b.status === 'CONFIRMED' || b.status === 'COMPLETED' ? 'bg-[#ECFDF5] text-[#15803D]' : b.status.includes('CANCEL') || b.status.includes('REFUND') ? 'bg-[#FFF1F2] text-[#C41D31]' : 'bg-[#FFFBEB] text-[#B45309]'}`}>
                          {b.status}
                        </span>
                        {days > 0 && <span className="text-[#FF485B]">{days}d away</span>}
                      </div>
                      <h3 className="font-bold text-base text-[#222222]">{b.title}</h3>
                      <p className="text-xs text-[#68606E] flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {b.event_date} • {b.city} • {b.guests_count} guests</p>
                      <p className="text-xs text-[#68606E]">Coordinator assigned: <strong className="text-[#222222]">{b.coordinator_id || 'Pending'}</strong> • Payment: {b.payment_status}</p>
                    </div>
                  </div>
                  <div className="text-left md:text-right tabular-nums shrink-0 space-y-1">
                    <div className="text-xl font-extrabold text-[#491039]">₹{Number(b.total_payable).toLocaleString('en-IN')}</div>
                    <div className="text-xs text-[#15803D] font-semibold">Paid: ₹{Number(b.amount_paid).toLocaleString('en-IN')}</div>
                    {b.refund_amount > 0 && <div className="text-xs text-[#C41D31] font-bold">Refund due: ₹{Number(b.refund_amount).toLocaleString('en-IN')}</div>}
                    {!['CANCELLED', 'REFUNDED', 'REFUND_PENDING', 'COMPLETED'].includes(b.status) && (
                      <button onClick={() => cancelBooking(b)} className="mt-1 px-3 py-1 rounded-full border border-[#C41D31]/30 text-[#C41D31] text-[11px] font-bold hover:bg-[#FFF1F2]">
                        Cancel & Calc Refund
                      </button>
                    )}
                  </div>
                </div>

                {/* Vendor Orders */}
                {b.vendor_orders?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100 text-[11px]">
                    {b.vendor_orders.map((vo: any) => (
                      <span key={vo.id} className="px-3 py-1 rounded-full bg-[#FFF9F2] text-[#4C4552] font-semibold">
                        {vo.role_label}: <strong className="text-[#222222]">{vo.provider_name}</strong> ({vo.arrival_status})
                      </span>
                    ))}
                  </div>
                )}

                {/* Timeline */}
                <div className="flex flex-wrap gap-2 text-[10px] text-[#68606E]">
                  {(b.timeline || []).map((t: any, i: number) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-gray-50 border border-gray-100">{t.status}: {t.note}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'memories' && (
        <div className="space-y-6">
          {memoriesBookings.map((b) => (
            <div key={b.id} className="bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-card space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase text-[#FF485B] inline-flex items-center gap-1"><Camera className="w-3.5 h-3.5" /> Mehfil Memories Private Gallery</span>
                  <h3 className="font-serif text-2xl font-semibold text-[#222222]">{b.title}</h3>
                  <p className="text-xs text-[#68606E]">Status: <strong>{b.memories_status}</strong> • Private expiring link active</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(`${window.location.origin}/api/memories/shared?token=${b.memories_share_token}`).catch(() => {});
                      showToast('Expiring private share link copied!');
                    }}
                    className="px-3.5 py-2 rounded-full border border-[#491039]/15 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Share Link
                  </button>
                  <button onClick={() => deliverFinal(b.id)} className="px-3.5 py-2 rounded-full bg-[#491039] text-white text-xs font-bold">
                    Simulate Final Delivery
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {b.memories.map((m: any) => (
                  <div key={m.id} className="rounded-2xl overflow-hidden border border-[#491039]/10 bg-[#FFF9F2]">
                    <div className="relative aspect-[4/3]">
                      <img src={m.url} alt={m.title} className="w-full h-full object-cover" />
                      <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold ${m.status === 'Edited Final' ? 'bg-[#15803D] text-white' : 'bg-white/95 text-[#491039]'}`}>
                        {m.status}
                      </span>
                    </div>
                    <div className="p-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold truncate">{m.title}</span>
                      <button onClick={() => toggleSelectMedia(b.id, m.id, !m.selected_by_customer)} className={`p-1.5 rounded-lg shrink-0 ${m.selected_by_customer ? 'bg-[#15803D] text-white' : 'bg-white border border-gray-200'}`}>
                        {m.selected_by_customer ? <Check className="w-3.5 h-3.5" /> : <Heart className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Revision request form */}
              <div className="flex gap-2 pt-2 border-t border-gray-100">
                <input value={revNote} onChange={(e) => setRevNote(e.target.value)} placeholder="Request revision (e.g. warmer tones on Lake Pichola frame 01)..." className="flex-1 px-3.5 py-2.5 rounded-full bg-[#FFF9F2] border border-[#491039]/15 text-xs" />
                <button onClick={() => sendRevision(b.id)} className="px-4 py-2 rounded-full bg-[#FF485B] text-white text-xs font-bold inline-flex items-center gap-1">
                  <Send className="w-3.5 h-3.5" /> Request Edit
                </button>
              </div>
              {b.revisions?.length > 0 && (
                <div className="space-y-1 text-xs">
                  {b.revisions.map((rv: any) => (
                    <div key={rv.id} className="p-2.5 rounded-xl bg-[#FFF9F2] flex justify-between">
                      <span>{rv.request_note}</span>
                      <span className="font-bold text-[#491039]">{rv.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'saved' && (
        savedPkgs.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#491039]/10 space-y-3">
            <Heart className="w-8 h-8 text-[#FF485B] mx-auto" />
            <h3 className="font-bold">No saved experiences yet</h3>
            <button onClick={() => navigate('explore')} className="px-5 py-2.5 rounded-full bg-[#491039] text-white text-xs font-bold">Explore Marketplace</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {savedPkgs.map((p) => <PackageCard key={p.id} pkg={p} />)}
          </div>
        )
      )}

      {tab === 'support' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <form onSubmit={sendTicket} className="bg-white rounded-3xl p-6 border border-[#491039]/10 space-y-3 text-xs">
            <h3 className="text-lg font-extrabold text-[#222222]">Raise Support Ticket</h3>
            <input required value={ticketSub} onChange={(e) => setTicketSub(e.target.value)} placeholder="Subject" className="w-full p-3 rounded-xl border border-[#491039]/15" />
            <textarea required rows={4} value={ticketMsg} onChange={(e) => setTicketMsg(e.target.value)} placeholder="How can we help?" className="w-full p-3 rounded-xl border border-[#491039]/15" />
            <button type="submit" className="px-5 py-2.5 rounded-full bg-[#491039] text-white font-bold">Submit Ticket</button>
          </form>
          <div className="bg-[#FFF9F2] rounded-3xl p-6 border border-[#D4AF77]/50 space-y-2 text-xs">
            <h3 className="text-lg font-extrabold text-[#491039] flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-[#FF485B]" /> Emergency Assistance (Demo)</h3>
            <p className="text-[#4C4552]">Active events receive dedicated ground coordinator details, venue security contact & local police/hospital reference.</p>
            <p className="font-bold text-[#222222] pt-2">National Emergency: 112 • Ambulance: 108 • Police: 100</p>
            <p className="text-[11px] text-[#68606E]">Note: 24/7 live dispatch center is not active in local demo mode.</p>
          </div>
        </div>
      )}
    </div>
  );
};
