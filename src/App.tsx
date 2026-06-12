import React, { useState, useEffect } from 'react';
import { 
  Heart, Mail, Phone, ArrowUpRight, ShieldAlert, Sparkles, X, Info, 
  MapPin, CheckCircle, ChevronUp, Landmark, Facebook, Instagram, Linkedin, Twitter, CornerDownRight, ArrowRight
} from 'lucide-react';

import Header from './components/Header';
import Home from './components/Home';
import Properties from './components/Properties';
import AboutServices from './components/AboutServices';
import ContactFAQ from './components/ContactFAQ';
import CompareModal from './components/CompareModal';
import PropertyDetails from './components/PropertyDetails';

import { Property, Seller } from './types';
import { properties, sellers } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [savedProperties, setSavedProperties] = useState<string[]>([]);
  const [comparedProperties, setComparedProperties] = useState<string[]>([]);
  
  // Modals visibility
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showCompareModal, setShowCompareModal] = useState<boolean>(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Search filter propagation of the Hero Search Box
  const [heroSearchFilters, setHeroSearchFilters] = useState<{ location: string; type: string; priceRange: string }>({
    location: '',
    type: 'All',
    priceRange: 'All'
  });

  // Global Toast Alert systems
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Load saved bookmarks from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('cozy_saved_ids');
      if (stored) {
        setSavedProperties(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('LocalStorage unavailable');
    }
  }, []);

  // Save changes back to localStorage
  const persistSavedIds = (ids: string[]) => {
    setSavedProperties(ids);
    try {
      localStorage.setItem('cozy_saved_ids', JSON.stringify(ids));
    } catch (e) {
      console.warn('LocalStorage write failed');
    }
  };

  const triggerToast = (msg: string) => {
    setAlertMessage(msg);
    setTimeout(() => {
      setAlertMessage(null);
    }, 3500);
  };

  // Toggle saving bookmark
  const toggleSaveProperty = (id: string) => {
    const isSaved = savedProperties.includes(id);
    let newIds: string[] = [];
    if (isSaved) {
      newIds = savedProperties.filter(savedId => savedId !== id);
      triggerToast('Space removed from saved bookmarks Collection.');
    } else {
      newIds = [...savedProperties, id];
      const propText = properties.find(p => p.id === id)?.name || 'Property';
      triggerToast(`Saved: "${propText.split(' ').slice(0, 3).join(' ')}..." added to Portfolio.`);
    }
    persistSavedIds(newIds);
  };

  // Toggle comparing parameters
  const toggleCompareProperty = (id: string) => {
    const isCompared = comparedProperties.includes(id);
    if (isCompared) {
      setComparedProperties(comparedProperties.filter(comp => comp !== id));
      triggerToast('Space removed from comparative metrics.');
    } else {
      if (comparedProperties.length >= 3) {
        triggerToast('Advisor Limit: You can compare up to 3 spaces side-by-side.');
        return;
      }
      setComparedProperties([...comparedProperties, id]);
      const propText = properties.find(p => p.id === id)?.name || 'Property';
      triggerToast(`Pinned: "${propText.split(' ').slice(0, 2).join(' ')}" slated for side-by-side compare.`);
    }
  };

  // Handlers for click queries
  const handleHeroSearch = (filters: { location: string; type: string; priceRange: string }) => {
    setHeroSearchFilters(filters);
    setActiveTab('properties');
  };

  const handleSelectLocation = (locName: string) => {
    setHeroSearchFilters({
      location: locName,
      type: 'All',
      priceRange: 'All'
    });
    setActiveTab('properties');
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleContactSellerDirectly = (seller: Seller, property?: Property) => {
    setActiveTab('contact');
    window.scrollTo({ top: 150, behavior: 'smooth' });
    triggerToast(`Direct messaging hub opened for Verified Broker: ${seller.name}`);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterSubscribed(false);
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans selection:bg-gold-200">
      
      {/* Dynamic Toast Alert Notification */}
      {alertMessage && (
        <div className="fixed top-24 right-4 sm:right-8 z-50 max-w-sm bg-neutral-900 border border-gray-800 text-white shadow-xl rounded-lg p-4 flex items-start space-x-3.5 animate-in slide-in-from-right-10 duration-200">
          <Sparkles className="h-5 w-5 text-gold-500 shrink-0 mt-0.5 animate-spin-slow" />
          <div className="flex-1">
            <p className="text-xs font-semibold leading-relaxed font-sans text-gold-500">CozyCorners Advisor</p>
            <p className="text-xs text-gray-200 font-sans mt-1 leading-normal">{alertMessage}</p>
          </div>
          <button onClick={() => setAlertMessage(null)} className="text-gray-400 hover:text-white shrink-0">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 1. STICKY Responsive Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedProperties.length}
        setShowSavedModal={setShowSavedModal}
        compareCount={comparedProperties.length}
        setShowCompareModal={setShowCompareModal}
      />

      {/* Main Render Section based on active tab state */}
      <main className="flex-1 shrink-0">
        
        {activeTab === 'home' && (
          <Home
            onSearch={handleHeroSearch}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'properties' && (
          <Properties
            properties={properties}
            savedProperties={savedProperties}
            toggleSaveProperty={toggleSaveProperty}
            comparedProperties={comparedProperties}
            toggleCompareProperty={toggleCompareProperty}
            onViewPropertyDetails={setSelectedProperty}
            initialFilters={heroSearchFilters}
            onContactSeller={handleContactSellerDirectly}
          />
        )}

        {/* Modular handler for informational pages */}
        {['locations', 'sellers', 'services', 'about'].includes(activeTab) && (
          <AboutServices
            viewType={activeTab as any}
            onSelectLocation={handleSelectLocation}
            onContactSeller={handleContactSellerDirectly}
            setActiveTab={setActiveTab}
          />
        )}

        {/* Modular handler for FAQ or Contact */}
        {['faq', 'contact'].includes(activeTab) && (
          <ContactFAQ
            viewType={activeTab as any}
            onSubmitContactForm={(form) => {
              triggerToast(`Succesfully submitted. Thank you, ${form.fullName}. Sarah Jenkins represents you.`);
            }}
          />
        )}

      </main>

      {/* MODAL 1: SAVED PORTFOLIO SLIDEOUT list */}
      {showSavedModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex" id="saved-portfolio-drawer">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={() => setShowSavedModal(false)} />
          
          <div className="relative ml-auto max-w-sm w-full bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-luxury-sand/30">
              <div>
                <span className="text-[9px] uppercase tracking-widest font-bold text-gold-600 block">Personal Portfolio</span>
                <span className="font-display font-bold text-luxury-slate text-base flex items-center space-x-1.5 mt-0.5">
                  <Heart className="h-4.5 w-4.5 text-red-500 fill-red-500" />
                  <span>Saved Properties ({savedProperties.length})</span>
                </span>
              </div>
              <button 
                onClick={() => setShowSavedModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* List scroll */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {savedProperties.length === 0 ? (
                <div className="text-center py-20">
                  <Heart className="h-10 w-10 text-gray-200 mx-auto mb-3" />
                  <h4 className="font-serif text-sm font-bold text-gray-500">Your Portfolio is Empty</h4>
                  <p className="text-gray-400 text-[11px] font-sans mt-1 max-w-xs mx-auto leading-normal">
                    Browse our premium catalogs and press the heart icon on any villa, apartment, or vacant acreage to bookmark for private auditing.
                  </p>
                </div>
              ) : (
                properties
                  .filter(p => savedProperties.includes(p.id))
                  .map(prop => (
                    <div 
                      key={prop.id}
                      className="group flex gap-3 bg-white border border-gray-100 p-2.5 rounded-xl hover:border-gold-300 transition-all cursor-pointer relative"
                      onClick={() => {
                        setSelectedProperty(prop);
                        setShowSavedModal(false);
                      }}
                    >
                      <div className="h-16 w-20 overflow-hidden rounded-lg shrink-0 bg-gray-50">
                        <img src={prop.image} alt={prop.name} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-xs font-bold text-luxury-slate line-clamp-1 group-hover:text-gold-500 transition-colors">
                          {prop.name}
                        </h4>
                        <p className="text-[10px] text-gray-400 block mt-0.5">{prop.location.split(',')[0]}</p>
                        <p className="text-xs font-bold text-gold-600 font-display mt-1">
                          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(prop.price)}
                        </p>
                      </div>

                      {/* delete fast */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSaveProperty(prop.id);
                        }}
                        className="absolute right-2 top-2 text-gray-300 hover:text-red-500 transition-all p-1"
                        title="Remove bookmarked"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))
              )}
            </div>

            <div className="p-4 border-t border-gray-100 bg-luxury-cream">
              <button
                onClick={() => {
                  setShowSavedModal(false);
                  setActiveTab('properties');
                  window.scrollTo({ top: 300, behavior: 'smooth' });
                }}
                className="w-full text-center text-xs font-display font-medium py-3 rounded-full bg-luxury-slate text-white hover:bg-gold-500 hover:text-white transition"
              >
                Browse All Properties
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: SIDE-BY-SIDE PROPERTY COMPARING */}
      {showCompareModal && (
        <CompareModal
          onClose={() => setShowCompareModal(false)}
          properties={properties}
          comparedIds={comparedProperties}
          toggleCompare={toggleCompareProperty}
          onViewDetails={setSelectedProperty}
        />
      )}

      {/* MODAL 3: PROPERTY IMMERSIVE DETAILS PAGE OVERLAY */}
      {selectedProperty && (
        <PropertyDetails
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          savedProperties={savedProperties}
          toggleSaveProperty={toggleSaveProperty}
          onSubmitInquiry={(inq) => {
            triggerToast(`Thank you, ${inq.fullName}. Private escort scheduling has been submitted to the broker.`);
          }}
        />
      )}

      {/* 2. PREMIUM FOOOTER SECTION */}
      <footer className="bg-[#0F172A] text-white pt-20 pb-10 mt-auto border-t border-gray-800 shrink-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-14 border-b border-gray-800 pb-16">
            
            {/* Column 1: Brand block (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div 
                onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="flex cursor-pointer items-center space-x-2 text-white group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded bg-gold-500 text-white">
                  <Landmark className="h-5 w-5" />
                </div>
                <span className="font-sans text-xl font-bold tracking-wider">
                  Cozy<span className="text-gold-500">Corners</span>
                </span>
              </div>

              <p className="text-gray-400 text-xs leading-relaxed max-w-sm font-sans">
                Connecting people with premium spaces and priceless moments. We are the certified benchmark for physical verification, legal audit, and luxury real estate discovery globally.
              </p>

              {/* Social channels */}
              <div className="flex items-center space-x-3">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-full bg-gray-800 hover:bg-gold-500 text-gray-400 hover:text-white flex items-center justify-center transition">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-full bg-gray-800 hover:bg-gold-500 text-gray-400 hover:text-white flex items-center justify-center transition">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-full bg-gray-800 hover:bg-gold-500 text-gray-400 hover:text-white flex items-center justify-center transition">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-full bg-gray-800 hover:bg-gold-500 text-gray-400 hover:text-white flex items-center justify-center transition">
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links (2 cols) */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-display font-extrabold text-xs uppercase tracking-widest text-gold-400">Bespoke Portal</h4>
              <ul className="space-y-2 text-xs text-gray-300">
                {[
                  { id: 'home', title: 'Home Page' },
                  { id: 'properties', title: 'Discover properties' },
                  { id: 'about', title: 'About Us' },
                  { id: 'faq', title: 'Standard FAQ' },
                  { id: 'contact', title: 'Inquire Directly' }
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setActiveTab(item.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-gold-400 hover:-translate-x-0.5 transition-all text-left flex items-center space-x-1 cursor-pointer"
                    >
                      <CornerDownRight className="h-3 w-3 text-gold-500/60" />
                      <span>{item.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Corporate Services (3 cols) */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-display font-extrabold text-xs uppercase tracking-widest text-gold-400">Services</h4>
              <ul className="space-y-2 text-xs text-none text-gray-300">
                <li>
                  <button 
                    onClick={() => { setActiveTab('properties'); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
                    className="hover:text-gold-400 text-left flex items-center space-x-1"
                  >
                    <CornerDownRight className="h-3 w-3 text-gold-500/60" />
                    <span>Buy Property</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 150, behavior: 'smooth' }); }}
                    className="hover:text-gold-400 text-left flex items-center space-x-1"
                  >
                    <CornerDownRight className="h-3 w-3 text-gold-500/60" />
                    <span>Sell Property</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setActiveTab('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-gold-400 text-left flex items-center space-x-1"
                  >
                    <CornerDownRight className="h-3 w-3 text-gold-500/60" />
                    <span>Consultation Options</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Premium Newsletter Subscribe (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="font-display font-extrabold text-xs uppercase tracking-widest text-gold-400">Newsletter</h4>
              <p className="text-gray-400 text-xs font-sans leading-relaxed">
                Receive discrete zonation developments, price shifts, and seasonal property releases straight to your inbox.
              </p>
              
              {newsletterSubscribed ? (
                <div className="p-4 bg-gray-800 rounded-xl text-center text-xs border border-gold-400/20 text-gold-300 animate-in fade-in">
                  <CheckCircle className="h-4.5 w-4.5 text-gold-400 mx-auto mb-1.5" />
                  <span>Updates secured. Welcome to CozyCorners!</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2 font-sans mt-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your personal email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 bg-[#1E293B] text-gray-100 placeholder-gray-500 text-xs px-3.5 py-3 rounded border border-gray-700 focus:outline-none focus:border-gold-500 transition-all"
                  />
                  <button
                    type="submit"
                    className="bg-gold-500 hover:bg-gold-600 text-white px-4 rounded cursor-pointer flex items-center justify-center transition"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Deep footer copyrights */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-gray-500 text-xs font-sans gap-4">
            <p>© 2026 CozyCorners LLC. All rights reserved. Premium real estate portals.</p>
            <div className="flex items-center space-x-2">
              <span className="flex items-center space-x-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Secure Server Active</span>
              </span>
              <span>•</span>
              <a href="#" className="hover:text-gold-400">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-gold-400">Terms of Escrow</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
