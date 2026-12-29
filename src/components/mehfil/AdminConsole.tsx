import React, { useEffect, useState } from 'react';
import { ShieldCheck, Download, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { api, downloadBookingsCsv } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';

export const AdminConsole: React.FC = () => {
  const { user, switchDemoRole, showToast } = useMehfil();
  const [tab, setTab] = useState<'analytics' | 'vendors' | 'ranking' | 'commissions' | 'flags' | 'audit'>('analytics');
  const [data, setData] = useState<any>(null);
  const [weights, setWeights] = useState<Record<string, number>>({});
  const [newCoupon, setNewCoupon] = useState('');

  const load = () =>
    api.get('/api/admin/overview').then((r) => {
      setData(r);
      setWeights(r.ranking_weights || {});
    }).catch(() => {});

  useEffect(() => {
    if (user?.role === 'admin') load();
  }, [user?.role]);

  if (user?.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <ShieldCheck className="w-10 h-10 text-[#491039] mx-auto" />
        <h1 className="text-2xl font-extrabold">Mehfil Admin Console</h1>
        <p className="text-xs text-[#68606E]">Centralized RBAC-protected marketplace operations, revenue engine, ranking weights & audit logs.</p>
        <button onClick={() => switchDemoRole('admin')} className="px-6 py-3 rounded-full bg-[#491039] text-white text-xs font-bold">
          Switch to Demo Admin Console
        </button>
      </div>
    );
  }

  const m = data?.metrics || {};
  const weightSum = Object.values(weights).reduce((s, v) => s + Number(v || 0), 0);

  const saveWeights = async () => {
    try {
      await api.post('/api/admin/ranking-weights', { weights });
      showToast('Ranking weights saved (total = 100%)!');
      load();
    } catch (e: any) {
      showToast(e.message, 'error');
    }
  };

  const approveVendor = async (vid: string, comm: number) => {
    await api.post(`/api/admin/vendors/${vid}/approve`, { status: 'verified', commission_pct: comm });
    showToast(`Vendor verified at ${comm}% commission!`);
    load();
  };

  const toggleFlag = async (key: string, enabled: boolean) => {
    await api.post('/api/admin/feature-flags', { key, enabled });
    load();
  };

  const toggleCat = async (id: string, active: boolean) => {
    await api.post('/api/admin/categories/toggle', { id, active });
    load();
  };

  const addCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCoupon.trim()) return;
    await api.post('/api/admin/coupons', { code: newCoupon.trim(), discount_type: 'fixed', value: 2000, min_booking: 15000, max_discount: 2000 });
    setNewCoupon('');
    showToast('Coupon created!');
    load();
  };

  const revChart = [
    { name: 'GBV', value: m.gross_booking_value || 0 },
    { name: 'Supplier Pay', value: m.supplier_payable || 0 },
    { name: 'Platform Rev', value: m.platform_revenue || 0 },
    { name: 'Deposits (Held)', value: m.deposits_held_not_revenue || 0 },
    { name: 'GST', value: m.gst_collected || 0 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-[#210519] text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF77]">Mehfil Admin Console • Live SQLite BI</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">Marketplace Operations & Revenue Engine</h1>
          <p className="text-xs text-white/75 mt-1">{m.note}</p>
        </div>
        <button onClick={() => downloadBookingsCsv()} className="px-4 py-2 rounded-full bg-white text-[#491039] text-xs font-bold inline-flex items-center gap-1.5">
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {[
          ['analytics', 'Revenue & BI'],
          ['vendors', `Vendors (${m.pending_vendors || 0} pending)`],
          ['ranking', 'Ranking Weights (100%)'],
          ['commissions', 'Commissions & Coupons'],
          ['flags', 'Categories & Flags'],
          ['audit', 'Audit Logs'],
        ].map(([k, lbl]) => (
          <button key={k} onClick={() => setTab(k as any)} className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 ${tab === k ? 'bg-[#491039] text-white' : 'bg-white border border-[#491039]/15'}`}>
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
            {[
              ['Gross Booking Value', `₹${Number(m.gross_booking_value || 0).toLocaleString('en-IN')}`, 'Excludes cancelled'],
              ['Platform Revenue', `₹${Number(m.platform_revenue || 0).toLocaleString('en-IN')}`, 'Commission + fees'],
              ['Refundable Deposits', `₹${Number(m.deposits_held_not_revenue || 0).toLocaleString('en-IN')}`, 'NOT counted as revenue'],
              ['Contribution Margin', `₹${Number(m.contribution_margin || 0).toLocaleString('en-IN')}`, 'Net after est. PG cost'],
              ['Bookings (Active)', `${m.active_bookings || 0} / ${m.total_bookings || 0}`, `${m.cancelled_bookings || 0} cancelled`],
              ['Packages / Props', `${m.packages_count || 0} / ${m.properties_count || 0}`, `${m.destinations_count || 0} destinations`],
              ['Vendors / Organisers', `${m.vendors_count || 0} / ${m.organisers_count || 0}`, `${m.coordinators_count || 0} coordinators`],
              ['GST / Refunds', `₹${Number(m.gst_collected || 0).toLocaleString('en-IN')}`, `Refunds ₹${Number(m.refunds_processed || 0).toLocaleString('en-IN')}`],
            ].map(([k, v, sub]) => (
              <div key={String(k)} className="bg-white rounded-2xl p-4 border border-[#491039]/10">
                <div className="text-[10px] font-bold uppercase text-[#68606E]">{k}</div>
                <div className="text-xl font-extrabold text-[#491039] mt-1">{v}</div>
                <div className="text-[10px] text-[#68606E]">{sub}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-card">
            <h3 className="font-bold text-sm mb-4">Revenue Engine Breakdown (Live SQLite Demo Data)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revChart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EFE0CC" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val: any) => `₹${Number(val).toLocaleString('en-IN')}`} />
                  <Bar dataKey="value" fill="#491039" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'vendors' && (
        <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[600px]">
            <thead className="text-[10px] uppercase text-[#68606E] border-b border-gray-100">
              <tr><th className="py-2">Business</th><th className="py-2">Category</th><th className="py-2">City</th><th className="py-2">Status</th><th className="py-2">Commission</th><th className="py-2 text-right">Action</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(data?.pending_vendors || []).map((v: any) => (
                <tr key={v.id}>
                  <td className="py-2.5 font-bold">{v.business_name}</td>
                  <td className="py-2.5 capitalize">{v.category}</td>
                  <td className="py-2.5">{v.city}</td>
                  <td className="py-2.5"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${v.verification_status === 'verified' ? 'bg-[#ECFDF5] text-[#15803D]' : 'bg-[#FFFBEB] text-[#B45309]'}`}>{v.verification_status}</span></td>
                  <td className="py-2.5 tabular-nums">{v.commission_pct}%</td>
                  <td className="py-2.5 text-right">
                    {v.verification_status === 'pending' ? (
                      <button onClick={() => approveVendor(v.id, 13)} className="px-3 py-1 rounded-full bg-[#15803D] text-white text-[10px] font-bold">Approve (13%)</button>
                    ) : (
                      <span className="text-[#15803D] inline-flex items-center gap-0.5 text-[10px] font-bold"><CheckCircle2 className="w-3.5 h-3.5" /> Verified</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'ranking' && (
        <div className="bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-card space-y-4 max-w-2xl">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-base">Explainable Fair Ranking Weights</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-bold tabular-nums ${Math.abs(weightSum - 100) < 0.01 ? 'bg-[#ECFDF5] text-[#15803D]' : 'bg-[#FFF1F2] text-[#C41D31]'}`}>
              Total: {weightSum}%
            </span>
          </div>
          <div className="space-y-3 text-xs">
            {Object.entries(weights).map(([k, v]) => (
              <label key={k} className="grid grid-cols-12 items-center gap-3">
                <span className="col-span-5 font-semibold capitalize">{k.replace(/_/g, ' ')}</span>
                <input type="range" min={0} max={40} value={Number(v)} onChange={(e) => setWeights((w) => ({ ...w, [k]: Number(e.target.value) }))} className="col-span-5 accent-[#491039]" />
                <span className="col-span-2 text-right font-bold tabular-nums">{v}%</span>
              </label>
            ))}
          </div>
          <button onClick={saveWeights} className="px-6 py-2.5 rounded-full bg-[#491039] text-white text-xs font-bold">
            Save Ranking Weights
          </button>
        </div>
      )}

      {tab === 'commissions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 space-y-2 text-xs">
            <h3 className="font-bold text-sm">Category Commission Rules</h3>
            {(data?.commission_rules || []).map((c: any) => (
              <div key={c.id} className="p-3 rounded-xl bg-[#FFF9F2] flex justify-between tabular-nums">
                <span className="font-bold capitalize">{c.category}</span>
                <span>{c.pct_commission}% + ₹{c.planning_fee} plan + ₹{c.convenience_fee} conv</span>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 space-y-3 text-xs">
            <h3 className="font-bold text-sm">Coupons</h3>
            <form onSubmit={addCoupon} className="flex gap-2">
              <input value={newCoupon} onChange={(e) => setNewCoupon(e.target.value)} placeholder="CODE" className="flex-1 p-2 rounded-xl border border-[#491039]/15 uppercase font-mono" />
              <button type="submit" className="px-4 py-2 rounded-full bg-[#491039] text-white font-bold">Add ₹2000</button>
            </form>
            {(data?.coupons || []).map((c: any) => (
              <div key={c.id} className="p-2.5 rounded-xl bg-[#FFF9F2] flex justify-between font-mono">
                <strong>{c.code}</strong>
                <span>{c.discount_type === 'percent' ? `${c.value}%` : `₹${c.value}`} off (uses: {c.uses_count})</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'flags' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 space-y-2 text-xs">
            <h3 className="font-bold text-sm">Marketplace Categories</h3>
            {(data?.categories || []).map((c: any) => (
              <div key={c.id} className="p-3 rounded-xl bg-[#FFF9F2] flex justify-between items-center">
                <div><strong className="text-[#222222]">{c.name}</strong> <span className="text-[#68606E]">P{c.launch_priority}</span></div>
                <button onClick={() => toggleCat(c.id, !c.active)} className={`px-3 py-1 rounded-full text-[10px] font-bold ${c.active ? 'bg-[#ECFDF5] text-[#15803D]' : 'bg-gray-200 text-gray-600'}`}>
                  {c.active ? 'ACTIVE' : 'HIDDEN'}
                </button>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 space-y-2 text-xs">
            <h3 className="font-bold text-sm">Feature Flags</h3>
            {(data?.feature_flags || []).map((f: any) => (
              <div key={f.key} className="p-3 rounded-xl bg-[#FFF9F2] flex justify-between items-center">
                <div><strong className="text-[#222222]">{f.label}</strong><div className="text-[10px] text-[#68606E]">{f.description}</div></div>
                <button onClick={() => toggleFlag(f.key, !f.enabled)} className={`px-3 py-1 rounded-full text-[10px] font-bold ${f.enabled ? 'bg-[#491039] text-white' : 'bg-gray-200 text-gray-600'}`}>
                  {f.enabled ? 'ON' : 'OFF'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'audit' && (
        <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 space-y-2 text-xs max-h-[500px] overflow-y-auto">
          {(data?.audit_logs || []).map((a: any) => (
            <div key={a.id} className="p-2.5 rounded-xl bg-[#FFF9F2] flex flex-wrap justify-between gap-2 font-mono text-[11px]">
              <span><strong>{a.action}</strong> ({a.actor_role}) → {a.entity_type}:{a.entity_id}</span>
              <span className="text-[#68606E]">{a.created_at}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
