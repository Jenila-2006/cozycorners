import React, { useState } from 'react';
import { Search, Heart, User, Menu, X, Landmark, Compass } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  savedCount: number;
  setShowSavedModal: (show: boolean) => void;
  compareCount: number;
  setShowCompareModal: (show: boolean) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  savedCount,
  setShowSavedModal,
  compareCount,
  setShowCompareModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'properties', label: 'Properties' },
    { id: 'locations', label: 'Locations' },
    { id: 'sellers', label: 'Sellers' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md transition-all duration-300 shadow-sm h-[70px] flex items-center">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <div 
          onClick={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }} 
          className="flex cursor-pointer items-center space-x-2 group shrink-0"
          id="header-logo"
        >
          <div className="w-8 h-8 bg-gold-500 flex items-center justify-center rotate-45 transition-transform duration-300 group-hover:scale-110 shrink-0">
            <div className="w-3 h-3 bg-white -rotate-45"></div>
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight text-[#1A1A1A] group-hover:text-gold-500 transition-colors duration-200">
            CozyCorners
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6" id="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                // Scroll to top of viewport
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`py-1 text-sm font-sans font-semibold tracking-wide transition-all duration-200 border-b-2 hover:text-[#1A1A1A] hover:border-gold-500 ${
                activeTab === item.id
                  ? 'text-gold-500 border-gold-500 font-bold'
                  : 'text-gray-500 border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Section Actions */}
        <div className="hidden sm:flex items-center space-x-3" id="header-right-actions">
          
          {/* Compare Button */}
          {compareCount > 0 && (
            <button
              onClick={() => setShowCompareModal(true)}
              className="relative flex h-10 items-center space-x-1.5 rounded-full bg-gold-50 px-3.5 text-xs font-medium text-gold-600 hover:bg-gold-100/70 transition-colors"
              title="Compare Properties"
            >
              <Compass className="h-4 w-4" />
              <span>Compare</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-white">
                {compareCount}
              </span>
            </button>
          )}

          {/* Saved Items Button */}
          <button
            onClick={() => setShowSavedModal(true)}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:border-gold-300 hover:text-gold-500 transition-all duration-200"
            title="Saved Properties"
            id="saved-properties-btn"
          >
            <Heart className="h-4 w-4 group-hover:fill-gold-500 group-hover:text-gold-500 transition-all" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-white ring-2 ring-white">
                {savedCount}
              </span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:border-gold-300 hover:text-gold-500 transition-all duration-200"
              id="profile-dropdown-btn"
            >
              <User className="h-4 w-4" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-gray-100 bg-white p-2 shadow-xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-1">
                <div className="px-3 py-2 border-b border-gray-50 mb-1">
                  <p className="text-xs text-gray-400 font-sans">Signed in as</p>
                  <p className="text-sm font-semibold text-luxury-slate font-sans truncate">jenilavoonna@gmail.com</p>
                </div>
                <button 
                  onClick={() => { setActiveTab('properties'); setProfileDropdownOpen(false); }}
                  className="w-full text-left px-3 py-2 text-xs font-medium text-gray-700 rounded-lg hover:bg-gold-50 hover:text-gold-600 transition"
                >
                  My Saved Searches
                </button>
                <button 
                  onClick={() => { setActiveTab('contact'); setProfileDropdownOpen(false); }}
                  className="w-full text-left px-3 py-2 text-xs font-medium text-gray-700 rounded-lg hover:bg-gold-50 hover:text-gold-600 transition"
                >
                  Schedule Requests
                </button>
                <div className="border-t border-gray-50 mt-1 pt-1">
                  <button 
                    onClick={() => setProfileDropdownOpen(false)}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-red-500 rounded-lg hover:bg-red-50 transition"
                  >
                    Guest Profile Mode
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* CTA Find Your Space */}
          <button
            onClick={() => {
              setActiveTab('properties');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="ml-2 bg-[#1A1A1A] text-white px-6 py-2.5 rounded-sm text-sm font-semibold hover:bg-gold-500 transition-all cursor-pointer"
            id="find-your-space-cta"
          >
            Find Your Space
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center space-x-2">
          {savedCount > 0 && (
            <button
              onClick={() => setShowSavedModal(true)}
              className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gold-50 text-gold-500"
            >
              <Heart className="h-4 w-4 fill-gold-500 text-gold-500" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[9px] font-bold text-white">
                {savedCount}
              </span>
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
            id="mobile-hamburger-btn"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white py-4 px-6 shadow-xl animate-in fade-in slide-in-from-top-3">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left py-2 px-3 text-base font-display font-medium rounded-lg ${
                  activeTab === item.id
                    ? 'text-gold-500 bg-gold-50'
                    : 'text-gray-600 hover:text-gold-500 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="border-t border-gray-100 pt-4 mt-2">
              <button
                onClick={() => {
                  setActiveTab('properties');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center font-display font-bold py-2.5 px-4 bg-luxury-slate font-medium text-white rounded-full hover:bg-gold-500 transition-colors"
              >
                Find Your Space
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
