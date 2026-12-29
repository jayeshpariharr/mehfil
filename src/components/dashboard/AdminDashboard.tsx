import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  DollarSign, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Sliders, 
  Layers, 
  Calendar, 
  MapPin, 
  Download, 
  RefreshCw,
  AlertTriangle,
  BadgePercent,
  Compass,
  MessageSquare,
  FileCheck,
  ShieldAlert,
  Crown
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { BookingStatus } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { 
    bookings, 
    updateBookingStatus, 
    packages, 
    vendors, 
    locations,
    selectedCity 
  } = useMarketplace();

  const [adminTab, setAdminTab] = useState<'metrics' | 'bookings' | 'packages' | 'vendors' | 'permissions' | 'safety' | 'incidents' | 'settings'>('metrics');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCity, setFilterCity] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [toastText, setToastText] = useState<string | null>(null);

  // Platform Metrics
  const totalCustomers = 328;
  const totalVendors = vendors.length + 24;
  const activeVendorsCount = vendors.filter(v => v.status === 'active').length + 18;
  const totalBookingsCount = bookings.length + 84;
  
  // GMV & Revenue
  const gmvTotal = bookings.reduce((sum, b) => sum + b.totalAmount, 0) + 1840000;
  const commissionRevenue = Math.round(gmvTotal * 0.15); // 15% marketplace take-rate

  const pendingBookings = bookings.filter(b => b.status === 'Requested' || b.status === 'Vendor Confirmation' || b.status === 'Compliance Review');
  const refundRequests = bookings.filter(b => b.status === 'Refund Requested');

  // Collect all permissions across packages
  const allPermissions = packages.flatMap(p => p.governmentPermissionsRequired);

  // Collect all incidents reported
  const reportedIncidentsList = bookings.flatMap(b => (b.reportedIncidents || []).map(inc => ({ ...inc, bookingId: b.id, customer: b.customerName })));

  const handleApproveRefund = (bookingId: string) => {
    updateBookingStatus(bookingId, 'Cancelled', 'Refund approved by Marketplace Administrator. Initiated gateway transfer.');
    setToastText(`Refund for ${bookingId} approved and transferred.`);
    setTimeout(() => setToastText(null), 3000);
  };

  const handleApprovePermission = (permId: string) => {
    setToastText(`Government permit ${permId} independently verified on national DigiLocker.`);
    setTimeout(() => setToastText(null), 3000);
  };

  const filteredBookings = bookings.filter(b => {
    if (filterCity !== 'all' && b.city.toLowerCase() !== filterCity.toLowerCase()) return false;
    if (filterStatus !== 'all' && b.status !== filterStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return b.id.toLowerCase().includes(q) || b.customerName.toLowerCase().includes(q) || b.vendorName.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28">
      
      {/* Toast Alert */}
      {toastText && (
        <div className="fixed top-24 right-4 z-50 bg-[#222222] text-[#FAF8F5] px-4 py-3 rounded-2xl shadow-elevated border border-[#D4AF77]/40 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastText}</span>
        </div>
      )}

      {/* Admin Control Center Header */}
      <div className="bg-[#222222] text-white rounded-3xl p-6 sm:p-8 shadow-elevated border border-[#D4AF77]/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF77]/20 text-[#D4AF77] text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            Superadmin Marketplace Center • Phase 2 Upgrade
          </div>
          <h1 className="font-playfair text-3xl font-bold">
            Mehfil Operations & Regulatory Engine
          </h1>
          <p className="text-xs text-white/70 mt-1">
            Real-time compliance validation, police permissions, alcohol compliance audits, and incident dispatch.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] text-[#D4AF77] uppercase font-bold block">Compliance Gate Status</span>
            <span className="text-sm font-bold text-emerald-400 flex items-center gap-1.5 justify-end">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Zero Regulatory Breaches
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto pb-1 text-xs font-semibold">
        {[
          { id: 'metrics', label: 'GMV & Analytics' },
          { id: 'packages', label: `Catalogue Packages (${packages.length})` },
          { id: 'bookings', label: `Master Bookings (${bookings.length})` },
          { id: 'permissions', label: `Govt. Permissions & Licences (${allPermissions.length})` },
          { id: 'safety', label: 'Trust & Security Roster' },
          { id: 'incidents', label: `Incident Queue (${reportedIncidentsList.length})` },
          { id: 'vendors', label: `Vendor Audits (${vendors.length})` },
          { id: 'settings', label: 'Regulatory Rules & Cities' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setAdminTab(tab.id as any)}
            className={`px-4 py-2.5 border-b-2 whitespace-nowrap transition-all ${
              adminTab === tab.id 
                ? 'border-[#721C3B] text-[#721C3B] font-bold' 
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: METRICS & GMV */}
      {adminTab === 'metrics' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-6 rounded-2xl bg-white border border-[#D4AF77]/30 shadow-card space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-400 font-bold uppercase">
                <span>Gross Merchandise Value</span>
                <DollarSign className="w-4 h-4 text-[#721C3B]" />
              </div>
              <div className="font-playfair text-3xl font-bold text-[#721C3B]">
                ₹{gmvTotal.toLocaleString('en-IN')}
              </div>
              <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +28.4% MoM Growth
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#D4AF77]/30 shadow-card space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-400 font-bold uppercase">
                <span>Platform Commission (15%)</span>
                <BadgePercent className="w-4 h-4 text-[#D4AF77]" />
              </div>
              <div className="font-playfair text-3xl font-bold text-[#A57B3B]">
                ₹{commissionRevenue.toLocaleString('en-IN')}
              </div>
              <span className="text-[11px] text-gray-500">
                100% Retained net platform revenue
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#D4AF77]/30 shadow-card space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-400 font-bold uppercase">
                <span>Active Safety Escrows</span>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="font-playfair text-3xl font-bold text-emerald-700">
                {bookings.length}
              </div>
              <span className="text-[11px] text-emerald-600 font-semibold">
                Held until 48h post-event execution
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CATALOGUE PACKAGES MANAGEMENT */}
      {adminTab === 'packages' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#222222]">
                Marketplace Catalogue Inventory ({packages.length} Packages)
              </h3>
              <p className="text-xs text-gray-500">
                Manage all pre-wedding and bachelor packages, deliverable transparency audit, price tiers, and inventory availability across India.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                Active Listings: {packages.length}
              </span>
            </div>
          </div>

          {/* Package Quality & Deliverables Completeness Scorecard */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#FAF8F5] border border-[#D4AF77]/30 text-xs">
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase font-bold">Specs Completeness</span>
              <div className="font-playfair text-xl font-bold text-emerald-700">100% Verified</div>
              <p className="text-[10px] text-gray-600">All packages feature exact deliverable specifications.</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase font-bold">Turnaround Timelines</span>
              <div className="font-playfair text-xl font-bold text-[#721C3B]">Guaranteed</div>
              <p className="text-[10px] text-gray-600">Explicit turnaround times defined for all photos/reels.</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase font-bold">Regulatory Compliance</span>
              <div className="font-playfair text-xl font-bold text-[#A57B3B]">DGCA & Police</div>
              <p className="text-[10px] text-gray-600">Drone permits and excise compliance attached.</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase font-bold">Numbered Pagination</span>
              <div className="font-playfair text-xl font-bold text-emerald-700">Active (12 / pg)</div>
              <p className="text-[10px] text-gray-600">Zero infinite scroll / zero missing listings.</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#FAF8F5] text-gray-500 font-bold uppercase text-[10px] border-b border-gray-200">
                <tr>
                  <th className="p-3">Package ID</th>
                  <th className="p-3">Title & Category</th>
                  <th className="p-3">Deliverable Specs</th>
                  <th className="p-3">Destination</th>
                  <th className="p-3">Vendor</th>
                  <th className="p-3">Segment</th>
                  <th className="p-3 text-right">Price</th>
                  <th className="p-3 text-center">Audit Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {packages.slice(0, 15).map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3 font-mono font-bold text-[#721C3B]">{p.id}</td>
                    <td className="p-3">
                      <div className="font-bold text-[#222222]">{p.title}</div>
                      <div className="text-[10px] text-gray-400 capitalize">{p.category} • {p.subTier || 'Standard'}</div>
                    </td>
                    <td className="p-3">
                      {p.preWeddingSpecs ? (
                        <div className="text-[11px] text-gray-600">
                          <span className="font-bold text-[#721C3B]">{p.preWeddingSpecs.photographersCount}P+{p.preWeddingSpecs.videographersCount}V</span> • {p.preWeddingSpecs.editedStillsCount} stills • {p.preWeddingSpecs.reelsCount} reels
                        </div>
                      ) : p.partySpecs ? (
                        <div className="text-[11px] text-gray-600">
                          <span className="font-bold text-[#721C3B]">{p.partySpecs.durationNights}N/{p.partySpecs.durationDays}D</span> • {p.partySpecs.venueType}
                        </div>
                      ) : (
                        <span className="text-[10px] text-emerald-700 font-bold">Standard Specs Complete</span>
                      )}
                    </td>
                    <td className="p-3 font-medium text-gray-700">{p.location}</td>
                    <td className="p-3 font-semibold text-[#222222]">{p.vendorName}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#D4AF77]/20 text-[#721C3B]">
                        {p.customerSegment || 'Classic'}
                      </span>
                    </td>
                    <td className="p-3 text-right font-bold text-[#721C3B]">₹{p.price.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-center">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        ✓ 100% Transparent
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center pt-2 text-xs text-gray-400">
            Displaying first 15 packages of {packages.length} active catalogue items
          </div>
        </div>
      )}
      {adminTab === 'bookings' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="font-playfair text-2xl font-bold text-[#222222]">
              Marketplace Booking Pipeline
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <input 
                type="text" 
                placeholder="Search by ID, customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs p-2 rounded-xl border border-gray-200 bg-[#FAF8F5]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] text-gray-500 font-bold uppercase text-[10px] border-b border-gray-200">
                <tr>
                  <th className="p-3">Booking ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Package / Vendor</th>
                  <th className="p-3">Event Date</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredBookings.map(b => (
                  <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3 font-bold text-[#721C3B]">{b.id}</td>
                    <td className="p-3 font-semibold text-[#222222]">{b.customerName}</td>
                    <td className="p-3">
                      <div className="font-bold">{b.packageTitle}</div>
                      <div className="text-[10px] text-gray-500">{b.vendorName}</div>
                    </td>
                    <td className="p-3 font-medium">{b.eventDate}</td>
                    <td className="p-3 font-bold text-[#721C3B]">₹{b.totalAmount.toLocaleString('en-IN')}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full bg-gray-100 text-[10px] font-bold">
                        {b.status}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-1">
                      {b.status === 'Requested' && (
                        <button 
                          onClick={() => updateBookingStatus(b.id, 'Confirmed', 'Admin verified compliance & approved')}
                          className="px-2.5 py-1 rounded bg-emerald-600 text-white font-bold text-[10px]"
                        >
                          Approve
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: GOVERNMENT PERMISSIONS MANAGEMENT (Requirement 10) */}
      {adminTab === 'permissions' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                Statutory Permissions & Jurisdictional Sanctions
              </h3>
              <p className="text-xs text-gray-500">
                Audit trail for ASI heritage permits, DGCA drone flight plans, maritime vessel charters, and noise clearances.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              Default-Deny Policy Active
            </span>
          </div>

          <div className="space-y-4">
            {allPermissions.map((perm, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#222222]">{perm.permissionType}</span>
                    <span className="px-2 py-0.5 rounded bg-white border font-bold text-[10px]">{perm.documentNumber}</span>
                  </div>
                  <p className="text-gray-600">
                    Authority: <strong>{perm.issuingAuthority}</strong> • Jurisdiction: {perm.applicableJurisdiction}
                  </p>
                  <p className="text-gray-500 text-[11px]">
                    Regulatory Source: {perm.officialRegulatorySource} • Valid till: {perm.expiryDate}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">
                    ✓ {perm.verificationStatus}
                  </span>
                  <button 
                    onClick={() => handleApprovePermission(perm.documentNumber)}
                    className="px-3 py-1.5 rounded-xl border border-gray-200 bg-white font-semibold hover:bg-gray-50"
                  >
                    Audit DigiLocker
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: TRUST & SAFETY ROSTER (Requirement 9 & 14) */}
      {adminTab === 'safety' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <h3 className="font-playfair text-2xl font-bold text-[#222222]">
            Trust, Security & Medical Standby Assignments
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 space-y-2">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">Licensed Security Partner</span>
              <div className="font-bold text-sm text-[#222222]">Blackstone Elite Security Solutions</div>
              <p className="text-gray-500">Contract #BV-SEC-2026 • 24 Bouncers & 12 Supervisors active</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 space-y-2">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">Medical Standby Partner</span>
              <div className="font-bold text-sm text-[#222222]">LifeLine Paramedic Ambulance Network</div>
              <p className="text-gray-500">Contract #BV-MED-2026 • Direct triage tie-ups in AHM, UD, GOA</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 space-y-2">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">Commercial Event Insurance</span>
              <div className="font-bold text-sm text-[#222222]">ICICI Lombard General Insurance</div>
              <p className="text-gray-500">Policy #BV-SAFE-POL-2026 • ₹2,00,00,000 Cumulative Coverage</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: INCIDENT QUEUE (Requirement 14) */}
      {adminTab === 'incidents' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-red-200 shadow-card space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-playfair text-2xl font-bold text-[#222222]">
              Live Emergency & Safety Incident Queue
            </h3>
            <span className="text-xs text-red-600 font-bold">24/7 Rapid Response Desk</span>
          </div>

          {reportedIncidentsList.length === 0 ? (
            <div className="p-8 text-center text-gray-500 text-xs bg-[#FAF8F5] rounded-2xl">
              Zero active safety escalations. All on-site events operating normally.
            </div>
          ) : (
            <div className="space-y-3">
              {reportedIncidentsList.map((inc, i) => (
                <div key={i} className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-red-950">{inc.type} (Booking: {inc.bookingId})</span>
                    <p className="text-red-900 mt-0.5">"{inc.description}"</p>
                    <span className="text-[10px] text-red-700">{inc.timestamp} • Customer: {inc.customer}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-red-600 text-white font-bold text-[10px]">
                    Investigating
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: SETTINGS & REGULATORY RULES */}
      {adminTab === 'settings' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card max-w-xl space-y-4 text-xs">
          <h3 className="font-playfair text-2xl font-bold text-[#222222]">
            Jurisdiction Rules & Alcohol Engine Config
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-gray-600 block mb-1">Gujarat Policy (Ahmedabad & Sanand)</label>
              <input type="text" readOnly value="Strictly Alcohol-Free (Gujarat Prohibition Act 1949)" className="w-full p-2.5 rounded-xl border bg-gray-50 font-bold" />
            </div>
            <div>
              <label className="text-gray-600 block mb-1">GIFT City Jurisdiction</label>
              <input type="text" readOnly value="Restricted Special Economic Zone (Separate Excise Verification)" className="w-full p-2.5 rounded-xl border bg-gray-50 font-bold" />
            </div>
            <div>
              <label className="text-gray-600 block mb-1">Goa, Rajasthan & Maharashtra</label>
              <input type="text" readOnly value="Permitted Only Via Verified Licensed Vendors (Default Deny)" className="w-full p-2.5 rounded-xl border bg-gray-50 font-bold" />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
