import React, { useEffect, useState, useCallback } from 'react';
import {
  Check,
  AlertOctagon,
  AlertTriangle,
  Lightbulb,
  Save,
  RotateCcw,
  Undo2,
  ArrowLeft,
  ArrowRight,
  SkipForward,
  Trash2,
  ShieldCheck,
} from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';
import type { CompatibilityResult, MehfilProperty, MehfilService } from '../../types/mehfil';

const STEPS = [
  { num: 1, key: 'occasion', label: 'Occasion', optional: false },
  { num: 2, key: 'destination', label: 'Destination', optional: false },
  { num: 3, key: 'dates', label: 'Dates & Duration', optional: false },
  { num: 4, key: 'guests', label: 'Guest Count', optional: false },
  { num: 5, key: 'budget', label: 'Budget', optional: false },
  { num: 6, key: 'accommodation', label: 'Accommodation', optional: true },
  { num: 7, key: 'food', label: 'Food & Beverages', optional: true },
  { num: 8, key: 'entertainment', label: 'Entertainment', optional: true },
  { num: 9, key: 'activities', label: 'Activities', optional: true },
  { num: 10, key: 'photography', label: 'Photography', optional: true },
  { num: 11, key: 'decoration', label: 'Decoration', optional: true },
  { num: 12, key: 'transportation', label: 'Transportation', optional: true },
  { num: 13, key: 'additional', label: 'Additional Services', optional: true },
  { num: 14, key: 'review', label: 'Review & Confirm', optional: false },
];

export const BuildYourOwnPage: React.FC = () => {
  const { destinations, builderPreset, setBuilderPreset, setCheckoutPayload, navigate, showToast } = useMehfil();

  const defaultDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 25);
    return d.toISOString().slice(0, 10);
  };

  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState(builderPreset?.occasion || 'Bachelor Party');
  const [city, setCity] = useState(builderPreset?.city || 'Goa');
  const [eventDate, setEventDate] = useState(builderPreset?.eventDate || defaultDate());
  const [durationNights, setDurationNights] = useState<number>(builderPreset?.durationNights ?? 2);
  const [guestsCount, setGuestsCount] = useState<number>(builderPreset?.guestsCount ?? 10);
  const [budget, setBudget] = useState<number>(builderPreset?.budget ?? 150000);
  const [alcoholRequested, setAlcoholRequested] = useState(false);

  const [properties, setProperties] = useState<MehfilProperty[]>([]);
  const [services, setServices] = useState<MehfilService[]>([]);
  const [savedPlans, setSavedPlans] = useState<any[]>([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(builderPreset?.propertyId || '');
  const [selectedServices, setSelectedServices] = useState<MehfilService[]>([]);
  const [undoStack, setUndoStack] = useState<Array<{ propId: string; svcs: MehfilService[] }>>([]);
  const [compat, setCompat] = useState<CompatibilityResult | null>(null);
  const [planTitle, setPlanTitle] = useState('My Custom Mehfil');

  useEffect(() => {
    Promise.all([
      api.get('/api/properties'),
      api.get('/api/services'),
      api.get('/api/custom-plans'),
    ]).then(([pr, sv, cp]) => {
      setProperties(pr.properties || []);
      const allSvc = sv.services || [];
      setServices(allSvc);
      setSavedPlans(cp.plans || []);
      if (builderPreset?.preselectServiceId) {
        const hit = allSvc.find((x: MehfilService) => x.id === builderPreset.preselectServiceId);
        if (hit) setSelectedServices([hit]);
      }
      if (builderPreset?.stepCategory) {
        const idx = STEPS.findIndex((s) => s.key === builderPreset.stepCategory);
        if (idx >= 0) setStep(STEPS[idx].num);
      }
      if (builderPreset) setBuilderPreset(null);
    }).catch(() => {});
  }, []);

  const selectedProp = properties.find((p) => p.id === selectedPropertyId) || null;
  const propCost = selectedProp ? selectedProp.weekday_price * Math.max(1, durationNights) : 0;
  const svcsCost = selectedServices.reduce(
    (sum, s) => sum + (s.pricing_unit === 'per person' ? s.price * guestsCount : s.price),
    0
  );
  const subtotal = propCost + svcsCost;
  const taxes = Math.round((subtotal + 798) * 0.18);
  const deposit = selectedProp ? selectedProp.security_deposit : 0;
  const grandTotal = subtotal + 798 + taxes + deposit;
  const perPerson = Math.round(grandTotal / Math.max(1, guestsCount));
  const remainingBudget = budget - grandTotal;
  const advanceEstimate = Math.round(grandTotal * 0.35);

  const runCompat = useCallback(async () => {
    try {
      const res = await api.post<CompatibilityResult>('/api/compatibility/check', {
        guests_count: guestsCount,
        city,
        event_date: eventDate,
        duration_nights: durationNights,
        budget,
        property_id: selectedPropertyId || undefined,
        service_ids: selectedServices.map((s) => s.id),
        estimated_total: grandTotal,
        alcohol_requested: alcoholRequested,
      });
      setCompat(res);
    } catch {
      // ignore
    }
  }, [guestsCount, city, eventDate, durationNights, budget, selectedPropertyId, selectedServices, grandTotal, alcoholRequested]);

  useEffect(() => {
    const t = setTimeout(runCompat, 200);
    return () => clearTimeout(t);
  }, [runCompat]);

  const pushUndo = () => setUndoStack((u) => [...u.slice(-10), { propId: selectedPropertyId, svcs: selectedServices }]);

  const pickProperty = (pid: string) => {
    pushUndo();
    setSelectedPropertyId(pid === selectedPropertyId ? '' : pid);
  };

  const toggleService = (svc: MehfilService) => {
    pushUndo();
    setSelectedServices((prev) =>
      prev.some((s) => s.id === svc.id) ? prev.filter((s) => s.id !== svc.id) : [...prev, svc]
    );
  };

  const undo = () => {
    const last = undoStack[undoStack.length - 1];
    if (!last) return;
    setSelectedPropertyId(last.propId);
    setSelectedServices(last.svcs);
    setUndoStack((u) => u.slice(0, -1));
    showToast('Undid last change', 'info');
  };

  const resetAll = () => {
    pushUndo();
    setSelectedPropertyId('');
    setSelectedServices([]);
    setAlcoholRequested(false);
    setStep(1);
    showToast('Builder reset', 'info');
  };

  const savePlan = async () => {
    try {
      await api.post('/api/custom-plans', {
        title: planTitle || `${city} ${occasion}`,
        draft: { occasion, city, eventDate, durationNights, guestsCount, budget, propertyId: selectedPropertyId, selectedServices, alcoholRequested },
        total_price: grandTotal,
        per_person_price: perPerson,
      });
      const cp = await api.get('/api/custom-plans');
      setSavedPlans(cp.plans || []);
      showToast('Draft plan saved to database — resume anytime!');
    } catch (e: any) {
      showToast(e.message, 'error');
    }
  };

  const loadPlan = (p: any) => {
    const d = p.draft || {};
    setPlanTitle(p.title);
    if (d.occasion) setOccasion(d.occasion);
    if (d.city) setCity(d.city);
    if (d.eventDate) setEventDate(d.eventDate);
    if (d.durationNights !== undefined) setDurationNights(d.durationNights);
    if (d.guestsCount) setGuestsCount(d.guestsCount);
    if (d.budget) setBudget(d.budget);
    if (d.propertyId !== undefined) setSelectedPropertyId(d.propertyId);
    if (d.selectedServices) setSelectedServices(d.selectedServices);
    showToast(`Resumed "${p.title}"`, 'info');
  };

  const confirmBooking = () => {
    if (compat && !compat.can_confirm) {
      showToast('Resolve blocking compatibility conflicts before confirming!', 'error');
      return;
    }
    setCheckoutPayload({
      title: planTitle || `Custom ${city} ${occasion}`,
      city,
      occasion,
      category: occasion.toLowerCase().includes('shoot') ? 'studios' : 'party',
      event_date: eventDate,
      guests_count: guestsCount,
      duration_nights: durationNights,
      property_id: selectedPropertyId || undefined,
      service_ids: selectedServices.map((s) => s.id),
      base_subtotal: subtotal,
      security_deposit: deposit,
      source_type: 'custom',
      custom_snapshot: { property: selectedProp?.name, services: selectedServices.map((s) => s.name) },
      cover_image: selectedProp?.cover_image || selectedServices[0]?.image || '',
      alcohol_requested: alcoholRequested,
    });
    navigate('checkout');
  };

  const curStep = STEPS[step - 1];
  const cityProps = properties.filter((p) => p.city.toLowerCase() === city.toLowerCase());
  const shownProps = cityProps.length > 0 ? cityProps : properties.slice(0, 6);
  const stepServices = services.filter((s) => {
    if (curStep.key === 'food') return s.category === 'food';
    if (curStep.key === 'entertainment') return s.category === 'entertainment';
    if (curStep.key === 'activities') return s.category === 'activities';
    if (curStep.key === 'photography') return s.category === 'photography' || s.category === 'makeup';
    if (curStep.key === 'decoration') return s.category === 'decoration';
    if (curStep.key === 'transportation') return s.category === 'transportation';
    if (curStep.key === 'additional') return s.category === 'additional';
    return false;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 space-y-6">
      {/* Top header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF485B]">14-Step Custom Builder + Live Compatibility Engine</span>
          <h1 className="text-3xl font-extrabold text-[#222222] mt-0.5">Build Your Own Mehfil</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={undo} disabled={undoStack.length === 0} className="px-3 py-2 rounded-full bg-white border border-[#491039]/15 text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40">
            <Undo2 className="w-3.5 h-3.5" /> Undo
          </button>
          <button onClick={savePlan} className="px-3 py-2 rounded-full bg-white border border-[#491039]/15 text-xs font-bold inline-flex items-center gap-1 text-[#491039]">
            <Save className="w-3.5 h-3.5" /> Save Draft
          </button>
          <button onClick={resetAll} className="px-3 py-2 rounded-full bg-white border border-[#491039]/15 text-xs font-bold inline-flex items-center gap-1 text-[#C41D31]">
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Saved drafts bar */}
      {savedPlans.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <span className="text-[11px] font-bold text-[#68606E] shrink-0">Resume saved:</span>
          {savedPlans.slice(0, 4).map((p) => (
            <button key={p.id} onClick={() => loadPlan(p)} className="px-3 py-1.5 rounded-full bg-white border border-[#491039]/15 text-xs font-semibold shrink-0 hover:border-[#491039]">
              {p.title} (₹{Number(p.total_price || 0).toLocaleString('en-IN')})
            </button>
          ))}
        </div>
      )}

      {/* 14-Step Progress Pills */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {STEPS.map((s) => (
          <button
            key={s.num}
            onClick={() => setStep(s.num)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition-colors ${
              step === s.num
                ? 'bg-[#491039] text-white'
                : s.num < step
                ? 'bg-[#FBF3F8] text-[#491039]'
                : 'bg-white border border-[#491039]/10 text-[#68606E]'
            }`}
          >
            {s.num}. {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: Step body */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#491039]/10 shadow-card space-y-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF485B]">
                Step {step} of 14 {curStep.optional && '• Optional'}
              </span>
              <h2 className="text-2xl font-extrabold text-[#222222]">{curStep.label}</h2>
            </div>
            {curStep.optional && (
              <button onClick={() => setStep((s) => Math.min(14, s + 1))} className="text-xs font-bold text-[#68606E] hover:text-[#491039] inline-flex items-center gap-1">
                Skip step <SkipForward className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {curStep.key === 'occasion' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {['Bachelor Party', 'Bachelorette Party', 'Pre-Wedding Shoot', 'Birthday Celebration', 'Anniversary', 'Proposal', 'Weekend Getaway', 'Corporate Offsite'].map((o) => (
                <button key={o} onClick={() => setOccasion(o)} className={`p-4 rounded-2xl border text-left font-bold text-sm ${occasion === o ? 'border-[#FF485B] bg-[#FFF1F2] text-[#491039]' : 'border-gray-200 hover:border-[#491039]/40'}`}>
                  {o}
                </button>
              ))}
            </div>
          )}

          {curStep.key === 'destination' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {destinations.filter((d) => !d.is_international).map((d) => (
                <button key={d.id} onClick={() => setCity(d.name)} className={`p-3 rounded-2xl border text-left ${city === d.name ? 'border-[#FF485B] bg-[#FFF1F2]' : 'border-gray-200 hover:border-[#491039]/40'}`}>
                  <div className="font-bold text-sm text-[#222222]">{d.name}</div>
                  <div className="text-[10px] text-[#68606E]">{d.state_or_country}</div>
                </button>
              ))}
            </div>
          )}

          {curStep.key === 'dates' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1 text-xs font-bold">
                <span className="text-[#68606E]">Event Start Date</span>
                <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full p-3 rounded-xl border border-[#491039]/15 text-sm" />
              </label>
              <label className="space-y-1 text-xs font-bold">
                <span className="text-[#68606E]">Duration (Nights)</span>
                <input type="number" min={0} max={14} value={durationNights} onChange={(e) => setDurationNights(Math.max(0, Number(e.target.value)))} className="w-full p-3 rounded-xl border border-[#491039]/15 text-sm tabular-nums" />
              </label>
            </div>
          )}

          {curStep.key === 'guests' && (
            <div className="space-y-4">
              <label className="block space-y-2">
                <span className="text-sm font-bold text-[#222222]">How many guests? <span className="text-[#FF485B] tabular-nums">{guestsCount}</span></span>
                <input type="range" min={2} max={40} value={guestsCount} onChange={(e) => setGuestsCount(Number(e.target.value))} className="w-full accent-[#491039]" />
              </label>
              <div className="flex flex-wrap gap-2">
                {[2, 6, 8, 10, 12, 15, 20, 30].map((n) => (
                  <button key={n} onClick={() => setGuestsCount(n)} className={`px-4 py-2 rounded-full text-xs font-bold tabular-nums ${guestsCount === n ? 'bg-[#491039] text-white' : 'bg-[#FFF9F2] border border-[#491039]/15'}`}>{n} guests</button>
                ))}
              </div>
              <p className="text-xs text-[#68606E]">Tip: Try selecting a 10–12 guest villa then raising guests to 15 to see the live BLOCKING CONFLICT check!</p>
            </div>
          )}

          {curStep.key === 'budget' && (
            <div className="space-y-4">
              <label className="block space-y-2">
                <span className="text-sm font-bold">Total Group Budget (₹)</span>
                <input type="number" step={5000} value={budget} onChange={(e) => setBudget(Math.max(5000, Number(e.target.value)))} className="w-full p-3 rounded-xl border border-[#491039]/15 text-lg font-extrabold text-[#491039] tabular-nums" />
              </label>
              <div className="flex flex-wrap gap-2">
                {[30000, 60000, 100000, 150000, 250000].map((b) => (
                  <button key={b} onClick={() => setBudget(b)} className={`px-3.5 py-1.5 rounded-full text-xs font-bold tabular-nums ${budget === b ? 'bg-[#491039] text-white' : 'bg-[#FFF9F2] border border-[#491039]/15'}`}>₹{b.toLocaleString('en-IN')}</button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold pt-2">
                <input type="checkbox" checked={alcoholRequested} onChange={(e) => setAlcoholRequested(e.target.checked)} className="accent-[#491039] w-4 h-4" />
                Enquire about licensed bar option (strictly blocked in Gujarat)
              </label>
            </div>
          )}

          {curStep.key === 'accommodation' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {shownProps.map((pr) => {
                const active = selectedPropertyId === pr.id;
                return (
                  <button key={pr.id} onClick={() => pickProperty(pr.id)} className={`rounded-2xl overflow-hidden border text-left transition-all ${active ? 'border-[#FF485B] ring-2 ring-[#FF485B]/25' : 'border-[#491039]/10 hover:border-[#491039]/35'}`}>
                    <img src={pr.cover_image} alt={pr.name} className="w-full h-32 object-cover" />
                    <div className="p-3.5 space-y-1">
                      <div className="flex justify-between text-[10px] font-bold">
                        <span className="text-[#FF485B] uppercase">{pr.property_type}</span>
                        <span className={pr.loud_music_allowed ? 'text-[#15803D]' : 'text-[#B45309]'}>
                          {pr.loud_music_allowed ? 'DJ OK till curfew' : 'No loud DJ'}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-[#222222]">{pr.name}</h4>
                      <div className="text-xs text-[#68606E]">{pr.city} • Max <strong>{pr.max_guests}</strong> guests</div>
                      <div className="text-sm font-extrabold text-[#491039] tabular-nums">₹{pr.weekday_price.toLocaleString('en-IN')}/night</div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {stepServices.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {stepServices.map((s) => {
                const active = selectedServices.some((x) => x.id === s.id);
                return (
                  <button key={s.id} onClick={() => toggleService(s)} className={`p-3.5 rounded-2xl border text-left flex gap-3 transition-all ${active ? 'border-[#FF485B] bg-[#FFF1F2]' : 'border-[#491039]/10 hover:border-[#491039]/35'}`}>
                    <img src={s.image} alt={s.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-2">
                        <h4 className="font-bold text-xs text-[#222222] line-clamp-2">{s.name}</h4>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${active ? 'bg-[#FF485B] text-white' : 'border border-gray-300'}`}>
                          {active && <Check className="w-3 h-3" />}
                        </span>
                      </div>
                      <div className="text-[10px] text-[#68606E] mt-0.5">{s.city} • {s.duration_hours}h {s.requires_loud_music ? '• Loud Sound' : ''} {s.weather_dependent ? '• Weather-dep.' : ''}</div>
                      <div className="text-xs font-extrabold text-[#491039] mt-1 tabular-nums">
                        ₹{s.price.toLocaleString('en-IN')} <span className="text-[10px] font-normal text-[#68606E]">{s.pricing_unit}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {curStep.key === 'review' && (
            <div className="space-y-4">
              <label className="block space-y-1 text-xs font-bold">
                <span className="text-[#68606E]">Plan Name</span>
                <input value={planTitle} onChange={(e) => setPlanTitle(e.target.value)} className="w-full p-3 rounded-xl border border-[#491039]/15 text-sm" />
              </label>
              <div className="p-4 rounded-2xl bg-[#FFF9F2] space-y-2 text-xs">
                <div><strong>Occasion:</strong> {occasion} • <strong>Destination:</strong> {city}</div>
                <div><strong>Date:</strong> {eventDate} • <strong>Duration:</strong> {durationNights} night(s) • <strong>Guests:</strong> {guestsCount}</div>
                {selectedProp && <div><strong>Property:</strong> {selectedProp.name} (₹{propCost.toLocaleString('en-IN')})</div>}
                {selectedServices.map((s) => (
                  <div key={s.id} className="flex justify-between">
                    <span>{s.name}</span>
                    <span className="font-bold tabular-nums">₹{(s.pricing_unit === 'per person' ? s.price * guestsCount : s.price).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={confirmBooking}
                disabled={compat ? !compat.can_confirm : false}
                className="w-full py-3.5 rounded-full bg-[#FF485B] hover:bg-[#E82E42] disabled:bg-gray-300 text-white text-sm font-bold shadow-coral"
              >
                {compat && !compat.can_confirm ? 'Resolve Blocking Conflicts First' : 'Proceed to Checkout (Sandbox)'}
              </button>
            </div>
          )}

          {/* Step nav buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <button disabled={step <= 1} onClick={() => setStep((s) => s - 1)} className="px-4 py-2 rounded-full border border-[#491039]/15 text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            {step < 14 ? (
              <button onClick={() => setStep((s) => s + 1)} className="px-5 py-2.5 rounded-full bg-[#491039] text-white text-xs font-bold inline-flex items-center gap-1">
                Next Step <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button onClick={savePlan} className="px-5 py-2.5 rounded-full bg-[#491039] text-white text-xs font-bold inline-flex items-center gap-1">
                <Save className="w-3.5 h-3.5" /> Save Plan
              </button>
            )}
          </div>
        </div>

        {/* Right: Persistent Summary + Compatibility Engine */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-[#491039]/15 shadow-card space-y-4">
            <div className="flex items-end justify-between tabular-nums">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#68606E] block">Estimated Total</span>
                <span className="text-2xl font-extrabold text-[#491039]">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-[#222222]">₹{perPerson.toLocaleString('en-IN')}</span>
                <span className="text-[10px] text-[#68606E] block">per person ({guestsCount})</span>
              </div>
            </div>

            <div className={`p-2.5 rounded-xl text-xs font-bold flex justify-between tabular-nums ${remainingBudget >= 0 ? 'bg-[#ECFDF5] text-[#15803D]' : 'bg-[#FFF1F2] text-[#C41D31]'}`}>
              <span>{remainingBudget >= 0 ? 'Remaining Budget' : 'Over Budget'}</span>
              <span>₹{Math.abs(remainingBudget).toLocaleString('en-IN')}</span>
            </div>

            {/* Selected list */}
            <div className="space-y-1.5 text-xs max-h-40 overflow-y-auto">
              {selectedProp && (
                <div className="flex justify-between items-center gap-2 py-1 border-b border-gray-50">
                  <span className="truncate font-semibold">{selectedProp.name}</span>
                  <div className="flex items-center gap-1 shrink-0 tabular-nums">
                    <span>₹{propCost.toLocaleString('en-IN')}</span>
                    <button onClick={() => pickProperty(selectedProp.id)} className="text-[#C41D31]"><Trash2 className="w-3 h-3" /></button>
                  </div>
                </div>
              )}
              {selectedServices.map((s) => (
                <div key={s.id} className="flex justify-between items-center gap-2 py-1 border-b border-gray-50">
                  <span className="truncate">{s.name}</span>
                  <div className="flex items-center gap-1 shrink-0 tabular-nums">
                    <span>₹{(s.pricing_unit === 'per person' ? s.price * guestsCount : s.price).toLocaleString('en-IN')}</span>
                    <button onClick={() => toggleService(s)} className="text-[#C41D31]"><Trash2 className="w-3 h-3" /></button>
                  </div>
                </div>
              ))}
              {!selectedProp && selectedServices.length === 0 && (
                <p className="text-[#68606E] py-2">Pick a villa or service to see live pricing & compatibility checks.</p>
              )}
            </div>

            <div className="space-y-1 text-[11px] text-[#68606E] pt-2 border-t border-gray-100 tabular-nums">
              <div className="flex justify-between"><span>Fees & GST (18%)</span><span>₹{(798 + taxes).toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between"><span>Refundable Deposit</span><span>₹{deposit.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between font-bold text-[#491039]"><span>Est. Advance (35%)</span><span>₹{advanceEstimate.toLocaleString('en-IN')}</span></div>
            </div>
          </div>

          {/* LIVE COMPATIBILITY ENGINE PANEL */}
          {compat && (
            <div className="bg-white rounded-3xl p-5 border border-[#491039]/15 shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#222222] flex items-center gap-1.5">
                  <ShieldCheck className={`w-4 h-4 ${compat.can_confirm ? 'text-[#15803D]' : 'text-[#C41D31]'}`} />
                  Compatibility Engine
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${compat.can_confirm ? 'bg-[#ECFDF5] text-[#15803D]' : 'bg-[#FFF1F2] text-[#C41D31]'}`}>
                  {compat.can_confirm ? 'Clear' : `${compat.blocking_count} Blocking`}
                </span>
              </div>
              <p className="text-[11px] text-[#68606E]">{compat.summary}</p>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {compat.issues.map((iss, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl text-[11px] space-y-0.5 border ${
                      iss.severity === 'BLOCKING CONFLICT'
                        ? 'bg-[#FFF1F2] border-[#FF485B]/40 text-[#9F1239]'
                        : iss.severity === 'WARNING'
                        ? 'bg-[#FFFBEB] border-[#F59E0B]/40 text-[#92400E]'
                        : 'bg-[#FBF3F8] border-[#491039]/15 text-[#491039]'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1">
                      {iss.severity === 'BLOCKING CONFLICT' ? <AlertOctagon className="w-3.5 h-3.5 shrink-0" /> : iss.severity === 'WARNING' ? <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> : <Lightbulb className="w-3.5 h-3.5 shrink-0" />}
                      {iss.severity}: {iss.title}
                    </div>
                    <p>{iss.message}</p>
                    <p className="opacity-85"><strong>Fix:</strong> {iss.suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
