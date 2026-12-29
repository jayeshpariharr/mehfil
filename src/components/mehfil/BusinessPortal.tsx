import React, { useEffect, useState } from 'react';
import { Building2, Users, Check, Send } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import { PackageCard } from './PackageCard';

export const BusinessPortal: React.FC = () => {
  const { showToast } = useMehfil();
  const [pkgs, setPkgs] = useState<any[]>([]);
  const [company, setCompany] = useState('');
  const [headcount, setHeadcount] = useState(30);
  const [city, setCity] = useState('Lonavala');
  const [brief, setBrief] = useState('');

  useEffect(() => {
    api.get('/api/packages?vertical=business&page_size=12').then((r) => setPkgs(r.items || [])).catch(() => {});
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/api/quotations', {
      customer_name: company,
      occasion: 'Corporate Offsite',
      destination: city,
      guest_count: headcount,
      budget_per_person: 12000,
      budget_total: headcount * 12000,
      required_services: ['Stay & Conference Deck', 'Meals', 'Team Building', 'Transport'],
      special_requirements: brief,
    });
    setCompany(''); setBrief('');
    showToast('Corporate brief sent to Mehfil Business desk!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <section className="rounded-3xl bg-[#491039] text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D4AF77]">
            <Building2 className="w-4 h-4" /> Mehfil Business
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">Corporate offsites, team retreats & annual celebrations.</h1>
          <p className="text-sm text-white/80 max-w-xl">Managed group logistics, GST-ready invoicing, single-point organiser accountability & curated activities.</p>
          <div className="flex flex-wrap gap-4 text-xs pt-1">
            {['Consolidated GST Billing', 'Dedicated Coordinator', 'Curated Team Building'].map((x) => (
              <span key={x} className="inline-flex items-center gap-1 font-semibold"><Check className="w-4 h-4 text-[#FF485B]" /> {x}</span>
            ))}
          </div>
        </div>
        <form onSubmit={submit} className="lg:col-span-5 bg-white text-[#222222] rounded-3xl p-6 space-y-3 text-xs shadow-elevated">
          <h3 className="text-base font-extrabold">Request Corporate Proposal</h3>
          <input required value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name" className="w-full p-2.5 rounded-xl border border-[#491039]/15" />
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-0.5"><span className="text-[#68606E] font-bold">Team size</span><input type="number" value={headcount} onChange={(e) => setHeadcount(Number(e.target.value))} className="w-full p-2.5 rounded-xl border border-[#491039]/15 tabular-nums" /></label>
            <label className="space-y-0.5"><span className="text-[#68606E] font-bold">Preferred city</span><input value={city} onChange={(e) => setCity(e.target.value)} className="w-full p-2.5 rounded-xl border border-[#491039]/15" /></label>
          </div>
          <textarea rows={2} value={brief} onChange={(e) => setBrief(e.target.value)} placeholder="Dates, AV/meeting room needs, dietary notes..." className="w-full p-2.5 rounded-xl border border-[#491039]/15" />
          <button type="submit" className="w-full py-3 rounded-full bg-[#FF485B] text-white font-bold inline-flex items-center justify-center gap-1.5">
            <Send className="w-3.5 h-3.5" /> Submit Bulk Enquiry
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-[#222222] flex items-center gap-2"><Users className="w-6 h-6 text-[#FF485B]" /> Sample Offsite & Retreat Packages</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pkgs.map((p) => <PackageCard key={p.id} pkg={p} />)}
        </div>
      </section>
    </div>
  );
};
