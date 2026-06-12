import React from 'react';
import { Property } from '../types';
import { X, Check, Building2, MapPin, Sparkles, AlertCircle, Trash2 } from 'lucide-react';

interface CompareModalProps {
  onClose: () => void;
  properties: Property[];
  comparedIds: string[];
  toggleCompare: (id: string) => void;
  onViewDetails: (property: Property) => void;
}

export default function CompareModal({
  onClose,
  properties,
  comparedIds,
  toggleCompare,
  onViewDetails
}: CompareModalProps) {
  const comparedList = properties.filter(p => comparedIds.includes(p.id));

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" id="compare-properties-modal">
      <div className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 p-6 sm:p-8 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6 shrink-0">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-gold-500 font-display flex items-center space-x-1">
              <Sparkles className="h-3.5 w-3.5 animate-spin-slow" />
              <span>CozyCorners Side-by-Side Advisor</span>
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-luxury-slate mt-1">Compare Spaces</h3>
          </div>
          <button 
            onClick={onClose}
            className="h-9 w-9 rounded-full bg-gray-100 text-gray-400 hover:text-gray-600 flex items-center justify-center font-bold"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {comparedList.length === 0 ? (
          <div className="text-center py-16 flex-1 flex flex-col items-center justify-center">
            <AlertCircle className="h-10 w-10 text-gold-400 mb-3" />
            <h4 className="font-serif text-lg font-bold text-gray-800">No Properties Pinned For Comparison</h4>
            <p className="text-gray-400 text-xs font-sans mt-2 max-w-sm">
              Press the Compass compass on any listing card inside our property list to select up to 3 spaces and compare them.
            </p>
            <button
              onClick={onClose}
              className="mt-6 text-xs font-display font-bold uppercase rounded-full bg-luxury-slate hover:bg-gold-500 text-white px-5 py-2.5 transition"
            >
              Discover Properties
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-x-auto overflow-y-auto">
            <table className="w-full text-left font-sans text-xs sm:text-sm border-collapse min-w-[650px]">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="py-4 font-display font-bold text-gray-400 w-1/4">Space Metrics</th>
                  {comparedList.map(prop => (
                    <th key={prop.id} className="py-4 px-4 font-display font-black text-luxury-slate w-1/4 relative">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] font-bold bg-gold-50 text-gold-600 px-2.5 py-0.5 rounded uppercase tracking-wider">
                          {prop.type}
                        </span>
                        <button
                          onClick={() => toggleCompare(prop.id)}
                          className="h-6 w-6 rounded-full hover:bg-red-50 text-gray-300 hover:text-red-500 flex items-center justify-center transition"
                          title="Remove from compare"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <h5 className="font-serif text-sm font-bold line-clamp-1">{prop.name}</h5>
                    </th>
                  ))}
                  {/* Empty headers to keep grid symmetric */}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <th key={i} className="py-4 px-4 text-gray-300 text-xs font-sans italic">
                      Pin another space to occupy slot {comparedList.length + i + 1}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-gray-600 font-sans">
                {/* Image row */}
                <tr>
                  <td className="py-4 font-bold text-luxury-slate">Preview</td>
                  {comparedList.map(prop => (
                    <td key={prop.id} className="py-4 px-4">
                      <div className="h-20 w-32 overflow-hidden rounded-xl bg-gray-50 border">
                        <img 
                          src={prop.image} 
                          alt={prop.name} 
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <td key={i} className="py-4 px-4 bg-gray-50/20" />
                  ))}
                </tr>

                {/* Price */}
                <tr>
                  <td className="py-4 font-bold text-luxury-slate">Price Details</td>
                  {comparedList.map(prop => (
                    <td key={prop.id} className="py-4 px-4 text-base font-bold text-gold-600 font-display">
                      {formatPrice(prop.price)}
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <td key={i} className="py-4 px-4 bg-gray-50/20" />
                  ))}
                </tr>

                {/* Location */}
                <tr>
                  <td className="py-4 font-bold text-luxury-slate">Location Info</td>
                  {comparedList.map(prop => (
                    <td key={prop.id} className="py-4 px-4 text-xs">
                      <div className="flex items-center space-x-1 text-gray-500">
                        <MapPin className="h-3.5 w-3.5 text-gold-500" />
                        <span>{prop.location.split(',')[0]}</span>
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <td key={i} className="py-4 px-4 bg-gray-50/20" />
                  ))}
                </tr>

                {/* Dimension Area */}
                <tr>
                  <td className="py-4 font-bold text-luxury-slate">Total Space Area</td>
                  {comparedList.map(prop => (
                    <td key={prop.id} className="py-4 px-4 font-bold text-luxury-slate">
                      {prop.area}
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <td key={i} className="py-4 px-4 bg-gray-50/20" />
                  ))}
                </tr>

                {/* Bedrooms BHK */}
                <tr>
                  <td className="py-4 font-bold text-luxury-slate">Bedrooms Allocation</td>
                  {comparedList.map(prop => (
                    <td key={prop.id} className="py-4 px-4">
                      {prop.bedrooms !== null ? `${prop.bedrooms} BHK` : 'Acreage Plot (N/A)'}
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <td key={i} className="py-4 px-4 bg-gray-50/20" />
                  ))}
                </tr>

                {/* Bathrooms */}
                <tr>
                  <td className="py-4 font-bold text-luxury-slate">Bathrooms</td>
                  {comparedList.map(prop => (
                    <td key={prop.id} className="py-4 px-4">
                      {prop.bathrooms !== null ? `${prop.bathrooms} Bath` : 'Plot (N/A)'}
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <td key={i} className="py-4 px-4 bg-gray-50/20" />
                  ))}
                </tr>

                {/* Construction status */}
                <tr>
                  <td className="py-4 font-bold text-luxury-slate">Status</td>
                  {comparedList.map(prop => (
                    <td key={prop.id} className="py-4 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold text-white ${
                        prop.status === 'Ready to Move' ? 'bg-emerald-600' : 'bg-amber-600'
                      }`}>
                        {prop.status}
                      </span>
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <td key={i} className="py-4 px-4 bg-gray-50/20" />
                  ))}
                </tr>

                {/* Amenities checklist count */}
                <tr>
                  <td className="py-4 font-bold text-luxury-slate">Luxury Amenities</td>
                  {comparedList.map(prop => (
                    <td key={prop.id} className="py-4 px-4 text-xs text-gray-500">
                      <span className="font-bold text-luxury-slate">{prop.amenities.length} items</span>
                      <p className="line-clamp-2 mt-1 leading-normal text-[10px]" title={prop.amenities.join(', ')}>
                        {prop.amenities.join(', ')}
                      </p>
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <td key={i} className="py-4 px-4 bg-gray-50/20" />
                  ))}
                </tr>

                {/* CTA Action list */}
                <tr>
                  <td className="py-4 font-bold text-luxury-slate">Action Options</td>
                  {comparedList.map(prop => (
                    <td key={prop.id} className="py-4 px-4">
                      <button
                        onClick={() => {
                          onViewDetails(prop);
                          onClose();
                        }}
                        className="py-1.5 px-3 rounded-lg bg-luxury-slate text-white hover:bg-gold-500 text-[10px] font-bold uppercase tracking-wider transition"
                      >
                        Explore Space
                      </button>
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - comparedList.length) }).map((_, i) => (
                    <td key={i} className="py-4 px-4 bg-gray-50/20" />
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
