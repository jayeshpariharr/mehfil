import React, { useEffect, useState } from 'react';
import { Scale, X, Check, FileText, Send, Sparkles } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';

export const ComparePage: React.FC = () => {
  const { compareList, toggleCompare, clearCompare, navigate } = useMehfil();
  const [fallback, setFallback] = useState<any[]>([]);

  useEffect(() => {
    if (compareList.length === 0) {
      api.get('/api/packages?vertical=party&page_size=3&dedupe=true').then((r) => setFallback(r.items || [])).catch(() => {});
    }
  }, [compareList.length]);

  const items = compareList.length > 0 ? compareList : fallback;
  const rows: { label: string; fn: (p: any) => string }[] = [
    { label: 'Total Payable (Base)', fn: (p) => `₹${Number(p.selling_price).toLocaleString('en-IN')}` },
    { label: 'Per Person', fn: (p) => `₹${Number(p.per_person_price).toLocaleString('en-IN')}` },
    { label: 'Location', fn: (p) => p.city },
    { label: 'Duration', fn: (p) => (p.duration_nights > 0 ? `${p.duration_days}D / ${p.duration_nights}N` : `${p.duration_hours} hrs`) },
    { label: 'Guest Capacity', fn: (p) => `${p.guest_min}–${p.guest_max}` },
    { label: 'Private Pool', fn: (p) => (p.has_pool ? 'Yes' : 'No') },
    { label: 'DJ / Sound', fn: (p) => (p.has_dj ? 'Included' : 'Optional') },
    { label: 'Photography', fn: (p) => (p.has_photography ? 'Included' : 'Optional') },
    { label: 'Transportation', fn: (p) => (p.has_transport ? 'Included' : 'Optional') },
    { label: 'Security Deposit', fn: (p) => `₹${Number(p.security_deposit || 0).toLocaleString('en-IN')}` },
    { label: 'Cancellation', fn: (p) => p.cancellation_flexibility },
    { label: 'Rating', fn: (p) => `★ ${p.rating} (${p.review_count})` },
    { label: 'Availability', fn: (p) => p.availability_status },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-[#222222] flex items-center gap-2"><Scale className="w-7 h-7 text-[#FF485B]" /> Mehfil Compare</h1>
          <p className="text-sm text-[#68606E]">
            {compareList.length > 0 ? `Comparing ${compareList.length} selected experiences (max 4).` : 'Preview comparison across 3 popular picks — tap the Compare icon on any card to customize.'}
          </p>
        </div>
        {compareList.length > 0 && (
          <button onClick={clearCompare} className="px-4 py-2 rounded-full border border-[#491039]/20 text-xs font-bold text-[#C41D31]">Clear All</button>
        )}
      </div>

      <div className="overflow-x-auto bg-white rounded-3xl border border-[#491039]/10 shadow-card">
        <table className="w-full text-left text-xs min-w-[640px]">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="p-4 w-44 text-[#68606E] font-bold uppercase text-[10px]">Parameter</th>
              {items.map((p) => (
                <th key={p.id} className="p-4 align-top">
                  <div className="space-y-2">
                    <div className="relative">
                      <img src={p.cover_image} alt={p.title} className="w-full h-28 object-cover rounded-xl" />
                      {compareList.length > 0 && (
                        <button onClick={() => toggleCompare(p)} className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white shadow"><X className="w-3 h-3" /></button>
                      )}
                    </div>
                    <div className="font-bold text-sm text-[#222222] line-clamp-2">{p.title}</div>
                    <button onClick={() => navigate('package-details', { id: p.id })} className="px-3 py-1 rounded-full bg-[#491039] text-white text-[10px] font-bold">Open</button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((r) => {
              const vals = items.map(r.fn);
              const differs = new Set(vals).size > 1;
              return (
                <tr key={r.label} className={differs ? 'bg-[#FFF9F2]/60' : ''}>
                  <td className="p-3.5 font-bold text-[#68606E]">{r.label} {differs && <span className="ml-1 text-[9px] text-[#FF485B]">DIFF</span>}</td>
                  {vals.map((v, i) => (
                    <td key={i} className="p-3.5 font-semibold text-[#222222] tabular-nums">{v}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const QuotationsPage: React.FC = () => {
  const { showToast, navigate, setCheckoutPayload, destinations } = useMehfil();
  const [quotations, setQuotations] = useState<any[]>([]);
  const [occasion, setOccasion] = useState('Bachelor Party');
  const [destination, setDestination] = useState('Goa');
  const [eventDate, setEventDate] = useState(() => { const d = new Date(); d.setDate(d.getDate() + 30); return d.toISOString().slice(0, 10); });
  const [guests, setGuests] = useState(10);
  const [budgetPP, setBudgetPP] = useState(12000);
  const [services, setServices] = useState<string[]>(['Private Villa', 'DJ & Sound', 'Food & BBQ']);
  const [notes, setNotes] = useState('');

  const load = () => api.get('/api/quotations').then((r) => setQuotations(r.quotations || [])).catch(() => {});
  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/api/quotations', {
        occasion,
        destination,
        event_date: eventDate,
        guest_count: guests,
        budget_per_person: budgetPP,
        budget_total: budgetPP * guests,
        required_services: services,
        special_requirements: notes,
      });
      showToast('Quotation enquiry routed to eligible organisers!');
      setNotes('');
      load();
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const acceptQuote = async (q: any, qr: any) => {
    await api.post(`/api/quotations/${q.id}/accept`, { response_id: qr.id });
    showToast(`Accepted quote from ${qr.provider_name}!`);
    setCheckoutPayload({
      title: `${q.destination} ${q.occasion} — ${qr.provider_name}`,
      city: q.destination,
      occasion: q.occasion,
      category: 'party',
      event_date: q.event_date,
      guests_count: q.guest_count,
      base_subtotal: qr.total_price,
      security_deposit: 10000,
      source_type: 'quotation',
      vendor_name: qr.provider_name,
    });
    navigate('checkout');
  };

  const toggleSvc = (s: string) => setServices((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-[#222222] flex items-center gap-2"><FileText className="w-7 h-7 text-[#FF485B]" /> Request a Custom Quotation</h1>
        <p className="text-sm text-[#68606E] mt-1">Share your brief once. Compare up to 5 verified organiser quotations with version history & no hidden charges.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <form onSubmit={submit} className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-card space-y-4 text-xs">
          <h2 className="text-lg font-extrabold text-[#222222]">Submit Requirement</h2>
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1"><span className="font-bold text-[#68606E]">Occasion</span>
              <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="w-full p-2.5 rounded-xl border border-[#491039]/15 font-semibold">
                <option>Bachelor Party</option><option>Bachelorette Party</option><option>Pre-Wedding Shoot</option><option>Corporate Offsite</option><option>Birthday</option>
              </select>
            </label>
            <label className="space-y-1"><span className="font-bold text-[#68606E]">Destination</span>
              <select value={destination} onChange={(e) => setDestination(e.target.value)} className="w-full p-2.5 rounded-xl border border-[#491039]/15 font-semibold">
                {destinations.map((d) => <option key={d.id}>{d.name}</option>)}
              </select>
            </label>
            <label className="space-y-1"><span className="font-bold text-[#68606E]">Event Date</span>
              <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full p-2.5 rounded-xl border border-[#491039]/15 font-semibold" />
            </label>
            <label className="space-y-1"><span className="font-bold text-[#68606E]">Guests</span>
              <input type="number" value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full p-2.5 rounded-xl border border-[#491039]/15 font-semibold tabular-nums" />
            </label>
          </div>
          <label className="block space-y-1"><span className="font-bold text-[#68606E]">Target Budget / Person (₹)</span>
            <input type="number" value={budgetPP} onChange={(e) => setBudgetPP(Number(e.target.value))} className="w-full p-2.5 rounded-xl border border-[#491039]/15 font-bold text-[#491039] tabular-nums" />
          </label>
          <div className="space-y-1.5">
            <span className="font-bold text-[#68606E]">Required Services</span>
            <div className="flex flex-wrap gap-1.5">
              {['Private Villa', 'DJ & Sound', 'Food & BBQ', 'Transportation', 'Photography', 'Decoration', 'Yacht / Adventure'].map((s) => (
                <button type="button" key={s} onClick={() => toggleSvc(s)} className={`px-3 py-1 rounded-full font-semibold ${services.includes(s) ? 'bg-[#491039] text-white' : 'bg-[#FFF9F2] border border-[#491039]/15'}`}>{s}</button>
              ))}
            </div>
          </div>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Dietary notes, pickup from Vapi/Mumbai, theme, etc." className="w-full p-3 rounded-xl border border-[#491039]/15" />
          <button type="submit" className="w-full py-3 rounded-full bg-[#FF485B] hover:bg-[#E82E42] text-white font-bold inline-flex items-center justify-center gap-1.5">
            <Send className="w-3.5 h-3.5" /> Send to Eligible Organisers
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          {quotations.map((q) => (
            <div key={q.id} className="bg-white rounded-3xl p-5 border border-[#491039]/10 shadow-soft space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039]">{q.status}</span>
                  <h3 className="font-bold text-base text-[#222222] mt-1">{q.occasion} in {q.destination} ({q.guest_count} guests)</h3>
                  <p className="text-xs text-[#68606E]">Date: {q.event_date} • Target: ₹{Number(q.budget_per_person).toLocaleString('en-IN')}/pp • {q.required_services.join(', ')}</p>
                </div>
                <span className="text-xs font-bold text-[#491039]">{q.responses.length}/5 Quotes</span>
              </div>

              {q.responses.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#FFF9F2] text-xs text-[#68606E] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF485B]" /> Waiting for organiser quotes (switch to Organiser portal to respond!).
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.responses.map((qr: any) => (
                    <div key={qr.id} className="p-4 rounded-2xl border border-[#491039]/10 bg-[#FFF9F2]/50 space-y-2">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <div>
                          <span className="font-bold text-sm text-[#222222]">{qr.provider_name}</span>
                          <span className="ml-2 text-[10px] font-bold text-[#68606E]">v{qr.version} • Valid till {qr.valid_until}</span>
                        </div>
                        <div className="flex items-center gap-3 tabular-nums">
                          <div className="text-right">
                            <div className="font-extrabold text-[#491039]">₹{Number(qr.total_price).toLocaleString('en-IN')}</div>
                            <div className="text-[10px] text-[#68606E]">₹{Number(qr.per_person_price).toLocaleString('en-IN')}/pp</div>
                          </div>
                          {qr.status === 'ACCEPTED' ? (
                            <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#15803D] text-xs font-bold inline-flex items-center gap-1"><Check className="w-3 h-3" /> Accepted</span>
                          ) : (
                            <button onClick={() => acceptQuote(q, qr)} className="px-3.5 py-1.5 rounded-full bg-[#491039] text-white text-xs font-bold">Accept</button>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 text-[10px] text-[#4C4552]">
                        {qr.breakdown.map((b: any, i: number) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-white border border-gray-100">{b.item}: ₹{Number(b.price).toLocaleString('en-IN')}</span>
                        ))}
                      </div>
                      {qr.notes && <p className="text-[11px] text-[#68606E]">{qr.notes}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
