import React from 'react';
import { Coffee, MapPin, Clock, Phone, Mail, Instagram } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#14211a] text-[#f5f2eb] border-t border-brand-gold/15 pt-16 pb-24 lg:pb-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer elements */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Brand Col (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center">
                <Coffee className="w-4.5 h-4.5 text-brand-forest" />
              </div>
              <span className="font-display font-bold tracking-widest text-[#faf9f6] uppercase text-sm sm:text-base">
                Moss & Bean Café
              </span>
            </div>
            <p className="font-sans text-xs text-[#faf9f6]/70 leading-relaxed font-light">
              Specialty Coffee, slow-roasted micro-lots, custom French laminations, and design-forward focused study rooms nestled in beautiful Shanghai lane steps.
            </p>
            <div className="flex items-center space-x-3 text-brand-gold pt-2">
              <a href="#" className="p-2 rounded-full bg-brand-forest-light border border-brand-gold/20 hover:bg-brand-gold hover:text-brand-forest transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-brand-forest-light border border-brand-gold/20 hover:bg-brand-gold hover:text-brand-forest transition-colors text-xs font-mono font-bold px-2.5 py-1">
                小红书
              </a>
              <a href="#" className="p-2 rounded-full bg-brand-forest-light border border-brand-gold/20 hover:bg-brand-gold hover:text-brand-forest transition-colors text-xs font-mono font-bold px-2.5 py-1">
                大宗点评
              </a>
            </div>
          </div>

          {/* Quicklinks Navigation (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-bold tracking-widest uppercase text-brand-gold">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 font-sans text-xs font-light text-[#faf9f6]/85">
              <li>
                <button onClick={() => handleLinkClick('home')} className="hover:text-brand-gold transition-colors hover:underline cursor-pointer">
                  Homepage Spotlight
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('menu')} className="hover:text-brand-gold transition-colors hover:underline cursor-pointer">
                  Artisan Coffee Menu
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('about')} className="hover:text-brand-gold transition-colors hover:underline cursor-pointer">
                  Coffee Sourcing Story
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('gallery')} className="hover:text-brand-gold transition-colors hover:underline cursor-pointer">
                  Aesthetic Gallery
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('events')} className="hover:text-brand-gold transition-colors hover:underline cursor-pointer">
                  Private Salon Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Location details (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="font-display text-xs font-bold tracking-widest uppercase text-brand-gold">
              Visit The Café
            </h4>
            <ul className="space-y-3 font-sans text-xs font-light text-[#faf9f6]/90">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>Block B, Lane 120, Shaoxing Road, Huangpu, Shanghai (Exit 6 Xintiandi Metro)</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block">Monday – Sunday</span>
                  <span className="text-brand-gold font-medium">08:00 – 22:00</span>
                </div>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span>+86 021-5460-XXXX</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <span>concierge@mossbean.sh</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom footer credit bar */}
        <div className="border-t border-brand-beige/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#faf9f6]/50 font-light space-y-3 sm:space-y-0 text-center sm:text-left">
          <p>© {currentYear} Moss & Bean Café Shanghai. All Rights Reserved. Designed for premium specialty coffee lovers.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-brand-gold underline">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold underline">Terms of Reservation</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
