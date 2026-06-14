import React, { useState, useEffect } from 'react';
import { Coffee, Menu as MenuIcon, X, Calendar, Compass } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', zhLabel: '首頁' },
    { id: 'menu', label: 'Artisan Menu', zhLabel: '经典餐单' },
    { id: 'about', label: 'About Moss', zhLabel: '品牌故事' },
    { id: 'gallery', label: 'Gallery', zhLabel: '美学空间' },
    { id: 'events', label: 'Private Events', zhLabel: '高端订制' },
    { id: 'location', label: 'Visit Us', zhLabel: '莅临探店' },
    { id: 'reservations', label: 'Dashboard', zhLabel: '预定管理' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${
        scrolled
          ? 'bg-brand-cream/90 backdrop-blur-md shadow-sm border-b border-brand-beige/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            id="nav-logo"
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2.5 group cursor-pointer"
          >
            <div className="w-9 h-9 sm:w-10 h-10 rounded-full bg-brand-forest flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:bg-brand-forest/90">
              <Coffee className="w-5 h-5 text-brand-gold stroke-[1.5]" />
            </div>
            <div className="text-left">
              <span className="font-display font-bold tracking-widest text-[#1a110d] text-base sm:text-lg block uppercase">
                Moss & Bean
              </span>
              <span className="font-sans text-[10px] tracking-widest text-brand-gold block uppercase font-medium">
                Café Shanghai
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1 font-sans text-xs tracking-widest uppercase font-medium cursor-pointer transition-colors duration-200 ${
                  activeTab === link.id
                    ? 'text-brand-forest font-semibold'
                    : 'text-brand-espresso/70 hover:text-brand-forest'
                }`}
              >
                <span>{link.label}</span>
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold rounded" />
                )}
              </button>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              id="header-cta-reserve"
              onClick={() => handleNavClick('reservations')}
              className="px-5 py-2.5 rounded-full border border-brand-gold text-brand-forest text-xs tracking-widest uppercase font-medium hover:bg-brand-gold/10 transition-colors duration-300 cursor-pointer"
            >
              Reserve Table
            </button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center lg:hidden space-x-3">
            <button
              onClick={() => handleNavClick('reservations')}
              className="p-2.5 rounded-full bg-brand-forest text-brand-gold hover:bg-brand-forest-light transition-all cursor-pointer"
              title="Reservations"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              id="mobile-nav-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2.5 rounded-full hover:bg-brand-beige/50 text-brand-espresso transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Popover Navigation */}
      {mobileOpen && (
        <div id="mobile-nav-menu" className="lg:hidden absolute top-full left-0 w-full bg-brand-cream border-b border-brand-beige/80 shadow-lg px-4 pt-4 pb-6 space-y-3 animate-fade-in">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-3 rounded-xl font-sans text-xs tracking-widest uppercase font-medium flex items-center justify-between ${
                activeTab === link.id
                  ? 'bg-brand-forest text-brand-gold'
                  : 'bg-brand-beige/20 text-brand-espresso/80 hover:bg-brand-beige/50'
              }`}
            >
              <span>{link.label}</span>
              <span className="text-[10px] text-brand-gold font-light">{link.zhLabel}</span>
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => handleNavClick('reservations')}
              className="w-full py-3.5 bg-brand-forest hover:bg-brand-forest-light text-brand-gold text-center font-display font-medium text-xs tracking-widest uppercase rounded-xl transition-colors cursor-pointer flex items-center justify-center space-x-2"
            >
              <Compass className="w-4 h-4 stroke-[1.5]" />
              <span>Book Table & Inquire</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
