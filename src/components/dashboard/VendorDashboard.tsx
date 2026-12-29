import React, { useState } from 'react';
import { 
  Briefcase, 
  DollarSign, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Calendar, 
  Clock, 
  Camera, 
  Plus, 
  FileCheck, 
  MessageSquare,
  BarChart3,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Star,
  Users,
  AlertTriangle,
  Upload,
  Send
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { BookingStatus } from '../../types';

export const VendorDashboard: React.FC = () => {
  const { 
    bookings, 
    updateBookingStatus, 
    packages, 
    vendors, 
    reviews,
    setActiveView 
  } = useMarketplace();

  const [vendorTab, setVendorTab] = useState<'overview' | 'bookings' | 'packages' | 'calendar' | 'verification' | 'finances' | 'reviews'>('overview');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Review response state
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});

  const activeVendor = vendors[0]; // Lumiere Stories Ahmedabad
  const vendorBookings = bookings.filter(b => b.vendorName.includes('Lumière') || b.vendorId === 'v-1');

  const totalEarnings = vendorBookings
    .filter(b => ['Confirmed', 'In Progress', 'Completed'].includes(b.status))
    .reduce((sum, b) => sum + (b.totalAmount * 0.85), 0); // 85% vendor payout

  const pendingRequests = vendorBookings.filter(b => b.status === 'Requested' || b.status === 'Vendor Confirmation' || b.status === 'Compliance Review');

  const handleAcceptBooking = (id: string) => {
    updateBookingStatus(id, 'Confirmed', 'Vendor confirmed schedule, crew deployment and verified safety protocols.');
    setToastMsg(`Booking ${id} accepted! Customer notified.`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleRejectBooking = (id: string) => {
    updateBookingStatus(id, 'Cancelled', 'Vendor unavailable on the requested date slot.');
    setToastMsg(`Booking ${id} declined.`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28">
      
      {/* Toast Alert */}
      {toastMsg && (
        <div className="fixed top-24 right-4 z-50 bg-[#222222] text-[#FAF8F5] px-4 py-3 rounded-2xl shadow-elevated border border-[#D4AF77]/40 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Vendor Profile Header with Licence Renewal Alert */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img 
            src={activeVendor.avatar} 
            alt={activeVendor.businessName}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-[#D4AF77]"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-[#222222]">
                {activeVendor.businessName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified Partner
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Managed by {activeVendor.name} • {activeVendor.city} • ★ {activeVendor.rating} ({activeVendor.reviewCount} Reviews)
            </p>
          </div>
        </div>

        {/* Licence Renewal Notice Badge */}
        <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
          <div>
            <span className="font-bold block">Licence Renewal Status: Active</span>
            <span className="text-[10px] text-amber-800">DGCA & GST Valid until {activeVendor.licenceExpiryDate}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto pb-1 text-xs font-semibold">
        {[
          { id: 'overview', label: 'Vendor Overview' },
          { id: 'bookings', label: `Booking Inquiries (${vendorBookings.length})` },
          { id: 'packages', label: 'My Listed Packages' },
          { id: 'calendar', label: 'Availability Calendar' },
          { id: 'finances', label: 'Earnings & Payouts' },
          { id: 'verification', label: 'Licences & Insurance' },
          { id: 'reviews', label: `Customer Reviews (${reviews.length})` }
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setVendorTab(t.id as any)}
            className={`px-4 py-2.5 border-b-2 whitespace-nowrap transition-all ${
              vendorTab === t.id 
                ? 'border-[#721C3B] text-[#721C3B] font-bold' 
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW METRICS */}
      {vendorTab === 'overview' && (
        <div className="space-y-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-[#D4AF77]/30 shadow-subtle space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Net Payouts (85%)</span>
              <div className="font-playfair text-3xl font-bold text-[#721C3B]">
                ₹{Math.round(totalEarnings).toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-emerald-600 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +22.4% from last month
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#D4AF77]/30 shadow-subtle space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Pending Inquiries</span>
              <div className="font-playfair text-3xl font-bold text-amber-600">
                {pendingRequests.length}
              </div>
              <div className="text-[11px] text-gray-500">
                Requires action within 4 hours
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#D4AF77]/30 shadow-subtle space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Acceptance Rate</span>
              <div className="font-playfair text-3xl font-bold text-emerald-600">
                96.4%
              </div>
              <div className="text-[11px] text-gray-500">
                Cancellation Rate: {activeVendor.cancellationRate}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#D4AF77]/30 shadow-subtle space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Completed Bookings</span>
              <div className="font-playfair text-3xl font-bold text-[#222222]">
                {activeVendor.completedBookingsCount}
              </div>
              <div className="text-[11px] text-gray-500">
                Across Gujarat & Rajasthan
              </div>
            </div>
          </div>

          {/* Action Queue */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-4">
            <h3 className="font-playfair text-xl font-bold text-[#222222]">
              Incoming Booking Queue & Compliance Status
            </h3>

            <div className="space-y-3">
              {vendorBookings.map(bk => (
                <div key={bk.id} className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#222222]">{bk.customerName}</span>
                      <span className="text-gray-400">({bk.id})</span>
                      <span className="px-2 py-0.5 rounded-full bg-white border text-[10px] font-semibold">{bk.status}</span>
                    </div>
                    <p className="text-gray-600">
                      {bk.packageTitle} • Date: <strong>{bk.eventDate}</strong> • Guests: {bk.guestsCount}
                    </p>
                    <p className="text-[11px] text-gray-500">
                      Portfolio Consent: <strong>{bk.customerPortfolioConsent ? 'Granted' : 'Strictly Private (Opted Out)'}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-sm text-[#721C3B] mr-2">
                      ₹{bk.totalAmount.toLocaleString('en-IN')}
                    </span>
                    {(bk.status === 'Requested' || bk.status === 'Compliance Review') && (
                      <>
                        <button 
                          onClick={() => handleAcceptBooking(bk.id)}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
                        >
                          Confirm Schedule
                        </button>
                        <button 
                          onClick={() => handleRejectBooking(bk.id)}
                          className="px-3.5 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-semibold transition-colors"
                        >
                          Decline
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB: REVIEWS & VENDOR RESPONSES (Requirement 7 & 13) */}
      {vendorTab === 'reviews' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                Customer Reviews & Public Responses
              </h3>
              <p className="text-xs text-gray-500">Only verified completed bookings are permitted to leave public ratings.</p>
            </div>
            <span className="text-xs text-[#721C3B] font-bold">Average ★ {activeVendor.rating}</span>
          </div>

          <div className="space-y-4">
            {reviews.map(rev => (
              <div key={rev.id} className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={rev.userAvatar} alt={rev.userName} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <span className="font-bold text-[#222222]">{rev.userName}</span>
                      <span className="text-gray-400 block text-[10px]">{rev.city} • {rev.couplePhotoshoot}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 font-bold text-[#222222]">
                    <Star className="w-4 h-4 fill-[#D4AF77] text-[#D4AF77]" />
                    <span>{rev.rating}.0</span>
                  </div>
                </div>

                <p className="text-gray-700 italic">"{rev.comment}"</p>

                {rev.vendorResponse ? (
                  <div className="p-3 rounded-xl bg-white border border-gray-200 space-y-1">
                    <span className="font-bold text-[#721C3B] block">Vendor Response ({rev.vendorResponse.date}):</span>
                    <p className="text-gray-600">{rev.vendorResponse.message}</p>
                  </div>
                ) : (
                  <div className="pt-2 flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Write a professional reply to this review..."
                      value={replyText[rev.id] || ''}
                      onChange={(e) => setReplyText({ ...replyText, [rev.id]: e.target.value })}
                      className="flex-1 p-2 rounded-xl border border-gray-200 bg-white"
                    />
                    <button 
                      onClick={() => {
                        setToastMsg('Response posted to review!');
                        setTimeout(() => setToastMsg(null), 3000);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#721C3B] text-white font-bold"
                    >
                      Post Reply
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: LICENCES & INSURANCE (Requirement 13) */}
      {vendorTab === 'verification' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                Mandatory Licences, Permits & Insurance Records
              </h3>
              <p className="text-xs text-gray-500">Suspension policy: Services are automatically unlisted if statutory licences expire.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-[#721C3B] text-white text-xs font-bold flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Renewed Document</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50 space-y-1">
              <span className="font-bold text-emerald-950 block">GSTIN Registration</span>
              <p className="text-emerald-800">{activeVendor.kycDocuments.gstNumber}</p>
              <span className="text-[10px] font-bold text-emerald-700">✓ Active & Tax-Compliant</span>
            </div>

            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50 space-y-1">
              <span className="font-bold text-emerald-950 block">Commercial Liability Insurance</span>
              <p className="text-emerald-800">{activeVendor.kycDocuments.insurancePolicy}</p>
              <span className="text-[10px] font-bold text-emerald-700">✓ ₹50,00,000 Event Coverage Active</span>
            </div>

            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50 space-y-1">
              <span className="font-bold text-emerald-950 block">DGCA Commercial Drone License</span>
              <p className="text-emerald-800">{activeVendor.kycDocuments.dronePilotLicense || 'DGCA-UIN-7781-IND'}</p>
              <span className="text-[10px] font-bold text-emerald-700">✓ Pilot Verified for Green Zones</span>
            </div>

            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50 space-y-1">
              <span className="font-bold text-emerald-950 block">Police Background Verification</span>
              <p className="text-emerald-800">{activeVendor.kycDocuments.policeClearance}</p>
              <span className="text-[10px] font-bold text-emerald-700">✓ Clean Record Certified</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
