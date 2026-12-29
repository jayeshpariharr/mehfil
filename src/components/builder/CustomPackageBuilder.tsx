import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Users, 
  Check, 
  Plus, 
  Trash2, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Camera, 
  Film, 
  Home, 
  Music, 
  PartyPopper, 
  Shirt, 
  Car,
  Utensils,
  Plane,
  Save,
  HelpCircle
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { POPULAR_DESTINATIONS } from '../../data/mockData';
import { ExperienceType, PackageAddon } from '../../types';

const AVAILABLE_VENUES = [
  { id: 'ven-1', name: 'Heritage Stepwell & Rustic Forest Lawn', city: 'Ahmedabad', price: 10000, type: 'Scenic Heritage' },
  { id: 'ven-2', name: 'Sanand Luxury Pool Estate & Lawn', city: 'Ahmedabad', price: 20000, type: 'Private Farmhouse' },
  { id: 'ven-3', name: 'Lake Pichola Palace Courtyard & Boat', city: 'Udaipur', price: 35000, type: 'Heritage Palace' },
  { id: 'ven-4', name: 'Amer Fort Foothills & Haveli', city: 'Jaipur', price: 25000, type: 'Royal Fort' },
  { id: 'ven-5', name: 'Vagator Hills Sunset Infinity Villa', city: 'Goa', price: 30000, type: 'Pool Villa' },
  { id: 'ven-6', name: 'Alibaug Beachfront Coconut Grove Villa', city: 'Mumbai', price: 28000, type: 'Beach Villa' }
];

const MODULAR_SERVICES = [
  { id: 'ms-1', name: 'Lead Candid Photographer (8 Hours)', category: 'Photography', price: 12000, icon: Camera },
  { id: 'ms-2', name: '4K Aerial Drone Coverage & Pilot', category: 'Cinematography', price: 6000, icon: Plane },
  { id: 'ms-3', name: 'Cinematic Teaser & Reels Edit (60s)', category: 'Cinematography', price: 7500, icon: Film },
  { id: 'ms-4', name: 'Bridal HD Makeup & Hair Styling', category: 'Styling', price: 5500, icon: Sparkles },
  { id: 'ms-5', name: 'Designer Royal Gown & Sherwani Rental', category: 'Costumes', price: 6000, icon: Shirt },
  { id: 'ms-6', name: 'Live DJ & Acoustic JBL Sound Setup', category: 'Entertainment', price: 8500, icon: Music },
  { id: 'ms-7', name: 'Gourmet Live BBQ & Artisan Mocktails', category: 'Catering', price: 12000, icon: Utensils },
  { id: 'ms-8', name: 'Bespoke Boho Picnic Decor & Robes', category: 'Decor', price: 8000, icon: PartyPopper },
  { id: 'ms-9', name: 'Vintage Open Willys Jeep Prop', category: 'Transport', price: 4500, icon: Car }
];

const MODULAR_ADDONS: PackageAddon[] = [
  { id: 'ma-1', name: 'Luxury Leather Flushmount Album (30 Pages)', description: 'Archival quality panoramic printed book', price: 5999 },
  { id: 'ma-2', name: 'Sparkler Pathway & Confetti Cannons', description: 'Safe cold-pyro sparklers for evening grand entrance', price: 3499 },
  { id: 'ma-3', name: 'Same-Week Express Delivery Guarantee', description: 'Receive all retouched assets within 5 business days', price: 4999 },
  { id: 'ma-4', name: 'Personalized Satin Squad Robes (8 Pcs)', description: 'Embroidered with bridesmaid names and bridal squad logo', price: 3999 }
];

export const CustomPackageBuilder: React.FC = () => {
  const { 
    customPackageDraft, 
    updateCustomDraft, 
    resetCustomDraft, 
    setActiveView 
  } = useMarketplace();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [saveToast, setSaveToast] = useState<boolean>(false);

  // Filter venues by selected city
  const cityVenues = AVAILABLE_VENUES.filter(v => 
    v.city.toLowerCase() === customPackageDraft.city.toLowerCase()
  );

  // Toggle service
  const handleToggleService = (srv: any) => {
    const exists = customPackageDraft.selectedServices.some(s => s.id === srv.id);
    const updatedServices = exists 
      ? customPackageDraft.selectedServices.filter(s => s.id !== srv.id)
      : [...customPackageDraft.selectedServices, {
          id: srv.id,
          name: srv.name,
          category: srv.category,
          price: srv.price,
          icon: srv.name
        }];
    updateCustomDraft({ selectedServices: updatedServices });
  };

  // Toggle addon
  const handleToggleAddon = (addon: PackageAddon) => {
    const exists = customPackageDraft.selectedAddons.some(a => a.id === addon.id);
    const updatedAddons = exists 
      ? customPackageDraft.selectedAddons.filter(a => a.id !== addon.id)
      : [...customPackageDraft.selectedAddons, addon];
    updateCustomDraft({ selectedAddons: updatedAddons });
  };

  const handleSaveDraft = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  const handleSubmitRequest = () => {
    setActiveView('checkout-flow', {
      isCustom: true,
      category: customPackageDraft.experienceType,
      city: customPackageDraft.city,
      eventDate: customPackageDraft.eventDate,
      guestsCount: customPackageDraft.guestsCount,
      packageTitle: `Custom ${customPackageDraft.experienceType.toUpperCase()} Package`,
      totalAmount: customPackageDraft.totalPrice + 499 + Math.round(customPackageDraft.totalPrice * 0.18),
      selectedAddons: customPackageDraft.selectedAddons,
      selectedServices: customPackageDraft.selectedServices,
      venueName: customPackageDraft.venueName
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF77]/20 text-[#721C3B] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF77]" />
          Bespoke Experience Studio
        </div>
        <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-[#222222]">
          Custom Package Builder
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
          Tailor every detail of your pre-wedding shoot or celebration. Add locations, camera crews, styling, and decor with live dynamic pricing.
        </p>
      </div>

      {/* Stepper Progress Bar */}
      <div className="bg-white rounded-2xl p-4 border border-[#D4AF77]/30 shadow-subtle overflow-x-auto">
        <div className="flex items-center justify-between min-w-[600px] text-xs font-semibold">
          {[
            { step: 1, label: '1. Type' },
            { step: 2, label: '2. City & Date' },
            { step: 3, label: '3. Venue' },
            { step: 4, label: '4. Services' },
            { step: 5, label: '5. Add-ons' },
            { step: 6, label: '6. Review' },
            { step: 7, label: '7. Submit' }
          ].map(item => (
            <button
              key={item.step}
              onClick={() => setCurrentStep(item.step)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
                currentStep === item.step 
                  ? 'bg-[#721C3B] text-white shadow-sm' 
                  : currentStep > item.step 
                    ? 'text-[#721C3B] bg-[#FBF2F4]' 
                    : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <span>{item.label}</span>
              {currentStep > item.step && <Check className="w-3 h-3" />}
            </button>
          ))}
        </div>
      </div>

      {/* Main Builder Body */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Step Specific Views */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D4AF77]/30 shadow-card min-h-[400px]">
            
            {/* STEP 1: Experience Type */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                    Step 1: Select Experience Type
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    What kind of celebration or shoot are you curating?
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: 'pre-wedding', title: 'Pre-Wedding Shoot', desc: 'Stepwells, fortresses, couple portraits & drone film' },
                    { id: 'bachelor', title: 'Bachelor Party', desc: 'Private pool villas, turf cricket, sound system & BBQ' },
                    { id: 'bachelorette', title: 'Bachelorette Party', desc: 'Boho picnics, high tea, bride robes & pampered spa' }
                  ].map(item => (
                    <div 
                      key={item.id}
                      onClick={() => updateCustomDraft({ experienceType: item.id as ExperienceType })}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all space-y-2 ${
                        customPackageDraft.experienceType === item.id 
                          ? 'border-[#721C3B] bg-[#FBF2F4] shadow-sm' 
                          : 'border-gray-200 hover:border-[#D4AF77]'
                      }`}
                    >
                      <h4 className="font-playfair text-base font-bold text-[#222222]">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: City, Date & Budget */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                    Step 2: Destination, Date & Guest Count
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Where and when should this experience take place?
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Destination City
                    </label>
                    <select 
                      value={customPackageDraft.city}
                      onChange={(e) => updateCustomDraft({ city: e.target.value, venueId: undefined, venueName: undefined, venuePrice: 0 })}
                      className="w-full text-xs font-medium p-3 rounded-xl border border-gray-200 bg-[#FAF8F5] focus:outline-none focus:border-[#721C3B]"
                    >
                      {POPULAR_DESTINATIONS.map(d => (
                        <option key={d.id} value={d.name}>{d.name} ({d.state})</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1">
                        Event Date
                      </label>
                      <input 
                        type="date" 
                        value={customPackageDraft.eventDate}
                        onChange={(e) => updateCustomDraft({ eventDate: e.target.value })}
                        className="w-full text-xs font-medium p-3 rounded-xl border border-gray-200 bg-[#FAF8F5] focus:outline-none focus:border-[#721C3B]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1">
                        Estimated Guest Count
                      </label>
                      <input 
                        type="number"
                        min={2}
                        max={50}
                        value={customPackageDraft.guestsCount}
                        onChange={(e) => updateCustomDraft({ guestsCount: Number(e.target.value) })}
                        className="w-full text-xs font-medium p-3 rounded-xl border border-gray-200 bg-[#FAF8F5] focus:outline-none focus:border-[#721C3B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Budget Target: ₹{customPackageDraft.budget.toLocaleString('en-IN')}
                    </label>
                    <input 
                      type="range"
                      min={15000}
                      max={150000}
                      step={5000}
                      value={customPackageDraft.budget}
                      onChange={(e) => updateCustomDraft({ budget: Number(e.target.value) })}
                      className="w-full accent-[#721C3B]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Choose Venue */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                    Step 3: Choose Location / Venue in {customPackageDraft.city}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Select an exclusive estate or shoot backdrop. You can also skip venue if using your own property.
                  </p>
                </div>

                <div className="space-y-3">
                  {cityVenues.length > 0 ? (
                    cityVenues.map(ven => {
                      const isSelected = customPackageDraft.venueId === ven.id;
                      return (
                        <div 
                          key={ven.id}
                          onClick={() => {
                            if (isSelected) {
                              updateCustomDraft({ venueId: undefined, venueName: undefined, venuePrice: 0 });
                            } else {
                              updateCustomDraft({ venueId: ven.id, venueName: ven.name, venuePrice: ven.price });
                            }
                          }}
                          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                            isSelected ? 'border-[#721C3B] bg-[#FBF2F4]' : 'border-gray-200 hover:border-[#D4AF77]'
                          }`}
                        >
                          <div>
                            <span className="text-[10px] font-bold text-[#721C3B] uppercase tracking-wider block">
                              {ven.type}
                            </span>
                            <h4 className="text-xs font-bold text-[#222222]">{ven.name}</h4>
                            <span className="text-[11px] text-gray-500">Includes private access permit</span>
                          </div>

                          <div className="text-right">
                            <span className="text-xs font-bold text-[#721C3B] block">
                              +₹{ven.price.toLocaleString('en-IN')}
                            </span>
                            <span className="text-[10px] text-gray-400">
                              {isSelected ? '✓ Selected' : '+ Tap to Select'}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="p-6 rounded-2xl bg-[#FAF8F5] text-center border border-gray-200 space-y-2">
                      <p className="text-xs text-gray-600">
                        No pre-listed private venue for {customPackageDraft.city}. You can provide your own shoot spot or our concierge will recommend on phone.
                      </p>
                      <button 
                        onClick={() => updateCustomDraft({ venueName: 'Customer Provided Venue', venuePrice: 0 })}
                        className="px-3 py-1.5 rounded-lg bg-gray-200 text-xs font-semibold"
                      >
                        Use My Own Location (₹0)
                      </button>
                    </div>
                  )}

                  {customPackageDraft.venueId && (
                    <button 
                      onClick={() => updateCustomDraft({ venueId: undefined, venueName: undefined, venuePrice: 0 })}
                      className="text-xs text-red-600 hover:underline pt-2 block"
                    >
                      Clear selected venue
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* STEP 4: Choose Modular Services */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                    Step 4: Select Services
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Select exactly what you need. Price updates dynamically in the summary panel.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {MODULAR_SERVICES.map(srv => {
                    const isSelected = customPackageDraft.selectedServices.some(s => s.id === srv.id);
                    const IconComponent = srv.icon;
                    return (
                      <div 
                        key={srv.id}
                        onClick={() => handleToggleService(srv)}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                          isSelected ? 'border-[#721C3B] bg-[#FBF2F4]' : 'border-gray-200 hover:border-[#D4AF77]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-white border border-gray-200 text-[#721C3B]">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[9px] font-bold uppercase text-gray-400 block">{srv.category}</span>
                            <h4 className="text-xs font-bold text-[#222222]">{srv.name}</h4>
                            <span className="text-xs font-bold text-[#721C3B]">₹{srv.price.toLocaleString('en-IN')}</span>
                          </div>
                        </div>

                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs ${
                          isSelected ? 'bg-[#721C3B] text-white' : 'border border-gray-300'
                        }`}>
                          {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5 text-gray-400" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 5: Add-ons */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                    Step 5: Optional Luxury Add-ons
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Add keepsakes, special effects, and expedited post-production.
                  </p>
                </div>

                <div className="space-y-3">
                  {MODULAR_ADDONS.map(addon => {
                    const isSelected = customPackageDraft.selectedAddons.some(a => a.id === addon.id);
                    return (
                      <div 
                        key={addon.id}
                        onClick={() => handleToggleAddon(addon)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                          isSelected ? 'border-[#721C3B] bg-[#FBF2F4]' : 'border-gray-200 hover:border-[#D4AF77]'
                        }`}
                      >
                        <div>
                          <h4 className="text-xs font-bold text-[#222222]">{addon.name}</h4>
                          <p className="text-[11px] text-gray-500 mt-0.5">{addon.description}</p>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-bold text-[#721C3B] block">+₹{addon.price.toLocaleString('en-IN')}</span>
                          <span className="text-[10px] text-gray-400">{isSelected ? '✓ Added' : '+ Add'}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 6: Review Customized Package */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                    Step 6: Review Customized Package
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Check your selections before submitting the formal booking quotation.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D4AF77]/30 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3 pb-3 border-b border-gray-200">
                    <div>
                      <span className="text-gray-400 block font-semibold">Experience</span>
                      <span className="font-bold text-[#222222] capitalize">{customPackageDraft.experienceType.replace('-', ' ')}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block font-semibold">City & Date</span>
                      <span className="font-bold text-[#222222]">{customPackageDraft.city} • {customPackageDraft.eventDate}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-gray-400 block font-semibold mb-1">Venue / Shoot Spot:</span>
                    <span className="font-bold text-[#222222]">
                      {customPackageDraft.venueName ? `${customPackageDraft.venueName} (₹${customPackageDraft.venuePrice?.toLocaleString('en-IN')})` : 'Self-Arranged / Concierge Assisted'}
                    </span>
                  </div>

                  <div>
                    <span className="text-gray-400 block font-semibold mb-1">Selected Services ({customPackageDraft.selectedServices.length}):</span>
                    <ul className="space-y-1">
                      {customPackageDraft.selectedServices.map(s => (
                        <li key={s.id} className="flex justify-between text-gray-700">
                          <span>• {s.name}</span>
                          <span className="font-semibold">₹{s.price.toLocaleString('en-IN')}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {customPackageDraft.selectedAddons.length > 0 && (
                    <div>
                      <span className="text-gray-400 block font-semibold mb-1">Selected Add-ons ({customPackageDraft.selectedAddons.length}):</span>
                      <ul className="space-y-1">
                        {customPackageDraft.selectedAddons.map(a => (
                          <li key={a.id} className="flex justify-between text-gray-700">
                            <span>• {a.name}</span>
                            <span className="font-semibold">+₹{a.price.toLocaleString('en-IN')}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-3 border-t border-gray-200 flex justify-between items-baseline font-bold text-sm">
                    <span>Estimated Total Cost</span>
                    <span className="font-playfair text-2xl text-[#721C3B]">
                      ₹{customPackageDraft.totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 7: Submit Booking Request */}
            {currentStep === 7 && (
              <div className="space-y-6 text-center py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-[#222222]">
                  Ready to Submit Request
                </h3>
                <p className="text-xs text-gray-600 max-w-md mx-auto leading-relaxed">
                  Clicking proceed will initiate the checkout quotation flow. You won't be charged real money; all interactions are fully simulated.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button 
                    onClick={handleSubmitRequest}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F] transition-all shadow-md"
                  >
                    Proceed to Demonstration Checkout
                  </button>
                  <button 
                    onClick={() => setCurrentStep(6)}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50"
                  >
                    Edit Selections
                  </button>
                </div>
              </div>
            )}

            {/* Step Navigation Buttons */}
            <div className="pt-8 border-t border-gray-100 flex items-center justify-between">
              <button 
                disabled={currentStep === 1}
                onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Previous Step
              </button>

              <div className="flex items-center gap-2">
                <button 
                  onClick={handleSaveDraft}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:text-[#721C3B]"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Draft</span>
                </button>

                {currentStep < 7 && (
                  <button 
                    onClick={() => setCurrentStep(prev => Math.min(7, prev + 1))}
                    className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#721C3B] text-white text-xs font-bold hover:bg-[#5A162F] transition-colors"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

          </div>

          {saveToast && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Draft package saved successfully to local storage!</span>
            </div>
          )}
        </div>

        {/* Right 1 Col: Live Estimate Sidebar */}
        <div>
          <div className="sticky top-28 bg-white rounded-3xl p-6 border border-[#D4AF77]/40 shadow-elevated space-y-6">
            <div>
              <span className="text-[10px] uppercase font-bold text-gray-400 block">
                Real-Time Quotation
              </span>
              <div className="font-playfair text-3xl font-bold text-[#721C3B] mt-0.5">
                ₹{customPackageDraft.totalPrice.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Target Budget: ₹{customPackageDraft.budget.toLocaleString('en-IN')}
              </p>
            </div>

            {/* Budget status meter */}
            <div className="space-y-1.5">
              <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all ${
                    customPackageDraft.totalPrice > customPackageDraft.budget 
                      ? 'bg-amber-500' 
                      : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(100, (customPackageDraft.totalPrice / customPackageDraft.budget) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>Current: {Math.round((customPackageDraft.totalPrice / customPackageDraft.budget) * 100)}%</span>
                <span>{customPackageDraft.totalPrice > customPackageDraft.budget ? 'Above target' : 'Within budget'}</span>
              </div>
            </div>

            {/* Itemized List */}
            <div className="space-y-2 pt-2 border-t border-gray-100 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Location: {customPackageDraft.city}</span>
                <span>{customPackageDraft.venuePrice ? `₹${customPackageDraft.venuePrice.toLocaleString('en-IN')}` : '₹0'}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Services ({customPackageDraft.selectedServices.length})</span>
                <span>
                  ₹{customPackageDraft.selectedServices.reduce((s, c) => s + c.price, 0).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Add-ons ({customPackageDraft.selectedAddons.length})</span>
                <span>
                  ₹{customPackageDraft.selectedAddons.reduce((s, c) => s + c.price, 0).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button 
              onClick={() => setCurrentStep(7)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#721C3B] to-[#5A162F] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all"
            >
              Review & Request Booking
            </button>

            <button 
              onClick={resetCustomDraft}
              className="w-full text-center text-xs text-gray-400 hover:text-red-600 font-semibold"
            >
              Reset to Defaults
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
