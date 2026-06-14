import React from 'react';
import { BookOpen, Calendar, MapPin } from 'lucide-react';

interface StickyMobileCTAProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function StickyMobileCTA({ activeTab, setActiveTab }: StickyMobileCTAProps) {
  const handleAction = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      id="mobile-sticky-cta"
      className="lg:hidden fixed bottom-4 left-4 right-4 z-40 bg-zinc-950/90 backdrop-blur-md rounded-2xl py-3 px-4 flex items-center justify-around shadow-xl border border-white/10 text-white animate-scale-up"
    >
      {/* Category 1: Tap Menu */}
      <button
        onClick={() => handleAction('menu')}
        className={`flex flex-col items-center space-y-1 py-1 px-3 rounded-xl transition-all ${
          activeTab === 'menu' ? 'text-brand-gold bg-white/5' : 'text-zinc-400 hover:text-white'
        }`}
      >
        <BookOpen className="w-4.5 h-4.5" />
        <span className="font-sans text-[9px] uppercase tracking-widest font-medium">Menu</span>
      </button>

      {/* Category 2: Tap Reserve (Primary action Highlight) */}
      <button
        onClick={() => handleAction('reservations')}
        className="flex flex-col items-center space-y-1 py-2 px-5 bg-brand-gold text-brand-forest rounded-xl transition-all hover:bg-brand-gold-dark shadow-sm shrink-0"
      >
        <Calendar className="w-5 h-5 stroke-[2]" />
        <span className="font-sans text-[10px] uppercase tracking-widest font-bold">Reserve</span>
      </button>

      {/* Category 3: Tap Directions */}
      <button
        onClick={() => handleAction('location')}
        className={`flex flex-col items-center space-y-1 py-1 px-3 rounded-xl transition-all ${
          activeTab === 'location' ? 'text-brand-gold bg-white/5' : 'text-zinc-400 hover:text-white'
        }`}
      >
        <MapPin className="w-4.5 h-4.5" />
        <span className="font-sans text-[9px] uppercase tracking-widest font-medium">Map</span>
      </button>
    </div>
  );
}
