import React from 'react';
import { 
  Building2, MapPin, BadgeCheck, Phone, Mail, Award, Landmark, 
  Compass, ArrowUpRight, Check, Sparkles, Users, Calendar, ShieldCheck, 
  HelpCircle, Star, Quote, ArrowRight, DollarSign, MessageSquare, TrendingUp, Percent, ChevronRight
} from 'lucide-react';
import { Seller, Service, LocationInfo, Testimonial } from '../types';
import { sellers, services, locationInfos, testimonials } from '../data';

interface AboutServicesProps {
  viewType: 'locations' | 'sellers' | 'services' | 'about';
  onSelectLocation?: (locationName: string) => void;
  onContactSeller?: (seller: Seller) => void;
  setActiveTab?: (tab: string) => void;
}

export default function AboutServices({
  viewType,
  onSelectLocation,
  onContactSeller,
  setActiveTab
}: AboutServicesProps) {

  // Dynamic icon mapper for services
  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Home':
        return <Building2 className="h-6 w-6 text-gold-500" />;
      case 'DollarSign':
        return <DollarSign className="h-6 w-6 text-gold-500" />;
      case 'CheckCircle':
        return <BadgeCheck className="h-6 w-6 text-gold-500" />;
      case 'TrendingUp':
        return <TrendingUp className="h-6 w-6 text-gold-500" />;
      case 'Briefcase':
        return <Building2 className="h-6 w-6 text-gold-500" />;
      case 'Percent':
        return <Percent className="h-6 w-6 text-gold-500" />;
      default:
        return <Building2 className="h-6 w-6 text-gold-500" />;
    }
  };

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto max-w-7xl">

        {/* 1. LOCATIONS VIEW */}
        {viewType === 'locations' && (
          <div id="locations-section" className="space-y-12 animate-in fade-in duration-300">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[10px] uppercase tracking-widest font-bold text-gold-600 font-display">Regional Portfolios</span>
              <h2 className="font-serif text-3xl md:text-4xl text-luxury-slate font-normal mt-2">
                Explore Popular Property Locations
              </h2>
              <p className="text-gray-500 text-xs mt-3 leading-relaxed">
                We focus exclusively on locations with high livability scores, robust infrastructure plans, and solid long-term equity growth potential.
              </p>
            </div>

            {/* Map exploration banner */}
            <div className="bg-[#0F172A] rounded-lg p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative border border-gray-850 shadow-sm">
              <div className="absolute top-0 right-0 transform translate-x-20 -translate-y-20 opacity-10">
                <Compass className="h-96 w-96 text-gold-200" />
              </div>
              <div className="relative z-10 max-w-xl">
                <span className="text-gold-400 text-xs uppercase tracking-wider font-semibold font-sans">Coordinates Search Enabled</span>
                <h3 className="font-serif text-2xl font-normal mt-2 text-white">Looking for regional custom parameters?</h3>
                <p className="text-gray-300 text-xs leading-relaxed mt-2.5 font-sans">
                  Filter listings directly using locations like Aspen Ridge, Coastal Bay, Metropolis Center, or Sunny Meadows inside our central property catalogs.
                </p>
              </div>
              <button
                onClick={() => setActiveTab && setActiveTab('properties')}
                className="relative z-10 font-sans text-xs font-bold uppercase tracking-wider bg-gold-500 text-white hover:bg-gold-600 leading-none px-6 py-3.5 rounded cursor-pointer transition whitespace-nowrap shadow-sm hover:shadow-md"
              >
                Launch Catalog Search
              </button>
            </div>

            {/* City Card Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {locationInfos.map((loc) => (
                <div 
                  key={loc.id}
                  className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-gold-500/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between shadow-sm"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                    <img 
                      src={loc.image} 
                      alt={loc.name} 
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <h4 className="font-serif text-white text-lg leading-tight tracking-wider font-normal">{loc.name}</h4>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-gray-500 text-xs font-sans leading-relaxed line-clamp-3 mb-4">
                        {loc.description}
                      </p>
                      
                      <div className="space-y-1 bg-gray-50 p-2.5 rounded border border-gray-100 text-xs mb-5">
                        <div className="flex justify-between text-gray-500">
                          <span>Avg Valuation</span>
                          <span className="font-bold text-[#1A1A1A]">{loc.avgPrice}</span>
                        </div>
                        <div className="flex justify-between text-gray-400 text-[11px]">
                          <span>Active Listings</span>
                          <span className="font-semibold text-gold-600">{loc.listingsCount} Properties</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectLocation && onSelectLocation(loc.name)}
                      className="w-full text-center py-2.5 text-xs font-sans font-semibold uppercase border border-gray-200 rounded hover:border-gold-500 hover:text-gold-600 transition cursor-pointer"
                    >
                      Browse This Region
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* 2. SELLERS / BROKERS VIEW */}
        {viewType === 'sellers' && (
          <div id="sellers-section" className="space-y-12 animate-in fade-in duration-300">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[10px] uppercase tracking-widest font-bold text-gold-600 font-display">Specialists Network</span>
              <h2 className="font-serif text-3xl md:text-4xl text-luxury-slate font-normal mt-2">
                Certified Legacy Representatives
              </h2>
              <p className="text-gray-500 text-xs mt-3 leading-relaxed">
                Connect directly with certified property advisors who understand transaction protocols, title clearance standards, and private escrow protection.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {sellers.map((seller) => (
                <div 
                  key={seller.id}
                  className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-md transition-all p-6 text-center flex flex-col justify-between shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="relative h-28 w-28 mx-auto rounded-full overflow-hidden border border-gold-300/40 p-0.5">
                      <img 
                        src={seller.image} 
                        alt={seller.name} 
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover rounded-full"
                      />
                    </div>

                    <div>
                      <div className="inline-flex items-center space-x-1.5 bg-gold-50 rounded px-2.5 py-0.5 text-[10px] font-bold text-gold-700 uppercase tracking-wider border border-gold-100">
                        <Award className="h-3 w-3" />
                        <span>Top Producer</span>
                      </div>
                      <h3 className="font-serif font-bold text-lg text-[#1A1A1A] mt-2">{seller.name}</h3>
                      <p className="text-xs text-gray-400 mt-1">CozyCorners Strategic Advisor</p>
                    </div>

                    {/* Stats metrics */}
                    <div className="grid grid-cols-3 gap-1 border-y border-gray-100 py-3 text-center my-4">
                      <div>
                        <span className="text-[9px] text-gray-400 uppercase font-semibold">User Rating</span>
                        <p className="text-xs font-bold text-gold-500 mt-1">★ {seller.rating}</p>
                      </div>
                      <div className="border-x border-gray-100">
                        <span className="text-[9px] text-gray-400 uppercase font-semibold">Active Exp</span>
                        <p className="text-xs font-bold text-[#1A1A1A] mt-1">{seller.experience}</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-400 uppercase font-semibold">Listed Properties</span>
                        <p className="text-xs font-bold text-[#1A1A1A] mt-1">{seller.propertiesCount} Listed</p>
                      </div>
                    </div>

                    <div className="text-xs text-left text-gray-500 bg-gray-50 p-3 rounded leading-relaxed border border-gray-100">
                      Specialized in premium client advice, direct contract auditing, and escrow tracking for both vacant land developments and luxury villas.
                    </div>
                  </div>

                  <div className="space-y-2 mt-6">
                    <div className="flex gap-2">
                      <a 
                        href={`tel:${seller.phone}`}
                        className="flex-1 text-center py-2.5 rounded text-xs font-semibold border border-gray-200 hover:border-gold-500 hover:text-gold-600 transition text-[#1A1A1A] inline-block cursor-pointer bg-white"
                      >
                        Call Now
                      </a>
                      <a 
                        href={`mailto:${seller.email}`}
                        className="flex-1 text-center py-2.5 rounded text-xs font-semibold border border-gray-200 hover:border-gold-500 hover:text-gold-600 transition text-[#1A1A1A] inline-block cursor-pointer bg-white"
                      >
                        Email broker
                      </a>
                    </div>
                    {onContactSeller && (
                      <button
                        onClick={() => onContactSeller(seller)}
                        className="w-full text-center py-2.5 bg-[#1A1A1A] hover:bg-gold-500 text-white rounded text-xs font-sans font-bold uppercase tracking-wider cursor-pointer transition-all"
                      >
                        Send Inquiry
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* 3. SERVICES SECTION VIEW */}
        {viewType === 'services' && (
          <div id="services-section" className="space-y-12 animate-in fade-in duration-300">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[10px] uppercase tracking-widest font-bold text-gold-600 font-display">Firm Capabilities</span>
              <h2 className="font-serif text-3xl md:text-4xl text-luxury-slate font-normal mt-2">
                Premium Real Estate System
              </h2>
              <p className="text-gray-500 text-xs mt-3 leading-relaxed">
                CozyCorners provides an exhaustive, safe portfolio of services designed to simplify transaction discovery, evaluate land holdings, and verify properties.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((serv) => (
                <div 
                  key={serv.id}
                  className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-gold-200/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="h-12 w-12 rounded-xl bg-gold-50 flex items-center justify-center">
                      {getServiceIcon(serv.iconName)}
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-base text-gray-900">{serv.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed mt-2">
                        {serv.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-gray-50 mt-5">
                    <button 
                      onClick={() => setActiveTab && setActiveTab('contact')}
                      className="text-xs text-gold-600 hover:text-gold-500 font-extrabold flex items-center space-x-1"
                    >
                      <span>Inquire About Service</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* 4. ABOUT COMPANY PAGE */}
        {viewType === 'about' && (
          <div id="about-section" className="space-y-16 animate-in fade-in duration-300">
            
            {/* Story Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-[10px] uppercase tracking-widest font-bold text-gold-600 font-display">Who We Are</span>
                <h2 className="font-serif text-3.5xl md:text-4xl text-luxury-slate font-normal mt-2 leading-tight">
                  Helping You Find Spaces That Feel Like Home
                </h2>
                <div className="h-1 w-16 bg-gold-400" />
                <p className="text-gray-600 text-xs leading-relaxed font-sans mt-4">
                  Founded with the simple conviction that searching for a home should be as serene to execute as living there. CozyCorners was built as an antidote to confusing platforms filled with unverified real estate listings, fake specifications, and delayed updates.
                </p>
                <p className="text-gray-500 text-xs leading-relaxed font-sans">
                  We are real estate specialists, technical analysts, and legal guardians. Every villa we handle, office room we lease, or vineyard land we transfer is carefully audited under rigorous legal standards to assure safety, direct pricing, and premium quality.
                </p>
              </div>

              {/* Styled side image container */}
              <div className="lg:col-span-7 relative">
                <div className="aspect-[16/10] overflow-hidden rounded-3xl bg-gray-50 border border-gray-100">
                  <img 
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80" 
                    alt="CozyCorners Story Room" 
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* floating badge */}
                <div className="absolute -bottom-5 -left-5 bg-white shadow-xl rounded-2xl p-4 border border-gold-200/20 max-w-[220px] hidden sm:block animate-pulse">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 bg-gold-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                    <div>
                      <p className="text-xs font-bold text-luxury-slate">Zero Compromise</p>
                      <p className="text-[10px] text-gray-400 font-sans mt-0.5">Title Deeds Guaranteed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission & Vision Bento Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-luxury-sand/50 rounded-2xl p-8 border border-gold-200/25 space-y-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600">Company Mission</span>
                <h3 className="font-serif text-xl font-bold text-luxury-slate">To simplify property discovery and connect people with spaces that match their dreams.</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-sans">
                  We bridge the gulf between elite real estate properties and transparent buyers. By eliminating redundant middlemen, automating historical zonation surveys, and offering instant verified access, we transform purchasing into an absolute delight.
                </p>
              </div>

              <div className="bg-luxury-slate text-white rounded-2xl p-8 border border-gold-500/10 space-y-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400">Company Vision</span>
                <h3 className="font-serif text-xl font-bold text-white">To become the most trusted destination for smart and transparent real estate solutions.</h3>
                <p className="text-gray-300 text-xs leading-relaxed font-sans">
                  We envision a world where anyone can invest safely across regions—whether purchasing a modern metropolitan skyloft or securing fertile agricultural grape vineyards—completely shielded from title defects, overvalued listing markups, or structural surprises.
                </p>
              </div>
            </div>

            {/* Testimonials Portfolio success stories */}
            <div className="space-y-12 pt-10">
              <div className="text-center max-w-2xl mx-auto">
                <span className="text-[10px] uppercase tracking-widest font-bold text-gold-600">Client Chronicles</span>
                <h3 className="font-serif text-2xl text-luxury-slate font-normal mt-2">Premium Success Stories</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((test) => (
                  <div 
                    key={test.id} 
                    className="bg-white rounded-2xl border border-gray-150 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex text-amber-500 mb-3 text-xs">
                        {Array.from({ length: test.rating }).map((_, i) => (
                          <span key={i}>★</span>
                        ))}
                      </div>
                      
                      <p className="text-gray-600 text-xs italic font-sans leading-relaxed mb-6">
                        "{test.comment}"
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 border-t border-gray-50 pt-4">
                      <img 
                        src={test.image} 
                        alt={test.clientName} 
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-luxury-slate">{test.clientName}</h4>
                        <p className="text-[10px] text-gray-400 font-sans mt-0.5">{test.role}</p>
                        <span className="text-[9px] bg-gold-50 text-gold-600 px-2 py-0.5 mt-1 block font-semibold rounded w-fit">
                          Purchased: {test.propertyPurchased.split(' ').slice(0, 3).join(' ')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
