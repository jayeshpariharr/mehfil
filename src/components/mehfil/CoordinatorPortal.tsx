import React, { useEffect, useState } from 'react';
import { ClipboardCheck, CheckCircle2, AlertTriangle, MapPin, Phone } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';

export const CoordinatorPortal: React.FC = () => {
  const { user, switchDemoRole, showToast } = useMehfil();
  const [events, setEvents] = useState<any[]>([]);
  const [incDesc, setIncDesc] = useState<Record<string, string>>({});

  const load = () => api.get('/api/bookings').then((r) => setEvents(r.bookings || [])).catch(() => {});
  useEffect(() => {
    if (user?.role === 'coordinator' || user?.role === 'admin' || user?.role === 'organiser') load();
  }, [user?.role]);

  if (!user || !['coordinator', 'organiser', 'admin'].includes(user.role)) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <ClipboardCheck className="w-10 h-10 text-[#491039] mx-auto" />
        <h1 className="text-2xl font-extrabold">Mehfil Coordinator</h1>
        <p className="text-xs text-[#68606E]">Mobile-first field portal with controlled access strictly limited to assigned events.</p>
        <button onClick={() => switchDemoRole('coordinator')} className="px-6 py-3 rounded-full bg-[#491039] text-white text-xs font-bold">
          Switch to Demo Coordinator
        </button>
      </div>
    );
  }

  const toggleCheck = async (cl: any) => {
    const next = cl.status === 'DONE' ? 'PENDING' : 'DONE';
    await api.post('/api/coordinator/checklist', { id: cl.id, status: next, proof_note: next === 'DONE' ? `Verified by ${user.name}` : '' });
    load();
  };

  const markArrived = async (orderId: string) => {
    await api.post('/api/coordinator/vendor-arrival', { order_id: orderId, arrival_status: 'ARRIVED' });
    showToast('Vendor arrival logged!');
    load();
  };

  const reportIncident = async (bookingId: string) => {
    const d = (incDesc[bookingId] || '').trim();
    if (!d) return;
    await api.post('/api/coordinator/incident', { booking_id: bookingId, category: 'On-Ground Ops', description: d, backup_requested: true });
    setIncDesc((p) => ({ ...p, [bookingId]: '' }));
    showToast('Incident reported & backup vendor alerted!');
    load();
  };

  const completeEvent = async (bookingId: string) => {
    await api.post(`/api/bookings/${bookingId}/status`, { status: 'COMPLETED', note: `Proof of service logged by coordinator ${user.name}` });
    showToast('Event marked COMPLETED with proof of service!');
    load();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5 pb-24">
      <div className="bg-[#491039] text-white rounded-3xl p-5 space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF77]">Mobile Field Ops • Assigned Events Only</span>
        <h1 className="text-2xl font-extrabold">{user.name}</h1>
        <p className="text-xs text-white/75">{events.length} assigned event(s)</p>
      </div>

      {events.map((ev) => (
        <div key={ev.id} className="bg-white rounded-3xl p-5 border border-[#491039]/10 shadow-card space-y-4">
          <div className="flex justify-between items-start gap-3">
            <div>
              <span className="px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039] text-[10px] font-bold">{ev.booking_code} • {ev.status}</span>
              <h2 className="font-bold text-base text-[#222222] mt-1">{ev.title}</h2>
              <p className="text-xs text-[#68606E] flex items-center gap-2 mt-0.5">
                <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> {ev.city}</span>
                <span>{ev.event_date}</span>
                <span className="inline-flex items-center gap-1"><Phone className="w-3 h-3" /> {ev.customer_phone}</span>
              </p>
            </div>
          </div>

          {/* Vendor arrival tracking */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase text-[#68606E]">Vendor Arrival Tracking</div>
            {(ev.vendor_orders || []).map((vo: any) => (
              <div key={vo.id} className="p-2.5 rounded-xl bg-[#FFF9F2] flex items-center justify-between text-xs">
                <span><strong>{vo.role_label}</strong> — {vo.provider_name}</span>
                {vo.arrival_status === 'ARRIVED' || vo.arrival_status === 'COMPLETED' ? (
                  <span className="text-[#15803D] font-bold">{vo.arrival_status}</span>
                ) : (
                  <button onClick={() => markArrived(vo.id)} className="px-2.5 py-1 rounded-full bg-[#491039] text-white text-[10px] font-bold">Mark Arrived</button>
                )}
              </div>
            ))}
          </div>

          {/* Interactive setup checklist */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase text-[#68606E]">Execution Checklist</div>
            {(ev.checklist || []).map((cl: any) => (
              <button key={cl.id} onClick={() => toggleCheck(cl)} className={`w-full p-2.5 rounded-xl border text-left text-xs flex items-center justify-between gap-2 ${cl.status === 'DONE' ? 'bg-[#ECFDF5] border-[#15803D]/30 text-[#15803D]' : 'bg-white border-gray-200'}`}>
                <span className="font-semibold">{cl.label}</span>
                <CheckCircle2 className={`w-4 h-4 shrink-0 ${cl.status === 'DONE' ? 'text-[#15803D]' : 'text-gray-300'}`} />
              </button>
            ))}
          </div>

          {/* Incident + Backup Vendor Request */}
          <div className="flex gap-2 pt-2 border-t border-gray-100">
            <input
              value={incDesc[ev.id] || ''}
              onChange={(e) => setIncDesc((p) => ({ ...p, [ev.id]: e.target.value }))}
              placeholder="Report incident / request backup vendor..."
              className="flex-1 px-3 py-2 rounded-full bg-[#FFF9F2] border border-[#491039]/15 text-xs"
            />
            <button onClick={() => reportIncident(ev.id)} className="px-3.5 py-2 rounded-full bg-[#B45309] text-white text-xs font-bold inline-flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> Report
            </button>
          </div>

          {ev.status !== 'COMPLETED' && (
            <button onClick={() => completeEvent(ev.id)} className="w-full py-3 rounded-full bg-[#15803D] text-white text-xs font-bold">
              Mark Event Completed & Log Proof of Service
            </button>
          )}
        </div>
      ))}
    </div>
  );
};
