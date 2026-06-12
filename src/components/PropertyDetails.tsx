import React, { useState, useRef } from 'react';
import { Property, Seller } from '../types';
import { sellers } from '../data';
import { 
  X, MapPin, Bed, Bath, Maximize, Calendar, ShieldCheck, Mail, Phone, Clock,
  DollarSign, CheckSquare, Compass, Send, Sparkles, Navigation, Award, Share2
} from 'lucide-react';

interface PropertyDetailsProps {
  property: Property;
  onClose: () => void;
  savedProperties: string[];
  toggleSaveProperty: (id: string) => void;
  onSubmitInquiry: (inquiry: {
    fullName: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
    date?: string;
  }) => void;
}

export default function PropertyDetails({
  property,
  onClose,
  savedProperties,
  toggleSaveProperty,
  onSubmitInquiry
}: PropertyDetailsProps) {
  const [activeImage, setActiveImage] = useState(property.image);
  const [activeTab, setActiveTab] = useState<'details' | '360' | 'map'>('details');

  // Inquiry form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('Morning (9 AM - 12 PM)');
  const [message, setMessage] = useState(`Hi, I am interested in exploring ${property.name} and would love to schedule a private viewing. Please get in touch!`);
  const [interestType, setInterestType] = useState('Schedule Visit'); // 'Schedule Visit' or 'General Inquiry'
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  // 360 viewer state
  const [view360Index, setView360Index] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);

  const seller = sellers.find(s => s.id === property.sellerId) || sellers[0];
  const isSaved = savedProperties.includes(property.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;

    onSubmitInquiry({
      fullName,
      email,
      phone,
      interest: interestType + `: ${property.name}`,
      message: message + (interestType === 'Schedule Visit' ? ` Proposed Time: ${visitDate} @ ${visitTime}` : ''),
      date: visitDate
    });

    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setFullName('');
      setEmail('');
      setPhone('');
      setVisitDate('');
    }, 4500);
  };

  // Dragging handler for 360 degree simulated view
  const handleMouseDown360 = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
  };

  const handleMouseMove360 = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - startX.current;
    if (Math.abs(deltaX) > 25) {
      if (deltaX > 0) {
        // swipe right, decrease index
        setView360Index((prev) => (prev === 0 ? property.gallery.length - 1 : prev - 1));
      } else {
        // swipe left, increase index
        setView360Index((prev) => (prev === property.gallery.length - 1 ? 0 : prev + 1));
      }
      startX.current = e.clientX;
    }
  };

  const handleMouseUp360 = () => {
    isDragging.current = false;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Property reference copied securely to clipboard.");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-6 md:p-10 backdrop-blur-sm" id="property-details-overlay">
      
      <div className="relative w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]">
        
        {/* Modal Sticky Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white z-10 shrink-0">
          <div className="flex items-center space-x-2">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-500 font-display">Property Explorer</span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            <span className="text-xs text-gray-500 font-sans font-medium">{property.location}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => toggleSaveProperty(property.id)}
              className={`p-2 rounded-full border transition-colors ${
                isSaved ? 'bg-red-50 border-red-200 text-red-500' : 'bg-gray-50 border-gray-100 text-gray-400 hover:text-red-500'
              }`}
            >
              <svg className={`h-4.5 w-4.5 ${isSaved ? 'fill-red-500' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>
            <button
              onClick={handleCopyLink}
              title="Share space"
              className="p-2 rounded-full border border-gray-100 bg-gray-50 text-gray-400 hover:text-gold-500"
            >
              <Share2 className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
              id="close-details-modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-6 sm:p-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT AREA: Media Gallery / Tabs (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Media Switcher Panel */}
              <div className="flex space-x-1.5 border-b border-gray-100 pb-2">
                {[
                  { id: 'details', label: 'Image Gallery' },
                  { id: '360', label: 'Simulated 360° Panorama' },
                  { id: 'map', label: 'Local Landmark GPS' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2 text-xs font-display font-bold tracking-wider uppercase rounded-lg transition-all ${
                      activeTab === tab.id 
                        ? 'bg-gold-50 text-gold-600' 
                        : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* View 1: Standard Gallery */}
              {activeTab === 'details' && (
                <div className="space-y-4">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-50 border border-gray-100">
                    <img
                      src={activeImage}
                      alt={property.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-all duration-300"
                    />
                  </div>
                  
                  {/* Gallery Thumbnails */}
                  <div className="grid grid-cols-4 gap-3">
                    {property.gallery.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImage(img)}
                        className={`relative aspect-[3/2] overflow-hidden rounded-xl border-2 transition-all ${
                          activeImage === img ? 'border-gold-500 scale-[0.98]' : 'border-transparent hover:border-gray-200'
                        }`}
                      >
                        <img src={img} alt="preview" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* View 2: High fidelity 3D Virtual tour */}
              {activeTab === '360' && (
                <div className="space-y-2">
                  <div className="bg-luxury-slate text-center text-white p-3 rounded-t-2xl text-[10px] uppercase font-display font-semibold tracking-widest">
                    Drag Left or Right to Pan simulated 360° environment
                  </div>
                  <div 
                    onMouseDown={handleMouseDown360}
                    onMouseMove={handleMouseMove360}
                    onMouseUp={handleMouseUp360}
                    onMouseLeave={handleMouseUp360}
                    className="relative aspect-[16/10] bg-gray-900 overflow-hidden cursor-ew-resize select-none border-2 border-orange-200/20"
                  >
                    <img
                      src={property.gallery[view360Index]}
                      alt="360 view"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover pointer-events-none blur-[0.3px]"
                    />
                    
                    {/* Compass overlay */}
                    <div className="absolute top-4 right-4 bg-black/60 rounded-full px-3 py-1.5 text-white/90 text-xs font-mono flex items-center space-x-1.5">
                      <Compass className="h-3.5 w-3.5 animate-spin-slow text-gold-300" />
                      <span>S {view360Index * 90}° W</span>
                    </div>

                    <div className="absolute inset-y-0 left-4 flex items-center">
                      <button 
                        onClick={() => setView360Index(prev => prev === 0 ? property.gallery.length-1 : prev-1)}
                        className="h-8 w-8 rounded-full bg-white/70 hover:bg-white text-gray-800 flex items-center justify-center font-bold"
                      >
                        ‹
                      </button>
                    </div>

                    <div className="absolute inset-y-0 right-4 flex items-center">
                      <button 
                        onClick={() => setView360Index(prev => prev === property.gallery.length-1 ? 0 : prev+1)}
                        className="h-8 w-8 rounded-full bg-white/70 hover:bg-white text-gray-800 flex items-center justify-center font-bold"
                      >
                        ›
                      </button>
                    </div>

                    {/* Bottom slider indicator */}
                    <div className="absolute bottom-4 inset-x-0 flex justify-center space-x-1">
                      {property.gallery.map((_, i) => (
                        <span key={i} className={`h-1.5 rounded-full transition-all ${i === view360Index ? 'w-5 bg-gold-400' : 'w-2 bg-white/40'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400 italic text-center font-sans mt-1">
                    Hold down and drag your mouse side-to-side on the landscape to simulate live room walkthrough.
                  </p>
                </div>
              )}

              {/* View 3: Vector Canvas GPS Map */}
              {activeTab === 'map' && (
                <div className="space-y-4">
                  <div className="bg-luxury-slate text-white p-3 rounded-t-2xl flex items-center justify-between">
                    <span className="text-[10px] uppercase font-display font-semibold tracking-widest flex items-center space-x-1">
                      <Navigation className="h-3.5 w-3.5 text-gold-400" />
                      <span>CozyCorners Local Map: {property.location}</span>
                    </span>
                    <span className="text-[10px] font-mono text-gold-400 leading-none">GPS ACTIVE</span>
                  </div>

                  {/* Stylized vector map canvas */}
                  <div className="relative aspect-[16/9] bg-slate-900 rounded-b-2xl border border-slate-700 overflow-hidden">
                    {/* Abstract road grid */}
                    <svg className="absolute inset-0 h-full w-full text-slate-800" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                      
                      {/* Abstract blue river */}
                      <path d="M -10,300 C 150,290 300,120 500,200 C 700,280 850,55 1010,40" fill="none" stroke="#1e293b" strokeWidth="12" />
                      <path d="M -10,300 C 150,290 300,120 500,200 C 700,280 850,55 1010,40" fill="none" stroke="#0369a1" strokeWidth="4" />
                      
                      {/* Main highway intersections */}
                      <line x1="0" y1="150" x2="1000" y2="150" stroke="#334155" strokeWidth="6" />
                      <line x1="450" y1="0" x2="450" y2="600" stroke="#334155" strokeWidth="6" />
                    </svg>

                    {/* Surrounding Landmark Markers */}
                    {/* 1. The Property (Center focal point) */}
                    <div 
                      className="absolute p-2 bg-gold-400 rounded-full border-4 border-slate-900 shadow-2xl text-white flex items-center justify-center animate-ping"
                      style={{ left: `${property.coordinates.x}%`, top: `${property.coordinates.y}%` }}
                    />
                    <div 
                      className="absolute p-2 bg-gold-500 rounded-full border-2 border-white shadow-xl text-white flex flex-col items-center justify-center"
                      style={{ left: `${property.coordinates.x}%`, top: `${property.coordinates.y}%`, transform: 'translate(-50%, -50%)' }}
                    >
                      <Compass className="h-4 w-4" />
                      <div className="absolute top-10 bg-luxury-slate text-gold-300 text-[10px] font-bold px-2 py-0.5 rounded shadow whitespace-nowrap z-10 border border-gold-400/30">
                        {property.name.split(' ').slice(0, 2).join(' ')} (HERE)
                      </div>
                    </div>

                    {/* 2. Schools landmark */}
                    <div className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center space-x-1 bg-slate-800/90 border border-slate-700 rounded-full px-2.5 py-1 text-[10px] text-white" style={{ left: '25%', top: '35%' }}>
                      <span className="h-2 w-2 rounded-full bg-indigo-500" />
                      <span>Academy School</span>
                    </div>

                    {/* 3. Hospital landmark */}
                    <div className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center space-x-1 bg-slate-800/90 border border-slate-700 rounded-full px-2.5 py-1 text-[10px] text-white" style={{ left: '60%', top: '18%' }}>
                      <span className="h-2 w-2 rounded-full bg-red-500" />
                      <span>General Hospital</span>
                    </div>

                    {/* 4. Transport Hub */}
                    <div className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center space-x-1 bg-slate-800/90 border border-slate-700 rounded-full px-2.5 py-1 text-[10px] text-white" style={{ left: '85%', top: '75%' }}>
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span>Metro Terminal</span>
                    </div>

                    {/* 5. Shopping District */}
                    <div className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center space-x-1 bg-slate-800/90 border border-slate-700 rounded-full px-2.5 py-1 text-[10px] text-white" style={{ left: '38%', top: '80%' }}>
                      <span className="h-2 w-2 rounded-full bg-amber-500" />
                      <span>Retail Mall</span>
                    </div>
                  </div>

                  {/* Distance breakdowns */}
                  <div className="grid grid-cols-3 gap-3 bg-gray-55 border border-gray-200 p-3 rounded text-center text-xs">
                    <div>
                      <span className="text-gray-400 text-[10px]">Metro Connection</span>
                      <p className="font-bold text-[#1A1A1A] mt-0.5">{property.geographicalDistance.metro}</p>
                    </div>
                    <div className="border-x border-gray-150">
                      <span className="text-gray-400 text-[10px]">Closest Airport</span>
                      <p className="font-bold text-[#1A1A1A] mt-0.5">{property.geographicalDistance.airport}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[10px]/snug">Downtown Core</span>
                      <p className="font-bold text-[#1A1A1A] mt-0.5">{property.geographicalDistance.center}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Property specifications list */}
              <div className="bg-gray-50/80 border border-gray-200 rounded-lg p-6">
                <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-4">Space Characteristics</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-sans">
                  <div>
                    <span className="text-gray-400">Total Built Area</span>
                    <p className="font-bold text-[#1A1A1A] mt-0.5">{property.area}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Construction Status</span>
                    <p className="font-bold text-gold-600 mt-0.5">{property.status}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Year Built / Projected</span>
                    <p className="font-bold text-[#1A1A1A] mt-0.5">{property.yearBuilt}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Price Per Sq Ft (Est.)</span>
                    <p className="font-bold text-[#1A1A1A] mt-0.5">
                      {property.type !== 'Land' && property.bedrooms ? '$495' : 'Varying Land Rate'}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Property Categories</span>
                    <p className="font-bold text-[#1A1A1A] mt-0.5">{property.type}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Listed Escrow status</span>
                    <p className="font-bold text-emerald-600 mt-0.5 flex items-center">
                      <ShieldCheck className="h-3.5 w-3.5 mr-0.5 inline" />
                      <span>Legally Clean</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Rich Description */}
              <div className="prose prose-sm max-w-none text-gray-600 font-sans leading-relaxed">
                <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-1">Architectural Dialogue</h3>
                <p>{property.description}</p>
              </div>

              {/* Premium Amenities list */}
              <div>
                <h3 className="font-serif text-base font-bold text-[#1A1A1A] mb-3.5">Exclusive Spaces & Facilities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-2 bg-gray-50 border border-gray-150 p-2.5 rounded text-xs text-gray-700">
                      <CheckSquare className="h-4 w-4 text-gold-500 shrink-0" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Geographical surroundings and nearby institutions */}
              <div className="bg-gray-50/55 border border-gray-200 rounded-lg p-6">
                <h3 className="font-serif text-base font-bold text-[#1A1A1A] mb-4">Pinpoint Neighborhood Index</h3>
                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start">
                    <span className="font-bold text-[#1A1A1A] w-28 shrink-0">Academic Prep:</span>
                    <p className="text-gray-600 font-sans">{property.nearbyPlaces.schools}</p>
                  </div>
                  <div className="flex items-start">
                    <span className="font-bold text-[#1A1A1A] w-28 shrink-0">Health & Care:</span>
                    <p className="text-gray-600 font-sans">{property.nearbyPlaces.hospitals}</p>
                  </div>
                  <div className="flex items-start">
                    <span className="font-bold text-[#1A1A1A] w-28 shrink-0">Commerce Center:</span>
                    <p className="text-gray-600 font-sans">{property.nearbyPlaces.shopping}</p>
                  </div>
                  <div className="flex items-start">
                    <span className="font-bold text-[#1A1A1A] w-28 shrink-0">Connectivity:</span>
                    <p className="text-gray-600 font-sans">{property.nearbyPlaces.transport}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT AREA: Seller & Schedule Inquiry Card (5 cols) */}
            <div className="lg:col-span-5 h-fit lg:sticky lg:top-4 space-y-6">
              
              {/* Core Broker Profile */}
              <div className="bg-[#0F172A] text-white rounded-lg p-6 shadow-sm border border-gray-800">
                <div className="flex items-center space-x-4 mb-4 pb-4 border-b border-gray-800">
                  <img
                    src={seller.image}
                    alt={seller.name}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-gold-550 p-0.5"
                  />
                  <div>
                    <div className="flex items-center space-x-1">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400">Verified Broker</span>
                      <Award className="h-3.5 w-3.5 text-gold-400" />
                    </div>
                    <h4 className="font-sans font-bold text-lg">{seller.name}</h4>
                    <p className="text-gray-400 text-xs font-sans">Active senior partner for CozyCorners</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs pb-4 mb-4 border-b border-gray-800">
                  <div>
                    <span className="text-gray-400 text-[10px]">Client Rating</span>
                    <p className="font-bold mt-1 text-gold-400">★ {seller.rating}</p>
                  </div>
                  <div className="border-x border-gray-800">
                    <span className="text-gray-400 text-[10px]">Industry Exp</span>
                    <p className="font-bold mt-1">{seller.experience}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px]">Active Listings</span>
                    <p className="font-bold mt-1">{seller.propertiesCount} properties</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs font-sans">
                  <div className="flex items-center justify-between text-gray-300">
                    <span className="flex items-center"><Phone className="h-3.5 w-3.5 mr-2 text-gold-500" /> Phone</span>
                    <a href={`tel:${seller.phone}`} className="font-semibold text-white hover:text-gold-400">{seller.phone}</a>
                  </div>
                  <div className="flex items-center justify-between text-gray-300">
                    <span className="flex items-center"><Mail className="h-3.5 w-3.5 mr-2 text-gold-500" /> Email Support</span>
                    <a href={`mailto:${seller.email}`} className="font-semibold text-white hover:text-gold-400">{seller.email}</a>
                  </div>
                </div>
              </div>

              {/* Inquiry and visit scheduler box */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <div className="mb-4 pb-3 border-b border-gray-100">
                  <h4 className="font-sans font-bold text-base text-[#1A1A1A] flex items-center space-x-1.5">
                    <Calendar className="h-4.5 w-4.5 text-gold-500 animate-pulse" />
                    <span>Inquiry &amp; Private Visit Desk</span>
                  </h4>
                  <p className="text-gray-400 text-[11px] font-sans mt-1">
                    Book an exclusive guided tour or send spatial questions straight to the broker.
                  </p>
                </div>

                {/* Tab select scheduler vs inquiry */}
                <div className="grid grid-cols-2 gap-2 bg-gray-50 border border-gray-100 p-1.5 rounded-xl mb-4 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => {
                      setInterestType('Schedule Visit');
                      setMessage(`Hi, I would love to schedule an on-site private viewing of ${property.name}. Please contact me.`);
                    }}
                    className={`py-2 text-center rounded-lg cursor-pointer transition ${
                      interestType === 'Schedule Visit' ? 'bg-white text-luxury-slate shadow-sm font-bold' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Schedule Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInterestType('General Inquiry');
                      setMessage(`Hi, I am interested in ${property.name} and would appreciate receiving detailed documentations regarding legal status, taxation details, and HOA fees.`);
                    }}
                    className={`py-2 text-center rounded-lg cursor-pointer transition ${
                      interestType === 'General Inquiry' ? 'bg-white text-luxury-slate shadow-sm font-bold' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Request Documents
                  </button>
                </div>

                {inquirySubmitted ? (
                  <div className="p-6 bg-gold-50 border border-gold-200 rounded-2xl text-center text-xs animate-in zoom-in-95">
                    <Sparkles className="h-8 w-8 text-gold-500 mx-auto mb-3 animate-spin-slow" />
                    <h5 className="font-display font-extrabold text-luxury-slate">Inquiry Successfully Dispatched</h5>
                    <p className="text-gray-500 mt-2 font-sans">
                      Our secure messaging system has routed your request straight to {seller.name}. Expect a phone confirmation shortly.
                    </p>
                    <div className="mt-4 text-[10px] text-gray-400">
                      Representative ID: CC-961731-C
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Full Name</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Marcus Sterling"
                        className="w-full text-xs p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-500"
                      />
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Email Address</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="marcus@vc-fund.com"
                          className="w-full text-xs p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className="w-full text-xs p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-500"
                        />
                      </div>
                    </div>

                    {/* Conditional scheduling options */}
                    {interestType === 'Schedule Visit' && (
                      <div className="grid grid-cols-2 gap-3 border border-dashed border-gray-200 p-3 rounded-xl bg-gray-50/50">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Preferred Date</label>
                          <input
                            type="date"
                            required
                            value={visitDate}
                            onChange={(e) => setVisitDate(e.target.value)}
                            className="w-full text-xs p-2 border border-gray-200 rounded-lg bg-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Best Hour</label>
                          <select
                            value={visitTime}
                            onChange={(e) => setVisitTime(e.target.value)}
                            className="w-full text-xs p-2 border border-gray-200 rounded-lg bg-white"
                          >
                            <option>Morning (9 AM - 12 PM)</option>
                            <option>Afternoon (1 PM - 4 PM)</option>
                            <option>Sunset (5 PM - 7 PM)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Messgage block */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Special Directives</label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full text-xs p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-500"
                      />
                    </div>

                    {/* Legal disclaimer */}
                    <p className="text-[9px] text-gray-400 leading-normal font-sans">
                      *By submitting, you authorize CozyCorners to secure your information and connect with {seller.name}. We strictly adhere to our absolute privacy mandate. No third party selling.
                    </p>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-lg bg-luxury-slate hover:bg-gold-500 text-white font-display text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Dispatch Inquiry to {seller.name.split(' ')[0]}</span>
                    </button>
                  </form>
                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
