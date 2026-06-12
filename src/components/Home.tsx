import React, { useState } from 'react';
import { Search, ShieldCheck, BadgeCheck, DollarSign, MapPin, Sparkles, Navigation, Users, Trophy } from 'lucide-react';

interface HomeProps {
  onSearch: (filters: { location: string; type: string; priceRange: string }) => void;
  setActiveTab: (tab: string) => void;
}

export default function Home({ onSearch, setActiveTab }: HomeProps) {
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('All');
  const [searchBudget, setSearchBudget] = useState('All');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      location: searchLocation,
      type: searchType,
      priceRange: searchBudget,
    });
    setActiveTab('properties');
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const highlights = [
    {
      id: 'hl1',
      title: 'Verified Properties',
      desc: '100% physically inspected and authenticated titles.',
      icon: <ShieldCheck className="h-6 w-6 text-gold-500" />,
    },
    {
      id: 'hl2',
      title: 'Trusted Sellers',
      desc: 'Certified elite brokers with excellent transaction track records.',
      icon: <BadgeCheck className="h-6 w-6 text-gold-500" />,
    },
    {
      id: 'hl3',
      title: 'Best Market Prices',
      desc: 'Fair market evaluations with direct seller transactions.',
      icon: <DollarSign className="h-6 w-6 text-gold-500" />,
    },
    {
      id: 'hl4',
      title: 'Location-Based Search',
      desc: 'Smart pinpoint mapping showing closeby essential landmarks.',
      icon: <MapPin className="h-6 w-6 text-gold-500" />,
    }
  ];

  return (
    <div id="home-view" className="bg-white">
      {/* Hero Section */}
      <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with elegant overlay overlaying a soft gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury CozyCorners Mansion Hero"
            className="h-full w-full object-cover object-center scale-105 animate-[pulse_10s_infinite_alternate]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/80 to-[#101B34]/60" />
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }} />
        </div>

        {/* Content Container */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-white w-full">
          <div className="max-w-3xl animate-in fade-in duration-700 slide-in-from-left-6">
            
            {/* Premium Pill Badge */}
            <div className="inline-flex items-center space-x-1.5 rounded bg-gold-500/20 border border-gold-400 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-200 mb-6 font-display">
              <Sparkles className="h-3.5 w-3.5 text-gold-300 animate-spin-slow" />
              <span>Unmatched Real Estate Standards</span>
            </div>

            {/* Slogan */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-tight tracking-tight mb-4 text-white">
              Premium Spaces,<br />
              <span className="font-normal italic text-gold-400 block sm:inline">Priceless Moments.</span>
            </h1>

            {/* Subheading */}
            <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl font-sans">
              Find your dream home, perfect investment, or ideal property with CozyCorners — where every space creates unforgettable memories.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => {
                  setActiveTab('properties');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-sans text-sm font-bold tracking-wide uppercase bg-gold-500 hover:bg-gold-600 px-8 py-4 rounded text-white transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg active:translate-y-0 cursor-pointer"
              >
                Explore Properties
              </button>
              <button
                onClick={() => {
                  setActiveTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-sans text-sm font-bold tracking-wide uppercase border-2 border-white/80 hover:bg-white hover:text-[#1A1A1A] px-8 py-4 rounded transition-all duration-300 cursor-pointer"
              >
                Contact Agent
              </button>
            </div>
          </div>          {/* Connected Smart Search Bar */}
          <div className="animate-in fade-in duration-1000 delay-300 slide-in-from-bottom-8 mt-4">
            <form 
              onSubmit={handleSearchSubmit}
              className="bg-white rounded-lg shadow-xl p-4 sm:p-6 text-[#1A1A1A] border border-gray-100 max-w-5xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                {/* Location Input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="e.g. Coastal Bay or Ridge..."
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 bg-gray-50 border-none rounded text-sm text-[#1A1A1A] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Property Type Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Property Type</label>
                  <select
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded text-sm text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all"
                  >
                    <option value="All">All Types</option>
                    <option value="Villa">Villa / Mansion</option>
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Land">Vacant / Farm Land</option>
                    <option value="Commercial">Commercial Office</option>
                  </select>
                </div>

                {/* Price Budget Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Budget Ceiling</label>
                  <select
                    value={searchBudget}
                    onChange={(e) => setSearchBudget(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded text-sm text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all"
                  >
                    <option value="All">No Max Budget</option>
                    <option value="0-1000000">Under $1.0M</option>
                    <option value="1000000-2500000">$1.0M - $2.5M</option>
                    <option value="2500000-5000000">$2.5M - $5.0M</option>
                    <option value="5000000+">Over $5.0M</option>
                  </select>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full h-12 flex items-center justify-center space-x-2 rounded bg-gold-500 hover:bg-gold-600 text-white font-sans font-bold text-sm tracking-wider uppercase transition-all duration-300 cursor-pointer"
                >
                  <Search className="h-4 w-4" />
                  <span>Search Now</span>
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>

      {/* Trust Highlights Section */}
      <div className="py-20 bg-luxury-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl font-normal text-luxury-slate tracking-tight">
              The CozyCorners Integrity Standard
            </h2>
            <div className="h-1 w-20 bg-gold-400 mx-auto my-4" />
            <p className="text-gray-600 text-sm font-sans leading-relaxed">
              We operate exclusively within safe parameters of pure transparency. Every single listing inside CozyCorners is curated to ensure safe transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-xl p-6 border border-gold-200/10 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 block"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gold-50 mb-5">
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-luxury-slate mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs font-sans leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Metrics Section */}
      <div className="bg-luxury-slate text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-700/60">
            <div className="py-6 md:py-0">
              <div className="flex justify-center mb-3 text-gold-400">
                <Trophy className="h-8 w-8" />
              </div>
              <p className="text-4xl font-display font-extrabold text-gold-400">1,000+</p>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mt-2">Premium Listings Listed</p>
            </div>
            
            <div className="py-6 md:py-0">
              <div className="flex justify-center mb-3 text-gold-400">
                <Users className="h-8 w-8" />
              </div>
              <p className="text-4xl font-display font-extrabold text-white">500+</p>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mt-2">Happy Customers Guided</p>
            </div>

            <div className="py-6 md:py-0">
              <div className="flex justify-center mb-3 text-gold-400">
                <Navigation className="h-8 w-8" />
              </div>
              <p className="text-4xl font-display font-extrabold text-gold-400">100+</p>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mt-2">Trusted Sellers Enrolled</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
