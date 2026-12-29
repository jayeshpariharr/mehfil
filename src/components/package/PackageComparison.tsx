import React, { useState } from 'react';
import { 
  Check, 
  X, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck,
  Crown,
  ChevronRight,
  Plus
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ExperiencePackage } from '../../types';

export const PackageComparison: React.FC = () => {
  const { packages, setActiveView } = useMarketplace();

  const [activeVertical, setActiveVertical] = useState<'pre-wedding' | 'bachelor'>('pre-wedding');
  
  const verticalPackages = packages.filter(p => p.category === activeVertical);
  
  // Select up to 4 packages for comparison
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    return verticalPackages.slice(0, 3).map(p => p.id);
  });

  const selectedPackages = verticalPackages.filter(p => selectedIds.includes(p.id));

  const handleTogglePackage = (pkgId: string) => {
    if (selectedIds.includes(pkgId)) {
      if (selectedIds.length > 1) {
        setSelectedIds(selectedIds.filter(id => id !== pkgId));
      }
    } else {
      if (selectedIds.length < 4) {
        setSelectedIds([...selectedIds, pkgId]);
      } else {
        setSelectedIds([...selectedIds.slice(1), pkgId]);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#721C3B]">
          Multi-Tier Transparency Audit
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#222222]">
          Package Comparison Matrix
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
          Compare up to 4 packages side-by-side with exact deliverable counts, crew configurations, outfit changes, and guaranteed safety provisions.
        </p>

        {/* Vertical Switcher */}
        <div className="pt-3 flex justify-center">
          <div className="inline-flex rounded-2xl bg-white border border-[#D4AF77]/40 p-1.5 shadow-subtle">
            <button
              onClick={() => {
                setActiveVertical('pre-wedding');
                setSelectedIds(packages.filter(p => p.category === 'pre-wedding').slice(0, 3).map(p => p.id));
              }}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeVertical === 'pre-wedding' 
                  ? 'bg-[#721C3B] text-white shadow-sm' 
                  : 'text-gray-600 hover:text-[#721C3B]'
              }`}
            >
              📸 Pre-Wedding Photoshoots
            </button>
            <button
              onClick={() => {
                setActiveVertical('bachelor');
                setSelectedIds(packages.filter(p => p.category === 'bachelor').slice(0, 3).map(p => p.id));
              }}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeVertical === 'bachelor' 
                  ? 'bg-[#721C3B] text-white shadow-sm' 
                  : 'text-gray-600 hover:text-[#721C3B]'
              }`}
            >
              🎉 Bachelor & Squad Celebrations
            </button>
          </div>
        </div>
      </div>

      {/* Package Selector Pills */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm space-y-2">
        <div className="text-xs font-bold text-gray-700">
          Select Packages to Compare (Choose up to 4):
        </div>
        <div className="flex flex-wrap gap-2">
          {verticalPackages.slice(0, 10).map((pkg) => {
            const isSelected = selectedIds.includes(pkg.id);
            return (
              <button
                key={pkg.id}
                onClick={() => handleTogglePackage(pkg.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#721C3B] text-white shadow-xs'
                    : 'bg-[#FAF8F5] text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span>{pkg.title}</span>
                <span className="font-bold opacity-80">(₹{pkg.price.toLocaleString('en-IN')})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-3xl overflow-hidden border border-[#D4AF77]/40 shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-[#FAF8F5]">
                <th className="p-5 font-bold text-gray-500 uppercase text-[11px] w-1/4">
                  Feature / Deliverable
                </th>
                {selectedPackages.map(tier => (
                  <th key={tier.id} className="p-5 text-center min-w-[220px]">
                    <span className="text-[10px] uppercase font-bold text-[#721C3B] block">
                      {tier.customerSegment || 'Classic'} Tier
                    </span>
                    <h3 className="font-serif text-base font-bold text-[#222222] mt-0.5">{tier.title}</h3>
                    <div className="font-serif text-xl font-bold text-[#721C3B] mt-1">
                      ₹{tier.price.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[10px] text-gray-400 font-normal">{tier.location}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              
              {/* Row 1: Duration */}
              <tr className="hover:bg-gray-50/60">
                <td className="p-4 font-bold text-gray-700">Shoot / Event Duration</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center font-semibold text-[#222222]">
                    {tier.durationHours ? `${tier.durationHours} Hours` : `${tier.durationDays} Days`}
                  </td>
                ))}
              </tr>

              {/* Row 2: Crew Composition */}
              <tr className="hover:bg-gray-50/60 bg-[#FAF8F5]/30">
                <td className="p-4 font-bold text-gray-700">Crew Composition</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center text-xs text-gray-700">
                    {tier.crewSize || '1 Lead Professional'}
                  </td>
                ))}
              </tr>

              {/* Row 3: Deliverables */}
              <tr className="hover:bg-gray-50/60">
                <td className="p-4 font-bold text-gray-700">Edited Photographs</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center font-bold text-emerald-800">
                    {tier.preWeddingSpecs?.editedPhotosCount || tier.deliverableQuantities?.retouchedPhotos || 40} Photos
                  </td>
                ))}
              </tr>

              {/* Row 4: Video Deliverables */}
              <tr className="hover:bg-gray-50/60 bg-[#FAF8F5]/30">
                <td className="p-4 font-bold text-gray-700">Cinematic Film & Reels</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center text-gray-700">
                    {tier.preWeddingSpecs?.reelsCount ? `${tier.preWeddingSpecs.reelsCount} Vertical Reels` : 'Highlight Reel'}
                  </td>
                ))}
              </tr>

              {/* Row 5: Outfit Changes */}
              <tr className="hover:bg-gray-50/60">
                <td className="p-4 font-bold text-gray-700">Wardrobe Changes Allowed</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center text-gray-700">
                    {tier.preWeddingSpecs?.outfitChanges || 2} Outfits
                  </td>
                ))}
              </tr>

              {/* Row 6: Drone Coverage */}
              <tr className="hover:bg-gray-50/60 bg-[#FAF8F5]/30">
                <td className="p-4 font-bold text-gray-700">DGCA Aerial Drone Filming</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center">
                    {tier.hasDrone ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                        <Check className="w-4 h-4" /> 4K Certified Included
                      </span>
                    ) : (
                      <span className="text-gray-400">Available as Add-on</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Row 7: Makeup & Styling */}
              <tr className="hover:bg-gray-50/60">
                <td className="p-4 font-bold text-gray-700">Makeup & Hair Styling</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center">
                    {tier.hasMakeup ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                        <Check className="w-4 h-4" /> Included on Set
                      </span>
                    ) : (
                      <span className="text-gray-400">Available as Add-on</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Row 8: Album */}
              <tr className="hover:bg-gray-50/60 bg-[#FAF8F5]/30">
                <td className="p-4 font-bold text-gray-700">Printed Archival Album</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center text-gray-700">
                    {tier.preWeddingSpecs?.albumPagesCount ? `${tier.preWeddingSpecs.albumPagesCount} Pages Italian Leather` : 'Digital Cloud Gallery Only'}
                  </td>
                ))}
              </tr>

              {/* Row 9: Delivery Timeline */}
              <tr className="hover:bg-gray-50/60">
                <td className="p-4 font-bold text-gray-700">Turnaround Timeline</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center text-gray-700">
                    {tier.deliveryTimeline || '7 Business Days'}
                  </td>
                ))}
              </tr>

              {/* Row 10: Mandatory Safety & Escrow */}
              <tr className="hover:bg-gray-50/60 bg-[#FAF8F5]/30">
                <td className="p-4 font-bold text-gray-700">Safety & Escrow Protection</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-4 text-center">
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" /> 100% Escrow Guarded
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row 11: Call to Action */}
              <tr>
                <td className="p-5 font-bold text-gray-700">Action</td>
                {selectedPackages.map(tier => (
                  <td key={tier.id} className="p-5 text-center">
                    <button 
                      onClick={() => setActiveView('package-details', { packageId: tier.id })}
                      className="w-full py-2.5 rounded-xl bg-[#721C3B] text-white hover:bg-[#5A162F] text-xs font-bold transition-all shadow-sm"
                    >
                      View Details
                    </button>
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
