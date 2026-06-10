import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Calendar } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavigate, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchAlert, setShowSearchAlert] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'About Us', id: 'about' },
    { label: 'Why Westfield', id: 'why-choose-us' },
    { label: 'Academics', id: 'academic-levels' },
    { label: 'News & Events', id: 'news' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact Us', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-stone-200 py-4 sm:py-5'
          : 'bg-white/95 border-b border-stone-150 py-6 sm:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo with clean burgundy temple crest */}
          <div
            id="header-logo"
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleLinkClick('home')}
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-full p-0.5 overflow-hidden bg-white border border-stone-200 shadow-sm group-hover:scale-105 transition-all duration-300">
              <img 
                src="https://res.cloudinary.com/dslngzls6/image/upload/v1781082514/132004419_102202405132822_8403330763087549655_n_rbwofu.jpg" 
                alt="Westfield International School Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-[17px] font-bold tracking-widest text-[#002D72] leading-none group-hover:text-amber-600 transition-colors uppercase">
                WESTFIELD
              </span>
              <span className="font-sans text-[9px] font-bold tracking-wider text-stone-600 uppercase mt-0.5">
                INTERNATIONAL SCHOOL
              </span>
              <span className="font-sans text-[8px] text-stone-400 tracking-wider">
                Klagon • Ghana
              </span>
            </div>
          </div>

          {/* Center: Desktop Navigation Links (Clean uppercase sans-serif with thin under-line indicator) */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-7">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-xs font-normal font-montserrat uppercase tracking-widest transition-all duration-350 hover:text-[#002D72] relative py-1 ${
                    isActive ? 'text-[#002D72]' : 'text-stone-700'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FDB913]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right actions: Search icon, Calendar icon, and minimal Apply trigger */}
          <div id="header-cta" className="hidden md:flex items-center space-x-5 text-stone-700">
            <button 
              onClick={() => {
                setShowSearchAlert(true);
                setTimeout(() => setShowSearchAlert(false), 3000);
              }}
              className="p-1.5 hover:text-[#002D72] transition-colors relative"
              title="Search Portal"
              aria-label="Search Portal"
            >
              <Search className="w-[18px] h-[18px]" />
              {showSearchAlert && (
                <span className="absolute -bottom-8 right-0 bg-stone-900 text-white font-sans text-[10px] py-1 px-2.5 rounded whitespace-nowrap animate-fadeIn">
                  Searching ready on scroll...
                </span>
              )}
            </button>
            
            <button
               onClick={() => handleLinkClick('contact')}
               className="bg-[#002D72]/90 hover:bg-[#FDB913] hover:text-[#002D72] text-white px-6 py-2.5 text-[11px] font-bold font-montserrat tracking-widest uppercase transition-all duration-300 border border-transparent shadow-[0_2px_10px_rgba(0,45,114,0.15)]"
             >
              Apply Online
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <div className="lg:hidden flex items-center space-x-3.5">
            <button
              onClick={() => handleLinkClick('contact')}
              className="bg-[#002D72] text-white px-3.5 py-1.5 text-[10px] font-bold tracking-widest uppercase"
            >
              Apply
            </button>
            <button
              id="mobile-menu-hamburger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-stone-800 hover:text-[#002D72] focus:outline-none p-1.5"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="lg:hidden bg-white border-t border-stone-200 shadow-md py-4 text-center flex flex-col space-y-1.5 animate-fadeIn"
        >
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`flex justify-between items-center px-6 py-3.5 text-xs font-semibold tracking-wider uppercase ${
                  isActive
                    ? 'text-[#002D72] bg-stone-50 border-r-4 border-[#002D72]'
                    : 'text-stone-700 hover:bg-[#002D72]/5'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#002D72]" />}
              </button>
            );
          })}
          <div className="px-6 pt-3">
            <button
              onClick={() => handleLinkClick('contact')}
              className="w-full bg-[#002D72] text-white py-3 font-semibold uppercase tracking-widest text-[11px] hover:bg-stone-900 transition-colors"
            >
              Apply Online Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
