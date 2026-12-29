import React, { useEffect, useState } from 'react';
import { ShieldCheck, Lock, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import { MehfilLogo } from '../common/MehfilLogo';
import type { UserRole } from '../../types/mehfil';

export const CheckoutPage: React.FC = () => {
  const { checkoutPayload, user, navigate, showToast } = useMehfil();
  const [name, setName] = useState(user?.name || 'Aarav Mehta');
  const [email, setEmail] = useState(user?.email || 'aarav@demo.mehfil.local');
  const [phone, setPhone] = useState(user?.phone || '+91 98251 99882');
  const [coupon, setCoupon] = useState('');
  const [payMode, setPayMode] = useState<'advance' | 'full' | 'enquiry'>('advance');
  const [method, setMethod] = useState('UPI_SANDBOX');
  const [notes, setNotes] = useState('');
  const [pricing, setPricing] = useState<any>(null);
  const [holdToken, setHoldToken] = useState<string | null>(null);
  const [holdError, setHoldError] = useState<string | null>(null);
  const [booking, setBooking] = useState<any>(null);
  const [busy, setBusy] = useState(false);

  const pl = checkoutPayload || {
    title: 'Sample Celebration Booking',
    city: 'Goa',
    category: 'party',
    occasion: 'Bachelor Party',
    event_date: new Date(Date.now() + 21 * 86400000).toISOString().slice(0, 10),
    guests_count: 10,
    base_subtotal: 78000,
    security_deposit: 15000,
    package_id: 'pkg-coral-offer-1',
  };

  useEffect(() => {
    const addonsTotal = (pl.addons || []).reduce((s: number, a: any) => s + Number(a.price || 0), 0);
    api.post('/api/pricing/calculate', {
      base_subtotal: pl.base_subtotal || 0,
      addons_total: addonsTotal,
      extra_guest_charges: 0,
      category: pl.category || 'party',
      security_deposit: pl.security_deposit || 0,
      coupon_code: coupon || undefined,
    }).then(setPricing).catch(() => {});
  }, [pl, coupon]);

  const placeHold = async () => {
    setHoldError(null);
    try {
      const r = await api.post('/api/holds', {
        resource_type: 'package',
        resource_id: pl.package_id || 'custom',
        event_date: pl.event_date,
        slot_label: 'Full Day',
      });
      setHoldToken(r.hold_token);
      showToast('Inventory held for 15 minutes!');
    } catch (e: any) {
      setHoldError(e.message);
      showToast(e.message, 'error');
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const total = pricing?.total_payable || pl.base_subtotal;
      const payAmt = payMode === 'enquiry' ? 0 : payMode === 'full' ? total : Math.round(total * 0.35);
      const idemKey = `chk-${pl.package_id || 'cust'}-${pl.event_date}-${Date.now()}`;
      const res = await api.post(
        '/api/bookings',
        {
          ...pl,
          customer_name: name,
          customer_email: email,
          customer_phone: phone,
          coupon_code: coupon || undefined,
          hold_token: holdToken || undefined,
          pay_amount: payAmt,
          payment_method: method,
          special_requests: notes,
          save_as_enquiry: payMode === 'enquiry',
        },
        { 'X-Idempotency-Key': idemKey }
      );
      setBooking(res.booking);
      showToast(`Booking ${res.booking.booking_code} recorded!`);
    } catch (e: any) {
      showToast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  if (booking) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 space-y-6">
        <div className="bg-white rounded-3xl p-8 border border-[#491039]/10 shadow-elevated text-center space-y-4">
          <CheckCircle2 className="w-14 h-14 text-[#15803D] mx-auto" />
          <span className="inline-block px-3 py-1 rounded-full bg-[#FFF9F2] text-[11px] font-bold text-[#B45309]">
            SANDBOX BOOKING — NO REAL PAYMENT CHARGED
          </span>
          <h1 className="text-3xl font-extrabold text-[#222222]">Booking {booking.booking_code}</h1>
          <p className="text-sm text-[#68606E]">{booking.title} • {booking.city} • {booking.event_date} ({booking.guests_count} guests)</p>
          <div className="p-4 rounded-2xl bg-[#FFF9F2] text-xs space-y-1.5 text-left tabular-nums">
            <div className="flex justify-between"><span>Status</span><strong className="text-[#491039]">{booking.status}</strong></div>
            <div className="flex justify-between"><span>Total Payable</span><strong>₹{Number(booking.total_payable).toLocaleString('en-IN')}</strong></div>
            <div className="flex justify-between"><span>Sandbox Authorized</span><strong className="text-[#15803D]">₹{Number(booking.amount_paid).toLocaleString('en-IN')}</strong></div>
            <div className="flex justify-between"><span>Refundable Deposit (Excluded from revenue)</span><span>₹{Number(booking.security_deposit).toLocaleString('en-IN')}</span></div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button onClick={() => navigate('my-mehfil')} className="px-6 py-3 rounded-full bg-[#491039] text-white text-xs font-bold">Open My Mehfil</button>
            <button onClick={() => navigate('home')} className="px-6 py-3 rounded-full border border-[#491039]/20 text-xs font-bold">Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-[#222222]">Checkout & Slot Reservation</h1>
        <p className="text-xs text-[#B45309] font-semibold mt-1 flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4" /> Development Sandbox Mode — No real money or card data is processed.
        </p>
      </div>

      <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-card space-y-5 text-xs">
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFF9F2]">
            <div>
              <div className="font-bold text-[#222222]">Temporary Inventory Hold</div>
              <div className="text-[11px] text-[#68606E]">Prevents double-booking of final slot while checking out.</div>
            </div>
            {holdToken ? (
              <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#15803D] font-bold inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Held (15m)</span>
            ) : (
              <button type="button" onClick={placeHold} className="px-3.5 py-1.5 rounded-full bg-[#491039] text-white font-bold">Hold Slot</button>
            )}
          </div>
          {holdError && <div className="p-3 rounded-xl bg-[#FFF1F2] text-[#C41D31] font-semibold">{holdError}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1"><span className="font-bold text-[#68606E]">Full Name</span><input required value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2.5 rounded-xl border border-[#491039]/15" /></label>
            <label className="space-y-1"><span className="font-bold text-[#68606E]">Email</span><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2.5 rounded-xl border border-[#491039]/15" /></label>
            <label className="space-y-1 sm:col-span-2"><span className="font-bold text-[#68606E]">Phone</span><input required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-2.5 rounded-xl border border-[#491039]/15" /></label>
          </div>

          <div className="space-y-2">
            <span className="font-bold text-[#68606E] block">Booking Mode</span>
            <div className="grid grid-cols-3 gap-2">
              {([['advance', '35% Advance'], ['full', 'Full Payment'], ['enquiry', 'Enquiry Only']] as const).map(([k, lbl]) => (
                <button type="button" key={k} onClick={() => setPayMode(k)} className={`p-2.5 rounded-xl border font-bold ${payMode === k ? 'border-[#FF485B] bg-[#FFF1F2] text-[#491039]' : 'border-gray-200'}`}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {payMode !== 'enquiry' && (
            <div className="space-y-2">
              <span className="font-bold text-[#68606E] block">Sandbox Payment Method</span>
              <div className="grid grid-cols-3 gap-2">
                {['UPI_SANDBOX', 'CARD_SANDBOX', 'NETBANK_SANDBOX'].map((m) => (
                  <button type="button" key={m} onClick={() => setMethod(m)} className={`p-2 rounded-xl border text-[11px] font-bold ${method === m ? 'border-[#491039] bg-[#FBF3F8]' : 'border-gray-200'}`}>
                    {m.replace('_SANDBOX', '')} (Test)
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon (try MEHFIL10 or SQUAD2500)" className="flex-1 p-2.5 rounded-xl border border-[#491039]/15 uppercase font-mono" />
          </div>

          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Dietary notes, early check-in, pickup point..." className="w-full p-2.5 rounded-xl border border-[#491039]/15" />

          <button disabled={busy} type="submit" className="w-full py-3.5 rounded-full bg-[#FF485B] hover:bg-[#E82E42] text-white text-sm font-bold shadow-coral inline-flex items-center justify-center gap-2">
            <Lock className="w-4 h-4" />
            {busy ? 'Processing…' : payMode === 'enquiry' ? 'Submit Enquiry' : 'Authorize Sandbox Booking'}
          </button>
        </div>

        <aside className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#491039]/15 shadow-card space-y-4 text-xs tabular-nums">
          <h3 className="text-base font-extrabold text-[#222222]">{pl.title}</h3>
          <p className="text-[#68606E]">{pl.city} • {pl.event_date} • {pl.guests_count} guests</p>
          {pricing && (
            <div className="space-y-1.5 pt-3 border-t border-gray-100">
              <div className="flex justify-between"><span>Base subtotal</span><span>₹{pricing.subtotal.toLocaleString('en-IN')}</span></div>
              {pricing.addons_total > 0 && <div className="flex justify-between"><span>Upgrades</span><span>₹{pricing.addons_total.toLocaleString('en-IN')}</span></div>}
              {pricing.discount > 0 && <div className="flex justify-between text-[#15803D] font-bold"><span>Coupon ({pricing.applied_coupon})</span><span>−₹{pricing.discount.toLocaleString('en-IN')}</span></div>}
              <div className="flex justify-between"><span>Planning + convenience fee</span><span>₹{(pricing.planning_fee + pricing.convenience_fee).toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between"><span>GST ({pricing.gst_pct}%)</span><span>₹{pricing.gst_tax.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-[#68606E]"><span>Refundable deposit</span><span>₹{pricing.security_deposit.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-base font-extrabold text-[#491039] pt-2 border-t border-gray-100">
                <span>Total Payable</span><span>₹{pricing.total_payable.toLocaleString('en-IN')}</span>
              </div>
              {payMode === 'advance' && (
                <div className="flex justify-between text-[#FF485B] font-bold">
                  <span>Due Now (35% Advance)</span><span>₹{Math.round(pricing.total_payable * 0.35).toLocaleString('en-IN')}</span>
                </div>
              )}
            </div>
          )}
          <div className="p-3 rounded-xl bg-[#ECFDF5] text-[#15803D] text-[11px] flex gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Server-validated pricing with idempotent transaction key to prevent double charging.</span>
          </div>
        </aside>
      </form>
    </div>
  );
};

export const AuthScreen: React.FC = () => {
  const { login, register, switchDemoRole, demoMode, navigate, showToast } = useMehfil();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('aarav@demo.mehfil.local');
  const [password, setPassword] = useState('mehfil123');
  const [role, setRole] = useState<UserRole>('customer');
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    try {
      const u = mode === 'login' ? await login(email, password) : await register({ name, email, password, role });
      navigate(u.role === 'customer' ? 'my-mehfil' : (u.role as any));
    } catch (e: any) {
      setErr(e.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-6">
      <div className="bg-white rounded-3xl p-8 border border-[#491039]/10 shadow-elevated space-y-5">
        <div className="text-center space-y-2 flex flex-col items-center">
          <MehfilLogo size="lg" />
          <p className="text-xs text-[#68606E]">You bring your people. We bring it all together.</p>
        </div>

        <div className="flex p-1 rounded-full bg-[#FFF9F2] text-xs font-bold">
          <button onClick={() => setMode('login')} className={`flex-1 py-2 rounded-full ${mode === 'login' ? 'bg-[#491039] text-white' : ''}`}>Sign in</button>
          <button onClick={() => setMode('register')} className={`flex-1 py-2 rounded-full ${mode === 'register' ? 'bg-[#491039] text-white' : ''}`}>Register</button>
        </div>

        {err && <div className="p-2.5 rounded-xl bg-[#FFF1F2] text-[#C41D31] text-xs font-semibold">{err}</div>}

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          {mode === 'register' && (
            <>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full p-3 rounded-xl border border-[#491039]/15" />
              <select value={role} onChange={(e) => setRole(e.target.value as UserRole)} className="w-full p-3 rounded-xl border border-[#491039]/15 font-semibold">
                <option value="customer">Customer</option>
                <option value="partner">Vendor / Partner</option>
                <option value="organiser">Event Organiser</option>
                <option value="business">Corporate Business</option>
              </select>
            </>
          )}
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full p-3 rounded-xl border border-[#491039]/15" />
          <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (min 6 chars)" className="w-full p-3 rounded-xl border border-[#491039]/15" />
          <button type="submit" className="w-full py-3 rounded-full bg-[#FF485B] hover:bg-[#E82E42] text-white font-bold text-sm">
            {mode === 'login' ? 'Sign in' : 'Create Account'}
          </button>
        </form>

        {demoMode && (
          <div className="pt-4 border-t border-gray-100 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#FF485B] text-center">Local Demo Switcher (Password: mehfil123)</div>
            <div className="grid grid-cols-2 gap-2">
              {(['customer', 'partner', 'organiser', 'coordinator', 'business', 'admin'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  onClick={async () => {
                    await switchDemoRole(r);
                    showToast(`Signed in as demo ${r}`);
                    navigate(r === 'customer' ? 'my-mehfil' : (r as any));
                  }}
                  className="py-2 rounded-xl bg-[#FFF9F2] hover:bg-[#FBF3F8] border border-[#491039]/15 text-xs font-bold capitalize text-[#491039]"
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
