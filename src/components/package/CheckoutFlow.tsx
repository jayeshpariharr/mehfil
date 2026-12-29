import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  CreditCard, 
  Calendar, 
  MapPin, 
  Users, 
  ChevronRight, 
  Clock, 
  ArrowRight,
  Info
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';

export const CheckoutFlow: React.FC = () => {
  const { 
    viewParams, 
    packages, 
    vendors, 
    createBookingRequest, 
    setActiveView,
    currentUser,
    setCurrentUserRole
  } = useMarketplace();

  // Workflow steps:
  // 1: Select/Review Package & Date
  // 2: Review Quotation & Special Notes
  // 3: Customer Details & Guest Info
  // 4: Simulated Payment Method Selection
  // 5: Confirmation Success & Dashboard Link
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [createdBookingId, setCreatedBookingId] = useState<string>('');

  // Form states
  const [customerName, setCustomerName] = useState(currentUser.name || 'Aarav Mehta');
  const [customerEmail, setCustomerEmail] = useState(currentUser.email || 'aarav.mehta@gmail.com');
  const [customerPhone, setCustomerPhone] = useState(currentUser.phone || '+91 98251 99882');
  const [specialRequests, setSpecialRequests] = useState('Would prefer sunrise slot around 6:30 AM.');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking'>('UPI');
  const [isProcessing, setIsProcessing] = useState(false);

  // Derive parameters
  const pkgId = viewParams?.packageId || 'pkg-1';
  const pkg = packages.find(p => p.id === pkgId) || packages[0];
  const isCustom = viewParams?.isCustom || false;

  const packageTitle = isCustom ? viewParams.packageTitle : pkg.title;
  const packageImage = isCustom ? 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80' : pkg.coverImage;
  const eventDate = viewParams?.eventDate || '2026-12-25';
  const guestsCount = viewParams?.guestsCount || 2;
  const selectedAddons = viewParams?.selectedAddons || [];
  const basePrice = viewParams?.basePrice || pkg.price;
  const platformFee = 499;
  const gstTax = Math.round((basePrice + (selectedAddons.reduce((s: number, a: any) => s + a.price, 0))) * 0.18);
  const totalAmount = viewParams?.totalAmount || (basePrice + platformFee + gstTax);

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const newId = createBookingRequest({
        packageId: pkg.id,
        packageTitle,
        packageImage,
        category: pkg.category,
        city: pkg.location || 'Ahmedabad',
        vendorId: pkg.vendorId || 'v-1',
        vendorName: pkg.vendorName || 'Lumière Stories Ahmedabad',
        customerName,
        customerEmail,
        customerPhone,
        eventDate,
        guestsCount,
        basePrice,
        selectedAddons,
        platformFee,
        gstTax,
        discount: 0,
        totalAmount,
        specialRequests,
        paymentMethod: `${paymentMethod} (Simulated Demo)`
      });

      setCreatedBookingId(newId);
      setIsProcessing(false);
      setCurrentStep(5);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28">
      
      {/* Step Indicator Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#721C3B]">
          Demonstration Booking Workflow
        </span>
        <h1 className="font-playfair text-3xl font-bold text-[#222222]">
          {currentStep === 5 ? 'Booking Confirmed!' : 'Review & Confirm Reservation'}
        </h1>
        <p className="text-xs text-gray-500">
          * This is a complete prototype workflow. No real currency is charged.
        </p>
      </div>

      {/* Progress Dots */}
      {currentStep < 5 && (
        <div className="flex items-center justify-center gap-2 text-xs font-medium">
          {[
            { num: 1, label: '1. Summary' },
            { num: 2, label: '2. Quotation' },
            { num: 3, label: '3. Contact' },
            { num: 4, label: '4. Demo Payment' }
          ].map(s => (
            <div 
              key={s.num}
              className={`px-3 py-1 rounded-full ${
                currentStep === s.num ? 'bg-[#721C3B] text-white font-bold' : 'text-gray-400 bg-white border border-gray-200'
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>
      )}

      {/* STEP 1: Summary */}
      {currentStep === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <img 
              src={packageImage} 
              alt={packageTitle}
              className="w-full sm:w-44 h-32 rounded-2xl object-cover shrink-0"
            />
            <div className="space-y-2 flex-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#721C3B]/10 text-[#721C3B] text-[10px] font-bold uppercase tracking-wider">
                {pkg.category.replace('-', ' ')}
              </span>
              <h3 className="font-playfair text-2xl font-bold text-[#222222]">{packageTitle}</h3>
              <p className="text-xs text-gray-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#721C3B]" /> {pkg.location} • {pkg.specificLocation}
              </p>
              <p className="text-xs text-gray-600">
                Host / Vendor: <strong className="text-[#222222]">{pkg.vendorName}</strong> (Verified)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100 text-xs">
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-gray-200">
              <span className="text-gray-400 block font-semibold">Event Date</span>
              <span className="font-bold text-[#222222]">{eventDate}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-gray-200">
              <span className="text-gray-400 block font-semibold">Guests Count</span>
              <span className="font-bold text-[#222222]">{guestsCount} Guests</span>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-gray-200 col-span-2 sm:col-span-1">
              <span className="text-gray-400 block font-semibold">Add-ons Selected</span>
              <span className="font-bold text-[#222222]">{selectedAddons.length} Extras</span>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              onClick={() => setCurrentStep(2)}
              className="px-6 py-3 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F] flex items-center gap-1.5"
            >
              <span>Continue to Quotation</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Quotation Breakdown */}
      {currentStep === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <h3 className="font-playfair text-2xl font-bold text-[#222222]">
            Verified Quotation & Inclusions
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Base Experience Package</span>
              <span className="font-semibold text-[#222222]">₹{basePrice.toLocaleString('en-IN')}</span>
            </div>

            {selectedAddons.map((addon: any) => (
              <div key={addon.id} className="flex justify-between py-1 text-gray-600">
                <span>+ {addon.name}</span>
                <span className="font-semibold text-[#721C3B]">₹{addon.price.toLocaleString('en-IN')}</span>
              </div>
            ))}

            <div className="flex justify-between py-2 border-b border-gray-100 text-gray-600">
              <span>Platform Concierge & Guarantee Fee</span>
              <span>₹{platformFee}</span>
            </div>

            <div className="flex justify-between py-2 border-b border-gray-100 text-gray-600">
              <span>GST & State Taxes (18%)</span>
              <span>₹{gstTax.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between pt-3 font-bold text-base text-[#222222]">
              <span>Final Total</span>
              <span className="font-playfair text-2xl text-[#721C3B]">₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Mehfil Escrow Guarantee: Payment is safely held until service fulfillment.</span>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button onClick={() => setCurrentStep(1)} className="text-xs font-semibold text-gray-500">Back</button>
            <button 
              onClick={() => setCurrentStep(3)}
              className="px-6 py-3 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F] flex items-center gap-1.5"
            >
              <span>Enter Guest Details</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Contact & Special Requests */}
      {currentStep === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <h3 className="font-playfair text-2xl font-bold text-[#222222]">
            Contact & Event Details
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Full Name(s)</label>
              <input 
                type="text" 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full text-xs font-medium p-3 rounded-xl border border-gray-200 bg-[#FAF8F5]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full text-xs font-medium p-3 rounded-xl border border-gray-200 bg-[#FAF8F5]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">WhatsApp Phone Number</label>
                <input 
                  type="tel" 
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full text-xs font-medium p-3 rounded-xl border border-gray-200 bg-[#FAF8F5]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                Special Requests or Dietary Requirements
              </label>
              <textarea 
                rows={3}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Mention timings, photography preferences, or Jain food requests..."
                className="w-full text-xs font-medium p-3 rounded-xl border border-gray-200 bg-[#FAF8F5]"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button onClick={() => setCurrentStep(2)} className="text-xs font-semibold text-gray-500">Back</button>
            <button 
              onClick={() => setCurrentStep(4)}
              className="px-6 py-3 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F] flex items-center gap-1.5"
            >
              <span>Proceed to Payment</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Simulated Payment */}
      {currentStep === 4 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card space-y-6">
          <div>
            <h3 className="font-playfair text-2xl font-bold text-[#222222]">
              Select Demo Payment Method
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Choose an Indian simulated payment rail. No actual money will be debited.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { id: 'UPI', label: 'UPI / QR (Google Pay, PhonePe, Paytm)', desc: 'Instant authorization via UPI handle' },
              { id: 'Card', label: 'Credit / Debit Card (Visa / Mastercard / RuPay)', desc: 'Simulated 3DS sandbox gateway' },
              { id: 'NetBanking', label: 'Net Banking (HDFC, ICICI, SBI, Axis)', desc: 'Simulated institutional bank transfer' }
            ].map(m => (
              <div 
                key={m.id}
                onClick={() => setPaymentMethod(m.id as any)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                  paymentMethod === m.id ? 'border-[#721C3B] bg-[#FAF8F5]' : 'border-gray-200 hover:border-[#D4AF77]'
                }`}
              >
                <div>
                  <h4 className="text-xs font-bold text-[#222222]">{m.label}</h4>
                  <p className="text-[11px] text-gray-500">{m.desc}</p>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === m.id ? 'border-[#721C3B]' : 'border-gray-300'
                }`}>
                  {paymentMethod === m.id && <div className="w-2 h-2 rounded-full bg-[#721C3B]" />}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
            <p><strong>Demo Mode Warning:</strong> This application operates strictly in demonstration mode. Do not enter real credit card numbers or banking credentials.</p>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button onClick={() => setCurrentStep(3)} className="text-xs font-semibold text-gray-500">Back</button>
            <button 
              disabled={isProcessing}
              onClick={handleSimulatePayment}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#721C3B] to-[#5A162F] text-white text-xs font-bold hover:shadow-lg disabled:opacity-50 transition-all flex items-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing Demo Transaction...</span>
                </>
              ) : (
                <>
                  <span>Pay ₹{totalAmount.toLocaleString('en-IN')} (Simulate)</span>
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF77]" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Success & Confirmation */}
      {currentStep === 5 && (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D4AF77]/40 shadow-elevated text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              Booking ID: {createdBookingId}
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-[#222222]">
              Congratulations! Your Booking Request is Placed.
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
              We have dispatched your quotation to <strong className="text-[#222222]">{pkg.vendorName}</strong>. You can follow live updates, chat with the concierge, and manage invoices directly in your Customer Dashboard.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 max-w-md mx-auto text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">Experience:</span>
              <span className="font-bold text-[#222222]">{packageTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Date & Guests:</span>
              <span className="font-bold text-[#222222]">{eventDate} • {guestsCount} Guests</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Amount Paid (Demo):</span>
              <span className="font-bold text-[#721C3B]">₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button 
              onClick={() => {
                setCurrentUserRole('customer');
                setActiveView('customer-dashboard');
              }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F] transition-all shadow-md"
            >
              Track in Customer Dashboard
            </button>
            <button 
              onClick={() => setActiveView('home')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
