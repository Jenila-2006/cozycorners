import React, { useState, useEffect } from 'react';
import { Property, Seller } from '../types';
import { sellers } from '../data';
import { 
  Building, MapPin, Bed, Bath, Maximize, Heart, RefreshCw, Sparkles, Filter, 
  ChevronDown, X, Phone, Mail, FileCheck, Compass, Info, MessageSquare
} from 'lucide-react';

interface PropertiesProps {
  properties: Property[];
  savedProperties: string[];
  toggleSaveProperty: (id: string) => void;
  comparedProperties: string[];
  toggleCompareProperty: (id: string) => void;
  onViewPropertyDetails: (property: Property) => void;
  initialFilters: { location: string; type: string; priceRange: string };
  onContactSeller: (seller: Seller, property: Property) => void;
}

export default function Properties({
  properties,
  savedProperties,
  toggleSaveProperty,
  comparedProperties,
  toggleCompareProperty,
  onViewPropertyDetails,
  initialFilters,
  onContactSeller
}: PropertiesProps) {
  // Filters state
  const [selectedType, setSelectedType] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedSizeUnit, setSelectedSizeUnit] = useState('All'); // Acres vs Sq Ft
  const [selectedBhk, setSelectedBhk] = useState('All');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  
  // Mobile drawer state
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Apply initial search filters from home component if any passed
  useEffect(() => {
    if (initialFilters.type && initialFilters.type !== 'All') {
      setSelectedType(initialFilters.type);
    }
    if (initialFilters.location) {
      setSelectedLocation(initialFilters.location);
    }
    if (initialFilters.priceRange && initialFilters.priceRange !== 'All') {
      const parts = initialFilters.priceRange.split('-');
      if (parts.length === 2) {
        setMinPrice(parts[0]);
        setMaxPrice(parts[1]);
      } else if (initialFilters.priceRange.endsWith('+')) {
        setMinPrice('5000000');
        setMaxPrice('');
      } else if (initialFilters.priceRange.startsWith('0-')) {
        setMinPrice('0');
        setMaxPrice('1000000');
      }
    }
  }, [initialFilters]);

  // Handle checking/unchecking amenities
  const handleAmenityCheck = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const resetFilters = () => {
    setSelectedType('All');
    setSelectedLocation('All');
    setMinPrice('');
    setMaxPrice('');
    setSelectedSizeUnit('All');
    setSelectedBhk('All');
    setSelectedAmenities([]);
    setSelectedStatus('All');
    setSortBy('Newest');
  };

  // List of all unique amenities to filter by
  const allAmenities = ['Swimming Pool', 'Smart Home System', 'Security', 'Furnished', 'Wine Cellar', 'Garden', 'Parking', 'Garage', 'Rooftop Lounge', 'Fitness Gym'];

  // List of locations available
  const availableLocations = ['Coastal Bay', 'Metropolis Center', 'Aspen Ridge', 'Sunny Meadows'];

  // Filter listings
  const filteredProperties = properties.filter(prop => {
    // 1. Property Type
    if (selectedType !== 'All' && prop.type !== selectedType) return false;
    
    // 2. Location (Checks location string matches location input or selected filter)
    if (selectedLocation !== 'All') {
      const match = prop.location.toLowerCase().includes(selectedLocation.toLowerCase());
      if (!match) return false;
    }

    // 3. Price Checks
    if (minPrice && prop.price < parseInt(minPrice)) return false;
    if (maxPrice && prop.price > parseInt(maxPrice)) return false;

    // 4. Land vs Buildings Size
    if (selectedSizeUnit === 'Land Only' && prop.type !== 'Land') return false;
    if (selectedSizeUnit === 'Buildings Only' && prop.type === 'Land') return false;

    // 5. BHK / Bedrooms size (converting to numeric logic)
    if (selectedBhk !== 'All') {
      if (selectedBhk === '1 BHK' && prop.bedrooms !== 1) return false;
      if (selectedBhk === '2 BHK' && prop.bedrooms !== 2) return false;
      if (selectedBhk === '3 BHK' && prop.bedrooms !== 3) return false;
      if (selectedBhk === 'Luxury' && (!prop.bedrooms || prop.bedrooms < 4)) return false;
    }

    // 6. Status Check
    if (selectedStatus !== 'All' && prop.status !== selectedStatus) return false;

    // 7. Amenities Checks (Must contain all selected amenities)
    for (const amenity of selectedAmenities) {
      if (!prop.amenities.includes(amenity)) return false;
    }

    return true;
  });

  // Sort listings
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (sortBy === 'Lowest Price') return a.price - b.price;
    if (sortBy === 'Highest Price') return b.price - a.price;
    if (sortBy === 'Newest') return b.yearBuilt - a.yearBuilt; // Use Year Built as proxy
    if (sortBy === 'Popular') return (a.featured ? 1 : 0) - (b.featured ? 1 : 0); // show featured first
    return 0;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div id="properties-view" className="bg-white min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Page Header */}
        <div className="text-center md:text-left mb-10">
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-luxury-slate tracking-tight">
            Discover Properties For Sale
          </h1>
          <p className="text-gray-500 text-sm mt-2 max-w-xl font-sans">
            Refine your preferences to match premium villas, modern high-rise apartments, spacious acreage, or custom commercial projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* LEFT COLUMN: Sidebar Filters (Desktop) */}
          <div className="hidden lg:block bg-white rounded-lg p-5 border border-gray-200 shadow-sm h-fit" id="desktop-filters">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <span className="flex items-center space-x-2 font-sans font-bold text-[#1A1A1A] text-base">
                <Filter className="h-4.5 w-4.5 text-gold-500" />
                <span>Filters</span>
              </span>
              <button 
                onClick={resetFilters}
                className="text-xs text-gold-500 hover:text-gold-600 font-semibold cursor-pointer flex items-center space-x-0.5"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Reset All</span>
              </button>
            </div>

            {/* Filter 1: Property Category */}
            <div className="mb-6">
              <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2.5">
                Property Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full text-xs font-sans p-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-gold-500"
              >
                <option value="All">All Types</option>
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Land">Land / Vineyard</option>
                <option value="Commercial">Commercial / Office</option>
              </select>
            </div>

            {/* Filter 2: Land vs Buildings Segment (User Intent Preference) */}
            <div className="mb-6">
              <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2.5">
                Preference Segment
              </label>
              <div className="grid grid-cols-1 gap-2">
                {['All', 'Buildings Only', 'Land Only'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSelectedSizeUnit(val)}
                    className={`text-left text-xs px-3 py-2 rounded border transition-all cursor-pointer ${
                      selectedSizeUnit === val 
                        ? 'border-gold-500 text-gold-600 bg-gold-50/40 font-semibold' 
                        : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter 3: City Region Locator */}
            <div className="mb-6 flex flex-col">
              <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2.5">
                Location Region
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full text-xs font-sans p-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-gold-500"
              >
                <option value="All">All Regions</option>
                {availableLocations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Filter 4: Budget Range */}
            <div className="mb-6">
              <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2">
                Price Budget Range
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min ($)"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-gold-500"
                />
                <input
                  type="number"
                  placeholder="Max ($)"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-gold-500"
                />
              </div>
            </div>

            {/* Filter 5: Bedrooms Configuration */}
            <div className="mb-6">
              <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2">
                Bedrooms (BHK)
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {['All', '1 BHK', '2 BHK', '3 BHK', 'Luxury'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSelectedBhk(val)}
                    className={`text-center text-xs py-1.5 rounded border transition cursor-pointer ${
                      selectedBhk === val 
                        ? 'border-gold-500 text-gold-600 bg-gold-50/40 font-bold' 
                        : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter 6: Status */}
            <div className="mb-6">
              <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2.5">
                Construction Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full text-xs font-sans p-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-gold-500"
              >
                <option value="All">All Status</option>
                <option value="Ready to Move">Ready to Move</option>
                <option value="Under Construction">Under Construction</option>
                <option value="New Listing">New Listing</option>
              </select>
            </div>

            {/* Filter 7: Amenities List */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2.5">
                Key Amenities
              </label>
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                {allAmenities.map((amenity) => (
                  <label key={amenity} className="flex items-center space-x-2 text-xs text-gray-600 cursor-pointer hover:text-gold-500 select-none">
                    <input
                      type="checkbox"
                      checked={selectedAmenities.includes(amenity)}
                      onChange={() => handleAmenityCheck(amenity)}
                      className="rounded border-gray-300 text-gold-500 focus:ring-gold-400 h-3.5 w-3.5"
                    />
                    <span>{amenity}</span>
                  </label>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Property Catalog Matrix */}
          <div className="lg:col-span-3">
            
            {/* Catalog Toolbar & Sorter */}
            <div className="flex flex-col sm:flex-row items-center justify-between bg-luxury-sand/40 border border-gold-200/10 p-4 rounded-xl gap-4 mb-6">
              <div className="text-xs text-gray-500 font-sans">
                Showing <span className="font-extrabold text-luxury-slate">{sortedProperties.length}</span> luxury listings matching your criteria
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setShowFiltersMobile(true)}
                  className="lg:hidden flex sm:hidden flex-1 items-center justify-center space-x-1.5 border border-gray-200 bg-white px-3 py-2 text-xs font-semibold rounded-lg text-gray-700"
                >
                  <Filter className="h-4 w-4" />
                  <span>Filters</span>
                </button>
                <button
                  onClick={() => setShowFiltersMobile(true)}
                  className="hidden sm:flex lg:hidden items-center justify-center space-x-1.5 border border-gray-200 bg-white px-4 py-2 text-xs font-semibold rounded-lg text-gray-700"
                >
                  <Filter className="h-4 w-4" />
                  <span>Configure Filters</span>
                </button>

                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 font-semibold whitespace-nowrap">Sort By</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-xs font-sans p-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 cursor-pointer"
                  >
                    <option value="Newest">Newest Listed</option>
                    <option value="Lowest Price">Lowest Price</option>
                    <option value="Highest Price">Highest Price</option>
                    <option value="Popular">Popular Listings</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Empty Listings State */}
            {sortedProperties.length === 0 && (
              <div className="text-center py-20 bg-luxury-cream border-2 border-dashed border-gray-200 rounded-3xl p-8 max-w-xl mx-auto">
                <Compass className="h-12 w-12 text-gold-400 mx-auto mb-4 animate-bounce" />
                <h3 className="font-serif text-lg font-bold text-luxury-slate">No Spaces Match This Criteria</h3>
                <p className="text-gray-500 text-xs mt-2 font-sans max-w-md mx-auto">
                  Our catalog is boutique and highly curated. Please loosen up price budgets, change location boundaries, or press Reset to view everything.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-6 text-xs font-display font-bold uppercase rounded-full bg-luxury-slate text-white hover:bg-gold-500 px-6 py-2.5 transition"
                >
                  Reset Active Filters
                </button>
              </div>
            )}

            {/* Property Matrix Grids */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="properties-grid">
              {sortedProperties.map((prop) => {
                const seller = sellers.find(s => s.id === prop.sellerId) || sellers[0];
                const isSaved = savedProperties.includes(prop.id);
                const isCompared = comparedProperties.includes(prop.id);

                return (
                  <div
                    key={prop.id}
                    className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-gold-500/30 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
                    id={`property-card-${prop.id}`}
                  >
                    {/* Top image panel */}
                    <div className="relative aspect-[3/2] overflow-hidden bg-gray-50">
                      <img
                        src={prop.image}
                        alt={prop.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />

                      {/* Header overlay panels */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        <span className={`text-[10px] font-semibold font-sans tracking-widest uppercase px-3 py-1 rounded text-white shadow-sm inline-block ${
                          prop.status === 'Ready to Move' 
                            ? 'bg-emerald-600/90' 
                            : prop.status === 'Under Construction' 
                            ? 'bg-amber-600/90' 
                            : 'bg-indigo-600/90'
                        }`}>
                          {prop.status}
                        </span>

                        {prop.featured && (
                          <span className="bg-gold-500/95 text-white text-[10px] uppercase font-sans font-semibold tracking-wider px-3 py-1 rounded flex items-center space-x-1 shadow-sm">
                            <Sparkles className="h-3 w-3" />
                            <span>Staff Pick</span>
                          </span>
                        )}
                      </div>

                      {/* Save Card Pin Button */}
                      <div className="absolute top-3 right-3 flex items-center space-x-2">
                        <button
                          onClick={() => toggleCompareProperty(prop.id)}
                          className={`flex h-8 w-8 items-center justify-center rounded-full shadow-md backdrop-blur-md transition-all duration-200 ${
                            isCompared 
                              ? 'bg-gold-500 text-white' 
                              : 'bg-white/90 text-gray-500 hover:bg-white hover:text-gold-500'
                          }`}
                          title={isCompared ? 'Added to compare' : 'Compare property'}
                        >
                          <Compass className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() => toggleSaveProperty(prop.id)}
                          className={`flex h-8 w-8 items-center justify-center rounded-full shadow-md backdrop-blur-md transition-all duration-200 ${
                            isSaved 
                              ? 'bg-red-50 text-red-500' 
                              : 'bg-white/90 text-gray-400 hover:bg-white hover:text-red-500'
                          }`}
                          title={isSaved ? 'Remove from saved' : 'Save property'}
                        >
                          <Heart className={`h-4 w-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                      </div>

                      {/* Floating bottom type / price */}
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex items-end justify-between text-white">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-gold-300 flex items-center space-x-1 bg-white/10 px-2 py-0.5 rounded backdrop-blur-sm">
                          <Building className="h-3.5 w-3.5" />
                          <span>{prop.type}</span>
                        </span>
                        <span className="text-xl font-display font-semibold tracking-wide text-white">
                          {formatPrice(prop.price)}
                        </span>
                      </div>
                    </div>

                    {/* Middle details panel */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Title click will also view details */}
                        <h3 
                          onClick={() => onViewPropertyDetails(prop)}
                          className="font-serif text-lg font-bold text-luxury-slate cursor-pointer hover:text-gold-500 transition-colors line-clamp-1 mb-2.5"
                        >
                          {prop.name}
                        </h3>

                        <div className="flex items-center space-x-1 text-gray-400 text-xs mb-4">
                          <MapPin className="h-3.5 w-3.5 text-gold-500 shrink-0" />
                          <span className="truncate">{prop.location}</span>
                        </div>

                        {/* Room characteristics bar */}
                        <div className="grid grid-cols-3 gap-2 bg-luxury-sand/30 rounded-xl p-3 border border-gold-200/10 text-center text-xs text-gray-600 mb-4">
                          <div className="flex flex-col items-center">
                            <span className="text-gray-400 text-[10px] uppercase font-semibold">Area</span>
                            <span className="flex items-center text-luxury-slate font-bold mt-0.5 whitespace-nowrap">
                              <Maximize className="h-3.5 w-3.5 text-gold-500 mr-1 shrink-0" />
                              {prop.area}
                            </span>
                          </div>

                          <div className="flex flex-col items-center border-x border-gold-200/20">
                            <span className="text-gray-400 text-[10px] uppercase font-semibold">Beds</span>
                            <span className="flex items-center text-luxury-slate font-bold mt-0.5">
                              <Bed className="h-3.5 w-3.5 text-gold-500 mr-1 shrink-0" />
                              {prop.bedrooms !== null ? `${prop.bedrooms} BHK` : 'N/A'}
                            </span>
                          </div>

                          <div className="flex flex-col items-center">
                            <span className="text-gray-400 text-[10px] uppercase font-semibold">Baths</span>
                            <span className="flex items-center text-luxury-slate font-bold mt-0.5">
                              <Bath className="h-3.5 w-3.5 text-gold-500 mr-1 shrink-0" />
                              {prop.bathrooms !== null ? `${prop.bathrooms} Bath` : 'N/A'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Card Action footer / connecting to sellers */}
                      <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2 mt-auto">
                        
                        {/* Seller capsule */}
                        <div className="flex items-center space-x-2 shrink-0">
                          <img
                            src={seller.image}
                            alt={seller.name}
                            referrerPolicy="no-referrer"
                            className="h-8.5 w-8.5 rounded-full object-cover ring-1 ring-gold-200"
                          />
                          <div className="flex flex-col">
                            <span className="text-[10px] font-sans text-gray-400 leading-none">Broker</span>
                            <span className="text-xs font-bold text-luxury-slate mt-0.5 leading-none">{seller.name}</span>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center space-x-1.5">
                          {/* Seller direct contact triggers inquiry state */}
                          <button
                            onClick={() => onContactSeller(seller, prop)}
                            className="flex h-9 w-9 items-center justify-center rounded border border-gray-200 text-gray-500 hover:text-gold-500 hover:border-gold-400 transition-colors cursor-pointer animate-none"
                            title="Message Broker"
                          >
                            <MessageSquare className="h-4 w-4" />
                          </button>

                          <button
                            onClick={() => onViewPropertyDetails(prop)}
                            className="px-4 py-2 rounded-sm bg-[#1A1A1A] hover:bg-gold-500 text-white font-sans text-xs font-semibold transition-all cursor-pointer"
                          >
                            View Details
                          </button>
                        </div>

                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>

      {/* MOBILE FULL FILTERS DRAWER */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 overflow-hidden flex" id="mobile-filter-drawer">
          <div className="absolute inset-0 bg-black/60 transition-opacity" onClick={() => setShowFiltersMobile(false)} />
          
          <div className="relative ml-auto max-w-sm w-full bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-luxury-sand/30">
              <span className="font-display font-bold text-luxury-slate text-base flex items-center space-x-1.5">
                <Filter className="h-4 w-4 text-gold-500" />
                <span>Smart Filters</span>
              </span>
              <button 
                onClick={() => setShowFiltersMobile(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              
              {/* Type filter */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2">
                  Property Type
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-gray-200 bg-white"
                >
                  <option value="All">All Types</option>
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="House">House</option>
                  <option value="Land">Land / Vineyard</option>
                  <option value="Commercial">Commercial / Office</option>
                </select>
              </div>

              {/* Preference filter */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2">
                  Preference Segment
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['All', 'Buildings Only', 'Land Only'].map((val) => (
                    <button
                      key={val}
                      onClick={() => setSelectedSizeUnit(val)}
                      className={`text-center text-[10px] font-bold py-1.5 rounded-lg border transition ${
                        selectedSizeUnit === val 
                          ? 'border-gold-300 text-gold-600 bg-gold-50' 
                          : 'border-gray-200 bg-white text-gray-500'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location filter */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2">
                  Location Region
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-gray-200 bg-white"
                >
                  <option value="All">All Regions</option>
                  {availableLocations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Price range */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2">
                  Price Budget Range
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-gray-200 bg-white"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-gray-200 bg-white"
                  />
                </div>
              </div>

              {/* BHK filter */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2">
                  Bedrooms Allocation
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {['All', '1 BHK', '2 BHK', '3 BHK', 'Luxury'].map((val) => (
                    <button
                      key={val}
                      onClick={() => setSelectedBhk(val)}
                      className={`text-center text-[11px] py-1.5 rounded-lg border transition ${
                        selectedBhk === val 
                          ? 'border-gold-300 text-gold-600 bg-gold-50 font-bold' 
                          : 'border-gray-200 bg-white text-gray-500'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amenities checkboxes */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-luxury-slate font-display block mb-2">
                  Key Amenities Included
                </label>
                <div className="grid grid-cols-2 gap-2.5 max-h-[140px] overflow-y-auto">
                  {allAmenities.map((amenity) => (
                    <label key={amenity} className="flex items-center space-x-2 text-[11px] text-gray-600 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={selectedAmenities.includes(amenity)}
                        onChange={() => handleAmenityCheck(amenity)}
                        className="rounded border-gray-300 text-gold-500 focus:ring-gold-400 h-3.5 w-3.5"
                      />
                      <span className="truncate">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>

            <div className="p-5 border-t border-gray-100 bg-luxury-cream grid grid-cols-2 gap-3">
              <button
                onClick={resetFilters}
                className="w-full text-center text-xs font-display font-bold uppercase py-3 border border-gray-200 rounded-lg text-gray-500 bg-white hover:bg-gray-50"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowFiltersMobile(false)}
                className="w-full text-center text-xs font-display font-bold uppercase py-3 rounded-lg bg-gold-500 text-white hover:bg-gold-600"
              >
                Apply ({sortedProperties.length})
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
