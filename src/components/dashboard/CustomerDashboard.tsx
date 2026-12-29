import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Heart, 
  CreditCard, 
  Sparkles, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  User, 
  MessageSquare, 
  FileText,
  Sliders,
  HelpCircle,
  ExternalLink,
  ShieldAlert,
  PhoneCall,
  Send,
  EyeOff
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { BookingStatus } from '../../types';

export const CustomerDashboard: React.FC = () => {
  const { 
    bookings, 
    packages, 
    wishlist, 
    setActiveView, 
    cancelBooking, 
    requestRefund,
    reportEmergencyIncident,
    currentUser,
    customPackageDraft
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState<'bookings' | 'wishlist' | 'custom' | 'emergency' | 'profile'>('bookings');
  const [selectedBookingDetail, setSelectedBookingDetail] = useState<string | null>(bookings[0]?.id || null);
  const [cancelModalId, setCancelModalId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('Change in wedding date schedule');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Emergency incident reporting form state
  const [incidentType, setIncidentType] = useState('Safety Concern / Noise Dispute');
  const [incidentDescription, setIncidentDescription] = useState('');
  const [incidentReportedToast, setIncidentReportedToast] = useState(false);

  const activeBooking = bookings.find(b => b.id === selectedBookingDetail) || bookings[0];

  const handleCancel = (bookingId: string) => {
    cancelBooking(bookingId, cancelReason);
    setCancelModalId(null);
    setToastMessage(`Booking ${bookingId} has been cancelled.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRefund = (bookingId: string) => {
    requestRefund(bookingId, 'Requested cancellation with refund under platform 7-day policy');
    setToastMessage(`Refund request lodged for ${bookingId}. Our billing manager will process within 24h.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleEmergencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeBooking) return;
    reportEmergencyIncident(activeBooking.id, incidentType, incidentDescription);
    setIncidentReportedToast(true);
    setIncidentDescription('');
    setTimeout(() => setIncidentReportedToast(false), 4000);
  };

  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case 'Requested':
        return <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">Requested</span>;
      case 'Vendor Confirmation':
        return <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold">Vendor Reviewing</span>;
      case 'Compliance Review':
        return <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold">Compliance Review</span>;
      case 'Payment Pending':
        return <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold">Payment Pending</span>;
      case 'Confirmed':
        return <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">Confirmed</span>;
      case 'In Progress':
        return <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold">In Progress</span>;
      case 'Completed':
        return <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-800 text-[10px] font-bold">Completed</span>;
      case 'Cancelled':
        return <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold">Cancelled</span>;
      case 'Refund Requested':
        return <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 text-[10px] font-bold">Refund In Process</span>;
      default:
        return null;
    }
  };

  const wishlistPackages = packages.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 bg-[#222222] text-[#FAF8F5] px-4 py-3 rounded-2xl shadow-elevated border border-[#D4AF77]/40 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Customer Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#721C3B] to-[#D4AF77] text-white flex items-center justify-center font-playfair font-bold text-2xl shadow-md">
            AM
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-[#222222]">
                {currentUser.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#721C3B]/10 text-[#721C3B] text-[10px] font-bold">
                Customer Portal
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              {currentUser.email} • {currentUser.phone}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-gray-100">
            <span className="text-[10px] uppercase font-bold text-gray-400 block">Active Bookings</span>
            <span className="font-playfair text-xl font-bold text-[#721C3B]">{bookings.length}</span>
          </div>
          <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-gray-100">
            <span className="text-[10px] uppercase font-bold text-gray-400 block">Wishlist</span>
            <span className="font-playfair text-xl font-bold text-[#D4AF77]">{wishlist.length}</span>
          </div>
          <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-gray-100">
            <span className="text-[10px] uppercase font-bold text-gray-400 block">Safety Escrow</span>
            <span className="font-playfair text-xl font-bold text-emerald-600">Active</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto pb-1 text-xs font-semibold">
        {[
          { id: 'bookings', label: `My Bookings (${bookings.length})` },
          { id: 'wishlist', label: `Saved Wishlist (${wishlist.length})` },
          { id: 'custom', label: 'Custom Drafts' },
          { id: 'emergency', label: 'Emergency Support & SOS' },
          { id: 'profile', label: 'Account Profile' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 border-b-2 whitespace-nowrap transition-all ${
              activeTab === tab.id 
                ? 'border-[#721C3B] text-[#721C3B] font-bold' 
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: BOOKINGS LIST & DETAILS */}
      {activeTab === 'bookings' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Bookings List */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Your Experience Reservations
            </h3>

            {bookings.map(b => (
              <div 
                key={b.id}
                onClick={() => setSelectedBookingDetail(b.id)}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all space-y-3 ${
                  selectedBookingDetail === b.id 
                    ? 'border-[#721C3B] bg-white shadow-card' 
                    : 'border-gray-200 bg-white hover:border-[#D4AF77]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-gray-400">{b.id}</span>
                  {getStatusBadge(b.status)}
                </div>

                <div className="flex items-center gap-3">
                  <img 
                    src={b.packageImage} 
                    alt={b.packageTitle} 
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-[#222222] truncate">{b.packageTitle}</h4>
                    <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#721C3B]" /> {b.city}
                    </p>
                    <p className="text-[11px] text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-400" /> {b.eventDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                  <span className="text-gray-500">Amount:</span>
                  <span className="font-bold text-[#721C3B]">₹{b.totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right 2 Columns: Detailed Status Workflow & Actions */}
          <div className="lg:col-span-2">
            {activeBooking ? (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-8">
                
                {/* Header of Detail */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-400">{activeBooking.id}</span>
                      {getStatusBadge(activeBooking.status)}
                    </div>
                    <h2 className="font-playfair text-2xl font-bold text-[#222222] mt-1">
                      {activeBooking.packageTitle}
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Host: <strong className="text-[#222222]">{activeBooking.vendorName}</strong>
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {activeBooking.status !== 'Cancelled' && activeBooking.status !== 'Refund Requested' && (
                      <button 
                        onClick={() => setCancelModalId(activeBooking.id)}
                        className="px-3.5 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold"
                      >
                        Cancel Booking
                      </button>
                    )}

                    {activeBooking.status === 'Cancelled' && !activeBooking.refundRequested && (
                      <button 
                        onClick={() => handleRefund(activeBooking.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Claim Escrow Refund</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Booking Status Timeline Workflow */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Live Booking Status Pipeline
                  </h4>

                  <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 space-y-4">
                    {activeBooking.timeline.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-[#721C3B] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                          ✓
                        </div>
                        <div className="text-xs space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[#222222]">{step.status}</span>
                            <span className="text-[10px] text-gray-400">({step.timestamp})</span>
                          </div>
                          <p className="text-gray-600">{step.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trust, Safety & Regulatory Checks */}
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs">
                  <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-emerald-700" /> Attached Safety Arrangements
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-emerald-900 pt-1">
                    <div>• Security Agency: {activeBooking.safetyRiskAssessment.assignedSecurity.agencyName}</div>
                    <div>• Medical: {activeBooking.safetyRiskAssessment.assignedSecurity.medicalStandby}</div>
                    <div>• Emergency Host: {activeBooking.safetyRiskAssessment.emergencyContacts.eventCoordinatorName} ({activeBooking.safetyRiskAssessment.emergencyContacts.coordinatorPhone})</div>
                    <div>• Insurance Policy: {activeBooking.safetyRiskAssessment.insurancePolicyNumber || 'Active Escrow Coverage'}</div>
                  </div>
                </div>

                {/* Financial Invoice Breakdown */}
                <div className="p-5 rounded-2xl border border-gray-200 space-y-3 text-xs">
                  <h5 className="font-bold text-[#222222]">Itemized Quotation Invoice</h5>
                  <div className="flex justify-between text-gray-600">
                    <span>Base Group Package:</span>
                    <span>₹{activeBooking.basePrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Mandatory Trust & Safety Fee:</span>
                    <span>₹{activeBooking.mandatorySafetyFee?.toLocaleString('en-IN') || '2,000'}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Platform Concierge Escrow:</span>
                    <span>₹{activeBooking.platformFee}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>GST (18%):</span>
                    <span>₹{activeBooking.gstTax.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="pt-2 border-t border-gray-100 flex justify-between font-bold text-sm text-[#721C3B]">
                    <span>Total Amount Paid (Demo):</span>
                    <span>₹{activeBooking.totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>

              </div>
            ) : (
              <div className="p-8 text-center bg-white rounded-3xl border border-gray-200 text-gray-500 text-xs">
                No active booking selected.
              </div>
            )}
          </div>

        </div>
      )}

      {/* TAB 2: EMERGENCY SUPPORT & SOS (Requirement 12) */}
      {activeTab === 'emergency' && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-red-200 shadow-card space-y-8">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center font-bold">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                Emergency Assistance & SOS Coordination
              </h3>
              <p className="text-xs text-gray-500">
                Direct hotline to assigned on-site event coordinator, venue security chief, and local emergency response.
              </p>
            </div>
          </div>

          {activeBooking ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Assigned Coordinator</span>
                <div className="font-bold text-base text-[#222222]">
                  {activeBooking.safetyRiskAssessment.emergencyContacts.eventCoordinatorName}
                </div>
                <div className="text-[#721C3B] font-bold flex items-center gap-1.5 pt-1">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{activeBooking.safetyRiskAssessment.emergencyContacts.coordinatorPhone}</span>
                </div>
                <span className="text-[10px] text-gray-500 block">On-call during event window</span>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Venue Security Chief</span>
                <div className="font-bold text-base text-[#222222]">
                  {activeBooking.safetyRiskAssessment.emergencyContacts.venueSecurityHead}
                </div>
                <div className="text-[#721C3B] font-bold flex items-center gap-1.5 pt-1">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{activeBooking.safetyRiskAssessment.emergencyContacts.securityPhone}</span>
                </div>
                <span className="text-[10px] text-gray-500 block">Stationed on premises</span>
              </div>

              <div className="p-5 rounded-2xl bg-red-50 border border-red-200 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 block">National Emergency SOS</span>
                <div className="font-bold text-base text-red-950">
                  Police & Medical Dispatch
                </div>
                <div className="text-red-700 font-bold text-lg flex items-center gap-1.5 pt-0.5">
                  <PhoneCall className="w-4 h-4" />
                  <span>112 (Emergency)</span>
                </div>
                <span className="text-[10px] text-red-800 block">Hospital: {activeBooking.safetyRiskAssessment.emergencyContacts.nearestHospital}</span>
              </div>

            </div>
          ) : null}

          {/* Incident Reporting Form */}
          <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-gray-200 space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#721C3B]">
              Report an On-Site Incident / Noise / Safety Concern
            </h4>

            {incidentReportedToast ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">
                ✓ Incident report lodged! Mehfil Emergency Desk and Coordinator dispatched for immediate resolution.
              </div>
            ) : (
              <form onSubmit={handleEmergencySubmit} className="space-y-3 text-xs">
                <div>
                  <label className="text-gray-700 block font-semibold mb-1">Issue Category</label>
                  <select 
                    value={incidentType}
                    onChange={(e) => setIncidentType(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 bg-white"
                  >
                    <option value="Safety Concern / Noise Dispute">Safety Concern / Noise Dispute</option>
                    <option value="Medical Assistance Needed">Medical Assistance Needed</option>
                    <option value="Unauthorized Person at Venue">Unauthorized Person at Venue</option>
                    <option value="Equipment / Drone Hazard">Equipment / Drone Hazard</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-700 block font-semibold mb-1">Incident Details</label>
                  <textarea 
                    rows={3}
                    required
                    placeholder="Describe what happened, exact location, or immediate assistance required..."
                    value={incidentDescription}
                    onChange={(e) => setIncidentDescription(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 bg-white"
                  />
                </div>

                <button 
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700"
                >
                  Dispatch Incident to Trust & Safety Desk
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Cancellation Modal */}
      {cancelModalId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4">
            <h3 className="font-playfair text-xl font-bold text-[#222222]">Confirm Cancellation</h3>
            <p className="text-xs text-gray-600">
              Are you sure you want to cancel booking <strong>{cancelModalId}</strong>?
            </p>
            <textarea 
              rows={3}
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              className="w-full p-2.5 text-xs rounded-xl border border-gray-200"
              placeholder="State reason for cancellation..."
            />
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setCancelModalId(null)} className="px-4 py-2 text-xs font-semibold text-gray-500">Cancel</button>
              <button 
                onClick={() => handleCancel(cancelModalId)}
                className="px-4 py-2 text-xs font-semibold bg-red-600 text-white rounded-xl"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
