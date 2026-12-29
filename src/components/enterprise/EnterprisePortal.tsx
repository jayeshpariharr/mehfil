import React, { useState } from 'react';
import { 
  Building2, Briefcase, Percent, ShieldCheck, FileText, PlusCircle, CheckCircle2, 
  Clock, Download, ChevronRight, Users, Sparkles, Filter, PhoneCall, Mail,
  CreditCard, ArrowUpRight, BarChart3, HelpCircle
} from 'lucide-react';
import { DEMO_ENTERPRISE_CLIENTS, DEMO_ENTERPRISE_BOOKINGS } from '../../data/phase3Data';
import { EnterpriseBookingRequest } from '../../types';

export const EnterprisePortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'new-quote' | 'onboarding' | 'benefits'>('overview');
  const [selectedClient] = useState(DEMO_ENTERPRISE_CLIENTS[0]);
  const [bookings, setBookings] = useState<EnterpriseBookingRequest[]>(DEMO_ENTERPRISE_BOOKINGS);
  const [filterType, setFilterType] = useState<string>('all');

  // New Request Form State
  const [clientName, setClientName] = useState('');
  const [coupleOrGroupName, setCoupleOrGroupName] = useState('');
  const [serviceType, setServiceType] = useState<'pre-wedding' | 'bachelor' | 'bachelorette' | 'multi-destination-trip'>('pre-wedding');
  const [destination, setDestination] = useState('Udaipur');
  const [dates, setDates] = useState('2026-12-15 to 2026-12-17');
  const [paxCount, setPaxCount] = useState(12);
  const [budgetEst, setBudgetEst] = useState(350000);
  const [customNotes, setCustomNotes] = useState('');
  const [quoteGenerated, setQuoteGenerated] = useState(false);

  // Calculate Wholesale Pricing
  const standardCommission = 0.15; // 15% B2B margin discount
  const enterpriseDiscount = Math.round(budgetEst * standardCommission);
  const netWholesalePayable = budgetEst - enterpriseDiscount;
  const gstAmount = Math.round(netWholesalePayable * 0.18);
  const totalB2BInvoice = netWholesalePayable + gstAmount;

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking: EnterpriseBookingRequest = {
      id: `B2B-${Math.floor(1000 + Math.random() * 9000)}`,
      enterpriseId: selectedClient.id,
      clientBusinessName: clientName || selectedClient.businessName,
      endCustomerName: coupleOrGroupName || 'Private VIP Client',
      serviceType,
      destination,
      dates,
      paxCount,
      estimatedBudget: budgetEst,
      b2bWholesalePrice: netWholesalePayable,
      status: 'pending_quote',
      marginDiscountPercent: 15,
      notes: customNotes || 'VIP fast-track enterprise fulfillment required'
    };
    setBookings([newBooking, ...bookings]);
    setQuoteGenerated(true);
  };

  const filteredBookings = bookings.filter(b => {
    if (filterType === 'all') return true;
    return b.serviceType === filterType;
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#4A1024] to-[#721C3B] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden mb-8">
          <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[#D4AF77] text-xs font-semibold uppercase tracking-wider mb-3">
                <Building2 className="w-4 h-4" /> B2B Wholesale Partner Network
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-2">
                Enterprise & Concierge Portal
              </h1>
              <p className="text-gray-200 max-w-2xl text-sm sm:text-base">
                Direct wholesale rates, dedicated priority crews, multi-client booking management, and verified legal compliance for Wedding Planners, Luxury Travel Designers & Photography Studios.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-6 text-right min-w-[240px]">
              <div className="text-xs text-gray-300">Partner Account</div>
              <div className="text-lg font-bold text-white flex items-center justify-end gap-1.5 mt-0.5">
                {selectedClient.businessName}
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="mt-2 text-xs text-[#D4AF77] font-medium">
                Wholesale Margin: <span className="font-bold text-white">{selectedClient.agreedMarginDiscount}% Guaranteed</span>
              </div>
              <div className="text-xs text-gray-300 mt-0.5">
                Priority SLA: <span className="text-white">4 Hours Fast-Track</span>
              </div>
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-white/15">
            {[
              { id: 'overview', label: 'B2B Overview & Metrics', icon: BarChart3 },
              { id: 'bookings', label: `Multi-Client Bookings (${bookings.length})`, icon: Briefcase },
              { id: 'new-quote', label: 'Instant B2B Quote Calculator', icon: PlusCircle },
              { id: 'benefits', label: 'Contract Margins & SLA', icon: Percent },
              { id: 'onboarding', label: 'Agency Partnership Program', icon: Building2 }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    if (tab.id === 'new-quote') setQuoteGenerated(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#D4AF77] text-[#222222] font-semibold shadow-md'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: OVERVIEW & METRICS */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-6 rounded-2xl border border-[#EBE5DF] shadow-sm">
                <div className="flex items-center justify-between text-gray-500 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Total B2B Volume (YTD)</span>
                  <Briefcase className="w-5 h-5 text-[#721C3B]" />
                </div>
                <div className="text-3xl font-serif font-bold text-[#222222]">₹48,50,000</div>
                <div className="text-xs text-emerald-600 font-medium mt-2 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +28% vs previous quarter
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#EBE5DF] shadow-sm">
                <div className="flex items-center justify-between text-gray-500 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Partner Margin Earned</span>
                  <Percent className="w-5 h-5 text-[#D4AF77]" />
                </div>
                <div className="text-3xl font-serif font-bold text-[#721C3B]">₹7,27,500</div>
                <div className="text-xs text-gray-500 font-medium mt-2">
                  Average 15% wholesale discount retained
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#EBE5DF] shadow-sm">
                <div className="flex items-center justify-between text-gray-500 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Active Client Projects</span>
                  <Users className="w-5 h-5 text-[#721C3B]" />
                </div>
                <div className="text-3xl font-serif font-bold text-[#222222]">{bookings.length}</div>
                <div className="text-xs text-emerald-600 font-medium mt-2">
                  All 100% on-track with dedicated leads
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#EBE5DF] shadow-sm">
                <div className="flex items-center justify-between text-gray-500 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Dedicated Key Account Mgr</span>
                  <PhoneCall className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="text-lg font-bold text-[#222222]">{selectedClient.dedicatedAccountManager}</div>
                <div className="text-xs text-gray-500 font-medium mt-1">
                  Direct Line: +91 98250 88219 (24/7 Concierge)
                </div>
              </div>
            </div>

            {/* Quick Actions & Recent Bookings */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-2xl border border-[#EBE5DF] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-[#222222] font-serif">Recent Partner Bookings</h3>
                    <p className="text-xs text-gray-500">Live operational status across client itineraries</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs font-bold text-[#721C3B] hover:underline flex items-center gap-1"
                  >
                    View All <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {bookings.slice(0, 3).map((item) => (
                    <div key={item.id} className="p-4 rounded-xl border border-gray-100 hover:border-[#D4AF77]/50 bg-[#FAF8F5]/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono font-bold text-[#721C3B] bg-[#721C3B]/10 px-2 py-0.5 rounded">
                            {item.id}
                          </span>
                          <span className="text-xs text-gray-500 capitalize font-medium">
                            {item.serviceType.replace('-', ' ')}
                          </span>
                        </div>
                        <div className="font-bold text-[#222222] text-sm sm:text-base">
                          {item.endCustomerName}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {item.destination} • {item.dates} • {item.paxCount} Guests
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0">
                        <div className="text-right">
                          <div className="text-xs text-gray-400 line-through">₹{item.estimatedBudget.toLocaleString('en-IN')}</div>
                          <div className="text-sm font-bold text-emerald-700">₹{item.b2bWholesalePrice.toLocaleString('en-IN')}</div>
                        </div>
                        <span className={`mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          item.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                          item.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {item.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dedicated Account Manager Box */}
              <div className="bg-white rounded-2xl border border-[#EBE5DF] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#721C3B] uppercase tracking-wider mb-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF77]" /> Priority Support Desk
                  </div>
                  <h3 className="text-lg font-bold font-serif text-[#222222] mb-1">Dedicated Account Team</h3>
                  <p className="text-xs text-gray-600 mb-6">
                    As a verified B2B partner, your requests skip public queues. Custom ground permits, private airport transfers, and non-disclosure shoot agreements are handled directly by your manager.
                  </p>

                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#EBE5DF] space-y-3 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Account Lead:</span>
                      <span className="font-bold text-[#222222]">{selectedClient.dedicatedAccountManager}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Emergency 24x7:</span>
                      <span className="font-bold text-emerald-700">+91 98250 88219</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">B2B Concierge Desk:</span>
                      <span className="font-mono text-gray-700">enterprise@mehfil.com</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Contract Margin:</span>
                      <span className="font-bold text-[#721C3B]">15% Wholesale Cut</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col gap-2">
                  <button 
                    onClick={() => setActiveTab('new-quote')}
                    className="w-full py-2.5 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F] transition-all flex items-center justify-center gap-2"
                  >
                    <PlusCircle className="w-4 h-4" /> Request Custom B2B Quotation
                  </button>
                  <a 
                    href="mailto:enterprise@mehfil.com"
                    className="w-full py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-semibold hover:bg-gray-200 transition-all text-center"
                  >
                    Contact Senior Ops Director
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BOOKINGS LIST */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-2xl border border-[#EBE5DF] p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold font-serif text-[#222222]">Agency Client Itineraries</h2>
                <p className="text-xs text-gray-500">Manage all white-labeled and wholesale client executions</p>
              </div>

              {/* Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-400" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="text-xs border border-gray-200 rounded-lg px-3 py-2 bg-[#FAF8F5] focus:outline-none focus:ring-1 focus:ring-[#721C3B]"
                >
                  <option value="all">All Service Types</option>
                  <option value="pre-wedding">Pre-Wedding Shoots</option>
                  <option value="bachelor">Bachelor Parties</option>
                  <option value="bachelorette">Bachelorette Parties</option>
                  <option value="multi-destination-trip">Multi-City Trips</option>
                </select>
                <button
                  onClick={() => setActiveTab('new-quote')}
                  className="px-3 py-2 bg-[#721C3B] text-white text-xs font-bold rounded-lg hover:bg-[#5A162F] transition-all"
                >
                  + New Client Request
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 bg-[#FAF8F5] text-gray-600 font-semibold uppercase tracking-wider">
                    <th className="py-3 px-4">Ref ID</th>
                    <th className="py-3 px-4">End Customer</th>
                    <th className="py-3 px-4">Service & Destination</th>
                    <th className="py-3 px-4">Dates & Group</th>
                    <th className="py-3 px-4 text-right">Retail Est.</th>
                    <th className="py-3 px-4 text-right">B2B Net Payable</th>
                    <th className="py-3 px-4 text-center">Your Margin</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-gray-50/70 transition-all">
                      <td className="py-3.5 px-4 font-mono font-bold text-[#721C3B]">{b.id}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#222222]">{b.endCustomerName}</div>
                        <div className="text-[11px] text-gray-400">{b.clientBusinessName}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-medium capitalize text-gray-800">{b.serviceType.replace('-', ' ')}</span>
                        <div className="text-[11px] text-gray-500 font-semibold">{b.destination}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div>{b.dates}</div>
                        <div className="text-[11px] text-gray-500">{b.paxCount} Guests</div>
                      </td>
                      <td className="py-3.5 px-4 text-right text-gray-400 line-through">
                        ₹{b.estimatedBudget.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-emerald-700 text-sm">
                        ₹{b.b2bWholesalePrice.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="bg-[#D4AF77]/20 text-[#721C3B] font-bold px-2 py-0.5 rounded text-[11px]">
                          {b.marginDiscountPercent}% Margin
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                          b.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {b.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <button className="text-[#721C3B] hover:text-[#5A162F] font-bold text-xs inline-flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5" /> Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: INSTANT B2B QUOTE GENERATOR */}
        {activeTab === 'new-quote' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-[#EBE5DF] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold font-serif text-[#222222] mb-1">Generate Instant B2B Quotation</h2>
              <p className="text-xs text-gray-500 mb-6">
                Calculate wholesale cost, GST invoice, and client margin breakdown with immediate booking hold capabilities.
              </p>

              <form onSubmit={handleCreateRequest} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Agency / Company Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Royal Heritage Weddings LLP"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full text-xs border border-gray-300 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-[#721C3B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Client Reference / Couple Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ananya & Rishabh"
                      value={coupleOrGroupName}
                      onChange={(e) => setCoupleOrGroupName(e.target.value)}
                      className="w-full text-xs border border-gray-300 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-[#721C3B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Service Vertical</label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value as any)}
                      className="w-full text-xs border border-gray-300 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-[#721C3B] focus:outline-none bg-white"
                    >
                      <option value="pre-wedding">Pre-Wedding Shoot</option>
                      <option value="bachelor">Bachelor Party Experience</option>
                      <option value="bachelorette">Bachelorette Celebration</option>
                      <option value="multi-destination-trip">Multi-Destination Trip</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Primary Destination</label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full text-xs border border-gray-300 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-[#721C3B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Dates / Window</label>
                    <input
                      type="text"
                      value={dates}
                      onChange={(e) => setDates(e.target.value)}
                      className="w-full text-xs border border-gray-300 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-[#721C3B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Number of Guests / Crew (Pax)</label>
                    <input
                      type="number"
                      min={1}
                      max={80}
                      value={paxCount}
                      onChange={(e) => setPaxCount(Number(e.target.value))}
                      className="w-full text-xs border border-gray-300 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-[#721C3B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Client Budget Estimate (₹ INR)</label>
                    <input
                      type="number"
                      step={10000}
                      value={budgetEst}
                      onChange={(e) => setBudgetEst(Number(e.target.value))}
                      className="w-full text-xs border border-gray-300 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-[#721C3B] focus:outline-none font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Specific Production & Vendor Mandates</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Master drone operator required, female hair & makeup artist, private yacht with certified captain, non-disclosure agreement required for high-profile couple."
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    className="w-full text-xs border border-gray-300 rounded-xl px-3.5 py-2.5 focus:ring-1 focus:ring-[#721C3B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#721C3B] text-white font-bold text-sm hover:bg-[#5A162F] transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <Sparkles className="w-4 h-4 text-[#D4AF77]" /> Lock Wholesale Rate & Submit B2B Request
                </button>
              </form>
            </div>

            {/* Live Pricing Breakdown Widget */}
            <div className="bg-[#FAF8F5] border border-[#EBE5DF] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#721C3B] mb-2 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4" /> Live Wholesale Breakdown
                </div>
                <h3 className="font-serif font-bold text-lg text-[#222222] mb-4">Contract Margin Audit</h3>

                <div className="space-y-3 text-xs bg-white p-4 rounded-xl border border-gray-200">
                  <div className="flex justify-between text-gray-600">
                    <span>Retail Catalogue Rate:</span>
                    <span className="font-semibold text-gray-900">₹{budgetEst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Wholesale Partner Margin (15%):</span>
                    <span>- ₹{enterpriseDiscount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="pt-2 border-t border-gray-100 flex justify-between font-bold text-[#222222]">
                    <span>Net Partner Cost:</span>
                    <span>₹{netWholesalePayable.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>GST (18% input credit eligible):</span>
                    <span>₹{gstAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="pt-2 border-t border-gray-200 flex justify-between font-extrabold text-base text-[#721C3B]">
                    <span>Total B2B Invoice:</span>
                    <span>₹{totalB2BInvoice.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {quoteGenerated && (
                  <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs space-y-2 animate-fadeIn">
                    <div className="flex items-center gap-2 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Quotation B2B-Hold Generated!
                    </div>
                    <p className="text-[11px] text-emerald-700">
                      Rate locked for 72 hours. Your dedicated ops manager ({selectedClient.dedicatedAccountManager}) has been assigned and will contact you with crew dossiers.
                    </p>
                  </div>
                )}

                <div className="mt-6 space-y-2 text-[11px] text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>White-labeled delivery (your agency branding on digital galleries)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Single master GST invoice with input tax credit</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Backup backup photographer & drone redundancy guaranteed</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <button 
                  onClick={() => window.print()}
                  className="w-full py-2 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Download B2B Proforma PDF
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CONTRACT MARGINS & SLA */}
        {activeTab === 'benefits' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl border border-[#EBE5DF] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold font-serif text-[#222222] mb-2">B2B Trade Program Tiers</h2>
              <p className="text-xs text-gray-500 mb-8 max-w-2xl">
                Mehfil offers structured wholesale discount schedules depending on your annual client volume and exclusivity agreements.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    tier: 'Silver Partner',
                    volume: '₹10L - ₹25L / year',
                    margin: '10% Margin Discount',
                    features: [
                      'Standard 12-hour quotation SLA',
                      'Single invoice GST processing',
                      'Access to all 50 destinations',
                      'Standard vendor crew replacement SLA (6h)'
                    ],
                    active: false
                  },
                  {
                    tier: 'Gold Preferred (Current)',
                    volume: '₹25L - ₹75L / year',
                    margin: '15% Margin Discount',
                    features: [
                      'Priority 4-hour quotation SLA',
                      'Dedicated Key Account Manager',
                      'White-labeled digital client galleries',
                      'Emergency backup crew on site',
                      'Direct vendor communication line'
                    ],
                    active: true
                  },
                  {
                    tier: 'Platinum Concierge',
                    volume: '₹75L+ / year',
                    margin: '18% - 22% Margin Discount',
                    features: [
                      'Instant 1-hour fast-track booking',
                      'On-site luxury concierge coordinator',
                      'Exclusive private charter & palace access',
                      'Unlimited drone permit facilitation',
                      'Post-paid 30-day corporate credit line'
                    ],
                    active: false
                  }
                ].map((plan, idx) => (
                  <div 
                    key={idx} 
                    className={`rounded-2xl p-6 border transition-all ${
                      plan.active 
                        ? 'border-[#721C3B] ring-2 ring-[#721C3B]/20 bg-[#FAF8F5]' 
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    {plan.active && (
                      <span className="inline-block bg-[#721C3B] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-3">
                        Active Agreement
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-[#222222] font-serif">{plan.tier}</h3>
                    <div className="text-xs text-gray-500 mb-3">{plan.volume}</div>
                    <div className="text-xl font-bold text-[#721C3B] mb-4">{plan.margin}</div>

                    <ul className="space-y-2 text-xs text-gray-600 mb-6 border-t border-gray-100 pt-4">
                      {plan.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: AGENCY ONBOARDING */}
        {activeTab === 'onboarding' && (
          <div className="bg-white rounded-2xl border border-[#EBE5DF] p-6 sm:p-8 shadow-sm max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold font-serif text-[#222222] mb-2 text-center">Join Mehfil B2B Agency Network</h2>
            <p className="text-xs text-gray-500 mb-8 text-center max-w-xl mx-auto">
              Empower your wedding planning firm, corporate incentive agency, or travel desk with direct access to India's largest curated inventory of shoot locations and private celebration experiences.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-8">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-gray-200">
                <h4 className="font-bold text-[#721C3B] mb-1">Documentation Required</h4>
                <p className="text-gray-600">Company GST Registration, PAN, Agency Portfolio link or 3 verified couple references.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-gray-200">
                <h4 className="font-bold text-[#721C3B] mb-1">Approval Timeline</h4>
                <p className="text-gray-600">Fast-tracked within 24 hours. Wholesale dashboard access immediately provided upon audit.</p>
              </div>
            </div>

            <div className="text-center">
              <a
                href="mailto:partnerships@mehfil.com?subject=B2B Agency Partnership Application"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[#721C3B] text-white font-bold text-sm hover:bg-[#5A162F] transition-all shadow-md"
              >
                <Mail className="w-4 h-4" /> Apply for Agency Wholesale Portal
              </a>
              <div className="text-[11px] text-gray-400 mt-2">
                Questions? Call our B2B Onboarding Director directly at +91 98250 88219
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
