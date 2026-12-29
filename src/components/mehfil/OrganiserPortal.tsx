import React, { useEffect, useState } from 'react';
import { CalendarHeart, Lock, Plus, TrendingUp } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';

export const OrganiserPortal: React.FC = () => {
  const { user, switchDemoRole, showToast } = useMehfil();
  const [tab, setTab] = useState<'overview' | 'builder' | 'suppliers' | 'crm' | 'expenses'>('overview');
  const [data, setData] = useState<any>(null);

  // Private supplier form
  const [supName, setSupName] = useState('');
  const [supCat, setSupCat] = useState('DJ & Sound');
  const [supRate, setSupRate] = useState(8000);

  // Multi-vendor package builder (confidential cost vs selling price!)
  const [pkgTitle, setPkgTitle] = useState('Goa Sunset VIP Squad Pack');
  const [pkgCity, setPkgCity] = useState('Goa');
  const [pkgGuests, setPkgGuests] = useState(10);
  const [supplierCost, setSupplierCost] = useState(64000);
  const [sellingPrice, setSellingPrice] = useState(82000);

  // Lead & expense
  const [leadName, setLeadName] = useState('');
  const [leadBudget, setLeadBudget] = useState(120000);
  const [expLabel, setExpLabel] = useState('');
  const [expAmt, setExpAmt] = useState(4000);

  const load = () => api.get('/api/organiser/overview').then(setData).catch(() => {});
  useEffect(() => {
    if (user?.role === 'organiser' || user?.role === 'admin') load();
  }, [user?.role]);

  if (user?.role !== 'organiser' && user?.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <CalendarHeart className="w-10 h-10 text-[#491039] mx-auto" />
        <h1 className="text-2xl font-extrabold">Mehfil Organiser Portal</h1>
        <p className="text-xs text-[#68606E]">Priority workspace for event organisers with confidential supplier rates, margin calculator, CRM & coordinator assignments.</p>
        <button onClick={() => switchDemoRole('organiser')} className="px-6 py-3 rounded-full bg-[#491039] text-white text-xs font-bold">
          Switch to Demo Organiser Portal
        </button>
      </div>
    );
  }

  const margin = sellingPrice - supplierCost;
  const marginPct = ((margin / Math.max(1, sellingPrice)) * 100).toFixed(1);

  const createSupplier = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/api/organiser/suppliers', { name: supName, category: supCat, city: 'Goa', purchase_rate: supRate });
    setSupName('');
    showToast('Confidential private supplier saved (hidden from customers)!');
    load();
  };

  const publishPackage = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await api.post('/api/organiser/packages', {
      title: pkgTitle,
      city: pkgCity,
      guest_max: pkgGuests,
      supplier_purchase_cost: supplierCost,
      selling_price: sellingPrice,
      items: [
        { item_type: 'private_supplier', label: 'Villa Buyout (Private Rate)', supplier_cost: Math.round(supplierCost * 0.65), customer_price: Math.round(sellingPrice * 0.65) },
        { item_type: 'marketplace', label: 'DJ, Catering & Coordinator', supplier_cost: Math.round(supplierCost * 0.35), customer_price: Math.round(sellingPrice * 0.35) },
      ],
    });
    showToast(`Published! Margin: ₹${Number(r.margin_amount).toLocaleString('en-IN')} (${r.margin_pct}%)`);
    load();
  };

  const addLead = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/api/organiser/leads', { customer_name: leadName, occasion: 'Bachelor Party', destination: 'Goa', budget: leadBudget });
    setLeadName('');
    showToast('CRM lead added!');
    load();
  };

  const addExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/api/organiser/expenses', { label: expLabel, category: 'Ops', amount: expAmt });
    setExpLabel('');
    showToast('Expense logged!');
    load();
  };

  const prof = data?.profitability || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-[#491039] text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF77] inline-flex items-center gap-1"><Lock className="w-3.5 h-3.5" /> Confidential Organiser Workspace</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">{data?.organiser?.company_name || 'Organiser Studio'}</h1>
          <p className="text-xs text-white/75">Supplier purchase rates are strictly hidden from customer APIs & screens.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[['overview', 'Overview'], ['builder', 'Package & Margin Builder'], ['suppliers', 'Private Suppliers'], ['crm', 'Leads CRM'], ['expenses', 'Expenses']].map(([k, lbl]) => (
            <button key={k} onClick={() => setTab(k as any)} className={`px-3.5 py-2 rounded-full text-xs font-bold ${tab === k ? 'bg-[#FF485B] text-white' : 'bg-white/15 text-white'}`}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 tabular-nums">
            {[
              ['Gross Revenue', `₹${Number(prof.gross_revenue || 0).toLocaleString('en-IN')}`],
              ['Supplier Cost', `₹${Number(prof.supplier_cost || 0).toLocaleString('en-IN')}`],
              ['Gross Margin', `₹${Number(prof.gross_margin || 0).toLocaleString('en-IN')}`],
              ['Ops Expenses', `₹${Number(prof.operating_expenses || 0).toLocaleString('en-IN')}`],
              ['Net Profit', `₹${Number(prof.net_profit || 0).toLocaleString('en-IN')}`],
            ].map(([k, v]) => (
              <div key={String(k)} className="bg-white rounded-2xl p-4 border border-[#491039]/10">
                <div className="text-[10px] font-bold uppercase text-[#68606E]">{k}</div>
                <div className="text-xl font-extrabold text-[#491039] mt-1">{v}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 space-y-2">
              <h3 className="font-bold text-sm">Active Bookings & Coordinator Assignments</h3>
              {(data?.bookings || []).map((b: any) => (
                <div key={b.id} className="p-3 rounded-xl bg-[#FFF9F2] flex justify-between text-xs">
                  <div>
                    <div className="font-bold">{b.booking_code} — {b.title}</div>
                    <div className="text-[#68606E]">{b.event_date} • Coordinator: {b.coordinator_id}</div>
                  </div>
                  <span className="font-bold text-[#491039]">{b.status}</span>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 space-y-2">
              <h3 className="font-bold text-sm">Published Packages (Internal Margin View)</h3>
              {(data?.packages || []).slice(0, 6).map((p: any) => (
                <div key={p.id} className="p-3 rounded-xl bg-[#FFF9F2] flex justify-between text-xs tabular-nums">
                  <span className="font-semibold truncate pr-2">{p.title}</span>
                  <span className="shrink-0">Cost ₹{Number(p.supplier_purchase_cost).toLocaleString('en-IN')} → <strong className="text-[#15803D]">₹{Number(p.selling_price).toLocaleString('en-IN')}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'builder' && (
        <form onSubmit={publishPackage} className="bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-card space-y-4 text-xs max-w-2xl">
          <h3 className="text-lg font-extrabold flex items-center gap-2"><TrendingUp className="w-5 h-5 text-[#FF485B]" /> Multi-Vendor Package & Margin Builder</h3>
          <p className="text-[#68606E]">Combine your own services, marketplace vendors, and private suppliers. Customers only see selling price.</p>
          <input required value={pkgTitle} onChange={(e) => setPkgTitle(e.target.value)} placeholder="Package title" className="w-full p-3 rounded-xl border border-[#491039]/15 font-bold" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="space-y-1"><span className="font-bold text-[#68606E]">City</span><input value={pkgCity} onChange={(e) => setPkgCity(e.target.value)} className="w-full p-2.5 rounded-xl border border-[#491039]/15" /></label>
            <label className="space-y-1"><span className="font-bold text-[#68606E]">Max Guests</span><input type="number" value={pkgGuests} onChange={(e) => setPkgGuests(Number(e.target.value))} className="w-full p-2.5 rounded-xl border border-[#491039]/15 tabular-nums" /></label>
            <label className="space-y-1"><span className="font-bold text-[#C41D31]">Supplier Cost (Hidden)</span><input type="number" value={supplierCost} onChange={(e) => setSupplierCost(Number(e.target.value))} className="w-full p-2.5 rounded-xl border border-[#FF485B]/30 tabular-nums" /></label>
            <label className="space-y-1"><span className="font-bold text-[#15803D]">Selling Price (Public)</span><input type="number" value={sellingPrice} onChange={(e) => setSellingPrice(Number(e.target.value))} className="w-full p-2.5 rounded-xl border border-[#15803D]/30 tabular-nums" /></label>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFF9F2] flex justify-between items-center tabular-nums">
            <span className="font-bold">Projected Package Margin</span>
            <span className={`text-lg font-extrabold ${margin >= 0 ? 'text-[#15803D]' : 'text-[#C41D31]'}`}>₹{margin.toLocaleString('en-IN')} ({marginPct}%)</span>
          </div>
          <button type="submit" className="px-6 py-3 rounded-full bg-[#491039] text-white font-bold">Publish Approved Package to Marketplace</button>
        </form>
      )}

      {tab === 'suppliers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={createSupplier} className="lg:col-span-5 bg-white rounded-3xl p-5 border border-[#491039]/10 space-y-3 text-xs">
            <h3 className="font-bold text-base flex items-center gap-1"><Plus className="w-4 h-4 text-[#FF485B]" /> Add Private Supplier Rate</h3>
            <input required value={supName} onChange={(e) => setSupName(e.target.value)} placeholder="Supplier name" className="w-full p-2.5 rounded-xl border border-[#491039]/15" />
            <input value={supCat} onChange={(e) => setSupCat(e.target.value)} placeholder="Category" className="w-full p-2.5 rounded-xl border border-[#491039]/15" />
            <input type="number" value={supRate} onChange={(e) => setSupRate(Number(e.target.value))} placeholder="Net purchase rate" className="w-full p-2.5 rounded-xl border border-[#491039]/15 tabular-nums" />
            <button type="submit" className="w-full py-2.5 rounded-full bg-[#491039] text-white font-bold">Save Confidential Rate</button>
          </form>
          <div className="lg:col-span-7 space-y-2">
            {(data?.private_suppliers || []).map((ps: any) => (
              <div key={ps.id} className="bg-white rounded-2xl p-4 border border-[#491039]/10 flex justify-between items-center text-xs tabular-nums">
                <div><div className="font-bold">{ps.name}</div><div className="text-[#68606E]">{ps.category} • {ps.city} • {ps.contact}</div></div>
                <span className="font-extrabold text-[#C41D31]">Net ₹{Number(ps.purchase_rate).toLocaleString('en-IN')} / {ps.unit}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'crm' && (
        <div className="space-y-4">
          <form onSubmit={addLead} className="bg-white rounded-2xl p-4 border border-[#491039]/10 flex flex-wrap gap-2 text-xs">
            <input required value={leadName} onChange={(e) => setLeadName(e.target.value)} placeholder="Customer name" className="flex-1 min-w-[160px] p-2.5 rounded-xl border border-[#491039]/15" />
            <input type="number" value={leadBudget} onChange={(e) => setLeadBudget(Number(e.target.value))} placeholder="Budget" className="w-32 p-2.5 rounded-xl border border-[#491039]/15 tabular-nums" />
            <button type="submit" className="px-5 py-2 rounded-full bg-[#FF485B] text-white font-bold">Add Lead</button>
          </form>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(data?.leads || []).map((l: any) => (
              <div key={l.id} className="bg-white rounded-2xl p-4 border border-[#491039]/10 space-y-1 text-xs">
                <span className="px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039] font-bold text-[10px]">{l.stage}</span>
                <div className="font-bold text-sm">{l.customer_name}</div>
                <div className="text-[#68606E]">{l.occasion} • {l.destination} • {l.guests} pax</div>
                <div className="font-extrabold text-[#491039] tabular-nums">₹{Number(l.budget).toLocaleString('en-IN')}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'expenses' && (
        <div className="space-y-4">
          <form onSubmit={addExpense} className="bg-white rounded-2xl p-4 border border-[#491039]/10 flex flex-wrap gap-2 text-xs">
            <input required value={expLabel} onChange={(e) => setExpLabel(e.target.value)} placeholder="Expense description" className="flex-1 min-w-[180px] p-2.5 rounded-xl border border-[#491039]/15" />
            <input type="number" value={expAmt} onChange={(e) => setExpAmt(Number(e.target.value))} className="w-32 p-2.5 rounded-xl border border-[#491039]/15 tabular-nums" />
            <button type="submit" className="px-5 py-2 rounded-full bg-[#491039] text-white font-bold">Log Expense</button>
          </form>
          <div className="space-y-2">
            {(data?.expenses || []).map((e: any) => (
              <div key={e.id} className="bg-white rounded-2xl p-3.5 border border-[#491039]/10 flex justify-between text-xs tabular-nums">
                <span><strong>{e.label}</strong> ({e.category} • {e.expense_date})</span>
                <span className="font-bold text-[#C41D31]">₹{Number(e.amount).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
