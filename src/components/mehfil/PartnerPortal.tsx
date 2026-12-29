import React, { useEffect, useState } from 'react';
import { Briefcase, Plus, CheckCircle2, Star } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';

const DYNAMIC_FIELDS: Record<string, { name: string; label: string; placeholder: string }[]> = {
  property: [
    { name: 'property_type', label: 'Property Type', placeholder: 'Private Pool Villa / Farmhouse' },
    { name: 'bedrooms', label: 'Bedrooms / Bathrooms / Beds', placeholder: '5 BHK / 5 Bath / 6 Beds' },
    { name: 'max_guests', label: 'Max Guest Capacity', placeholder: '12' },
    { name: 'music_curfew', label: 'Music Restrictions & Curfew', placeholder: '10 PM outdoor cutoff' },
    { name: 'security_deposit', label: 'Refundable Deposit (₹)', placeholder: '15000' },
    { name: 'weekday_weekend', label: 'Weekday / Weekend Rate', placeholder: '₹28k / ₹35k' },
  ],
  photographer: [
    { name: 'styles', label: 'Photography Styles', placeholder: 'Candid, Editorial, Royal' },
    { name: 'equipment', label: 'Camera Equipment', placeholder: 'Sony A7RV, FX3, Gimbal' },
    { name: 'team_size', label: 'Team Size & Duration', placeholder: '3 crew • 8 hrs' },
    { name: 'edited_qty', label: 'Edited Photos / Video / RAW', placeholder: '60 stills • 3 reels • RAW yes' },
    { name: 'delivery_days', label: 'Delivery Timeline & Revisions', placeholder: '14 days • 2 revisions' },
    { name: 'travel_charges', label: 'Outstation Travel Charges', placeholder: '₹18/km beyond 30km' },
  ],
  makeup: [
    { name: 'styles', label: 'Makeup Styles', placeholder: 'HD Bridal, Soft Glam, Dewy' },
    { name: 'products', label: 'Products Used', placeholder: 'NARS, Charlotte Tilbury, MAC' },
    { name: 'duration', label: 'Duration & Trial Availability', placeholder: '2.5 hrs • Trial available' },
    { name: 'travel_charges', label: 'Travel Charges', placeholder: '₹1,500 outstation' },
  ],
  dj: [
    { name: 'genres', label: 'Music Genres', placeholder: 'Bollywood, Deep House, Sufi' },
    { name: 'equipment', label: 'Sound & Light Equipment', placeholder: 'CDJ-3000, JBL 4000W' },
    { name: 'setup', label: 'Setup Requirements & Duration', placeholder: '15A point • 4 hrs set' },
    { name: 'radius', label: 'Travel Radius (km)', placeholder: '80 km' },
  ],
  catering: [
    { name: 'cuisine', label: 'Cuisines & Preferences', placeholder: 'North Indian, BBQ, Veg/Jain/Vegan' },
    { name: 'min_guests', label: 'Minimum Guests & Price/pp', placeholder: 'Min 8 pax • ₹850/pp' },
    { name: 'staff', label: 'Serving Staff Included', placeholder: '2 servers + 1 live chef' },
  ],
  transport: [
    { name: 'vehicle', label: 'Vehicle Type & Seating', placeholder: 'Force Urbania 12-Seater' },
    { name: 'service_area', label: 'Included km & Extra km Rate', placeholder: '150 km • ₹22/km extra' },
    { name: 'driver_policy', label: 'Driver, Toll & Parking Policy', placeholder: '₹600/day • actuals' },
  ],
};

export const PartnerPortal: React.FC = () => {
  const { user, switchDemoRole, showToast } = useMehfil();
  const [tab, setTab] = useState<'overview' | 'services' | 'onboard' | 'orders' | 'payouts'>('overview');
  const [data, setData] = useState<any>(null);

  // Onboarding dynamic form
  const [obCat, setObCat] = useState<string>('photographer');
  const [obName, setObName] = useState('');
  const [obOwner, setObOwner] = useState('');
  const [obCity, setObCity] = useState('Goa');
  const [obDetails, setObDetails] = useState<Record<string, string>>({});

  // Publish new service
  const [svcName, setSvcName] = useState('');
  const [svcCat, setSvcCat] = useState('accommodation');
  const [svcCity, setSvcCity] = useState('Goa');
  const [svcPrice, setSvcPrice] = useState(18000);
  const [svcUnit, setSvcUnit] = useState('per event');

  const load = async () => {
    try {
      const r = await api.get('/api/partner/overview');
      setData(r);
    } catch {
      setData(null);
    }
  };

  useEffect(() => {
    if (user?.role === 'partner' || user?.role === 'admin') load();
  }, [user?.role]);

  if (user?.role !== 'partner' && user?.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <Briefcase className="w-10 h-10 text-[#491039] mx-auto" />
        <h1 className="text-2xl font-extrabold">Mehfil Partner Portal</h1>
        <p className="text-xs text-[#68606E]">Role-based access requires Partner or Admin credentials. Switch into the local demo Partner account to explore.</p>
        <button onClick={() => switchDemoRole('partner')} className="px-6 py-3 rounded-full bg-[#491039] text-white text-xs font-bold">
          Switch to Demo Partner Portal
        </button>
      </div>
    );
  }

  const submitOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await api.post('/api/partner/register', {
      business_name: obName,
      owner_name: obOwner,
      category: obCat,
      city: obCity,
      onboarding_details: obDetails,
    });
    showToast(`Registered (${r.vendor_id}) — sent to Admin for KYC verification!`);
    setObName(''); setObOwner(''); setObDetails({});
  };

  const publishService = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/api/partner/services', {
      name: svcName,
      category: svcCat,
      city: svcCity,
      price: svcPrice,
      pricing_unit: svcUnit,
    });
    setSvcName('');
    showToast('Service published live to marketplace!');
    load();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-soft flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF485B]">Mehfil Partner • Vendor Portal</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">{data?.vendor?.business_name || 'Partner Workspace'}</h1>
          <p className="text-xs text-[#68606E]">{data?.vendor?.city} • Rating ★ {data?.vendor?.rating || 4.8} • Status: {data?.vendor?.verification_status || 'verified'}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[['overview', 'Overview'], ['services', 'My Services'], ['orders', 'Orders'], ['payouts', 'Payouts'], ['onboard', 'Category Onboarding']].map(([k, lbl]) => (
            <button key={k} onClick={() => setTab(k as any)} className={`px-3.5 py-2 rounded-full text-xs font-bold ${tab === k ? 'bg-[#491039] text-white' : 'bg-[#FFF9F2] border border-[#491039]/15'}`}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ['Active Services', data?.services?.length || 0],
            ['Assigned Orders', data?.orders?.length || 0],
            ['Commission Rate', `${data?.vendor?.commission_pct || 12}%`],
            ['Gross Order Value', `₹${(data?.orders || []).reduce((s: number, o: any) => s + (o.amount || 0), 0).toLocaleString('en-IN')}`],
          ].map(([k, v]) => (
            <div key={String(k)} className="bg-white rounded-2xl p-5 border border-[#491039]/10">
              <div className="text-[11px] font-bold uppercase text-[#68606E]">{k}</div>
              <div className="text-2xl font-extrabold text-[#491039] mt-1 tabular-nums">{v}</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'services' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={publishService} className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#491039]/10 space-y-3 text-xs">
            <h3 className="font-extrabold text-base flex items-center gap-1.5"><Plus className="w-4 h-4 text-[#FF485B]" /> Publish New Service</h3>
            <input required value={svcName} onChange={(e) => setSvcName(e.target.value)} placeholder="Service title" className="w-full p-2.5 rounded-xl border border-[#491039]/15" />
            <div className="grid grid-cols-2 gap-2">
              <select value={svcCat} onChange={(e) => setSvcCat(e.target.value)} className="p-2.5 rounded-xl border border-[#491039]/15 font-semibold">
                <option value="accommodation">Villa / Stay</option><option value="photography">Photography</option><option value="makeup">Makeup</option><option value="entertainment">DJ / Entertainment</option><option value="food">Catering</option><option value="transportation">Transport</option>
              </select>
              <input value={svcCity} onChange={(e) => setSvcCity(e.target.value)} placeholder="City" className="p-2.5 rounded-xl border border-[#491039]/15" />
              <input type="number" value={svcPrice} onChange={(e) => setSvcPrice(Number(e.target.value))} className="p-2.5 rounded-xl border border-[#491039]/15 tabular-nums" />
              <select value={svcUnit} onChange={(e) => setSvcUnit(e.target.value)} className="p-2.5 rounded-xl border border-[#491039]/15">
                <option>per event</option><option>per night</option><option>per person</option><option>per vehicle</option>
              </select>
            </div>
            <button type="submit" className="w-full py-2.5 rounded-full bg-[#491039] text-white font-bold">Publish Service</button>
          </form>
          <div className="lg:col-span-7 space-y-3">
            {(data?.services || []).map((s: any) => (
              <div key={s.id} className="bg-white rounded-2xl p-4 border border-[#491039]/10 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] font-bold uppercase text-[#FF485B]">{s.category} • {s.city}</div>
                  <div className="font-bold text-sm text-[#222222]">{s.name}</div>
                </div>
                <div className="font-extrabold text-[#491039] text-sm tabular-nums">₹{Number(s.price).toLocaleString('en-IN')} <span className="text-[10px] font-normal text-[#68606E]">{s.pricing_unit}</span></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[560px]">
            <thead className="text-[10px] uppercase text-[#68606E] border-b border-gray-100">
              <tr><th className="py-2">Booking</th><th className="py-2">Role</th><th className="py-2">Date</th><th className="py-2">Status</th><th className="py-2 text-right">Amount</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-50 tabular-nums">
              {(data?.orders || []).map((o: any) => (
                <tr key={o.id}>
                  <td className="py-3 font-bold">{o.booking_code} • {o.customer_name}</td>
                  <td className="py-3">{o.role_label}</td>
                  <td className="py-3">{o.event_date}</td>
                  <td className="py-3"><span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#15803D] font-bold text-[10px]">{o.status}</span></td>
                  <td className="py-3 text-right font-extrabold text-[#491039]">₹{Number(o.amount).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'payouts' && (
        <div className="space-y-3">
          {(data?.settlements || []).length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center text-xs text-[#68606E]">Settlements appear here once bookings complete.</div>
          ) : (
            data.settlements.map((st: any) => (
              <div key={st.id} className="bg-white rounded-2xl p-4 border border-[#491039]/10 flex justify-between text-xs tabular-nums">
                <span className="font-bold">{st.booking_id} • {st.status}</span>
                <span>Gross ₹{st.gross_amount} − Fee ₹{st.commission_amount} = <strong className="text-[#15803D]">₹{st.net_payable}</strong></span>
              </div>
            ))
          )}
          <div className="bg-white rounded-2xl p-5 border border-[#491039]/10 space-y-2">
            <h4 className="font-bold text-sm flex items-center gap-1"><Star className="w-4 h-4 text-[#FF485B]" /> Recent Demo Reviews</h4>
            {(data?.reviews || []).slice(0, 3).map((r: any) => (
              <p key={r.id} className="text-xs text-[#68606E]"><strong className="text-[#222222]">{r.user_name}:</strong> {r.comment}</p>
            ))}
          </div>
        </div>
      )}

      {tab === 'onboard' && (
        <form onSubmit={submitOnboarding} className="bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-card space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-[#222222]">Dynamic Category-Specific Vendor Onboarding</h3>
              <p className="text-[#68606E]">Fields adapt automatically to the selected vendor category.</p>
            </div>
            <select value={obCat} onChange={(e) => { setObCat(e.target.value); setObDetails({}); }} className="px-3.5 py-2 rounded-full bg-[#491039] text-white font-bold">
              <option value="property">Villa / Property Owner</option>
              <option value="photographer">Photographer</option>
              <option value="makeup">Makeup Artist</option>
              <option value="dj">DJ / Entertainment</option>
              <option value="catering">Caterer</option>
              <option value="transport">Transportation Provider</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required value={obName} onChange={(e) => setObName(e.target.value)} placeholder="Business name" className="p-2.5 rounded-xl border border-[#491039]/15" />
            <input required value={obOwner} onChange={(e) => setObOwner(e.target.value)} placeholder="Owner name" className="p-2.5 rounded-xl border border-[#491039]/15" />
            <input required value={obCity} onChange={(e) => setObCity(e.target.value)} placeholder="City" className="p-2.5 rounded-xl border border-[#491039]/15" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-gray-100">
            {(DYNAMIC_FIELDS[obCat] || []).map((f) => (
              <label key={f.name} className="space-y-1">
                <span className="font-bold text-[#491039]">{f.label}</span>
                <input
                  value={obDetails[f.name] || ''}
                  onChange={(e) => setObDetails((d) => ({ ...d, [f.name]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="w-full p-2.5 rounded-xl bg-[#FFF9F2] border border-[#491039]/15"
                />
              </label>
            ))}
          </div>
          <button type="submit" className="px-6 py-3 rounded-full bg-[#FF485B] text-white font-bold inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Submit for Admin Verification
          </button>
        </form>
      )}
    </div>
  );
};
