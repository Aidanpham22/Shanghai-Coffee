import React, { useState, useMemo } from 'react';
import { Sparkles, Eye, X, ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';

interface GalleryPageProps {
  onReserve: () => void;
}

export default function GalleryPage({ onReserve }: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'coffee' | 'pastries' | 'interior' | 'events'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = [
    { id: 'all', label: 'All Media', zhLabel: '完整视觉' },
    { id: 'coffee', label: 'Coffee Sips', zhLabel: '精细萃取' },
    { id: 'pastries', label: 'Artisan Baking', zhLabel: '法式面点' },
    { id: 'interior', label: 'The Spaces', zhLabel: '陈设美学' },
    { id: 'events', label: 'Gatherings', zhLabel: '高端沙龙' },
  ];

  const filteredMedia = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredMedia.length - 1 : prev! - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredMedia.length - 1 ? 0 : prev! + 1));
  };

  return (
    <section id="gallery-page" className="py-24 sm:py-28 bg-brand-cream min-h-screen animate-fade-in col-span-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-3 animate-pulse">Our Visual Philosophy</span>
          <h1 className="font-serif italic text-4xl sm:text-5xl text-brand-espresso mb-4">
            The Moss & Bean Aesthetic
          </h1>
          <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/75 leading-relaxed font-light font-sans">
            A visual curation of our daily extraction standards, artisan pastry laminations, warm lighting layouts, and small gathering setups.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex justify-center flex-wrap gap-2 sm:gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => {
                setActiveFilter(filter.id as any);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs tracking-widest uppercase font-medium transition-all inline-flex items-center space-x-2 cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-brand-forest text-brand-gold font-semibold'
                  : 'bg-brand-beige/25 text-brand-espresso/70 hover:bg-brand-beige/50'
              }`}
            >
              <span>{filter.label}</span>
              <span className="text-[9px] opacity-70 font-light">{filter.zhLabel}</span>
            </button>
          ))}
        </div>

        {/* Gallery Image Grid with interactive zoom overlay handlers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMedia.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-zoom-in border border-brand-beige/50 bg-brand-beige/15 shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Image asset */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 object-center"
                referrerPolicy="no-referrer"
              />

              {/* Dark Hover overlay layer */}
              <div className="absolute inset-0 bg-brand-forest/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />

              {/* Static overlay bottom text */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 p-4 text-cream text-left">
                <div className="flex items-center justify-between text-brand-gold">
                  <span className="font-mono text-[9px] uppercase tracking-widest bg-brand-forest/65 px-2 py-0.5 rounded border border-brand-gold/20">
                    {item.tag}
                  </span>
                  <Eye className="w-3.5 h-3.5 stroke-[1.5] text-brand-cream/80 opacity-0 group-hover:opacity-100 transition-all" />
                </div>
                <h4 className="font-display font-semibold text-xs text-brand-cream mt-2 tracking-wide uppercase line-clamp-1">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Slideshow Overlay Modal */}
        {lightboxIndex !== null && (
          <div
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-brand-forest/95 flex items-center justify-center p-4 animate-fade-in"
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-brand-cream/10 text-brand-cream hover:bg-brand-cream/20 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Slider items container */}
            <div className="relative max-w-4xl max-h-[80vh] w-full flex items-center justify-center">
              
              {/* Previous button */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:left-4 z-10 p-2.5 rounded-full bg-brand-cream/10 text-brand-cream hover:bg-brand-cream/20 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div
                className="relative bg-brand-cream rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-w-3xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Media frame */}
                <div className="h-64 sm:h-96 md:w-3/5 bg-brand-beige">
                  <img
                    src={filteredMedia[lightboxIndex].image}
                    alt={filteredMedia[lightboxIndex].title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Information deck */}
                <div className="p-6 md:p-8 md:w-2/5 flex flex-col justify-between bg-brand-cream text-[#2a1b14]">
                  <div className="space-y-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-brand-gold font-bold px-2 py-1 rounded bg-brand-forest text-brand-cream">
                      {filteredMedia[lightboxIndex].category} • {filteredMedia[lightboxIndex].tag}
                    </span>
                    <h3 className="font-serif italic text-2xl text-brand-espresso mb-1">
                      {filteredMedia[lightboxIndex].title}
                    </h3>
                    <p className="font-sans text-xs text-brand-espresso-light/70 leading-relaxed font-light">
                      Capture of real, high-quality, craft coffee moments. Sourced daily in local Shanghai. Designed with extreme visual aesthetic.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-brand-beige/50 text-left">
                    <button
                      onClick={() => {
                        setLightboxIndex(null);
                        onReserve();
                      }}
                      className="w-full py-2.5 bg-brand-forest hover:bg-brand-forest-light text-brand-gold text-center font-display font-medium text-[10px] tracking-widest uppercase rounded-lg transition-colors cursor-pointer"
                    >
                      Book Table Space
                    </button>
                  </div>
                </div>

              </div>

              {/* Next button */}
              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-4 z-10 p-2.5 rounded-full bg-brand-cream/10 text-brand-cream hover:bg-brand-cream/20 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

            </div>
          </div>
        )}

        {/* Gallery bottom footer */}
        <div className="mt-20 text-center">
          <div className="bg-brand-beige/20 border border-brand-beige/50 rounded-3xl p-8 max-w-2xl mx-auto space-y-4">
            <Bookmark className="w-8 h-8 text-brand-gold mx-auto" />
            <h3 className="font-serif italic text-2xl text-[#2a1b14]">Love the atmosphere of our space?</h3>
            <p className="font-sans text-xs text-brand-espresso-light/75 leading-relaxed max-w-sm mx-auto font-light">
              Secure your sunlit garden terrace seating or quiet reading lounge chair online and escape Shanghai’s bustling rhythm.
            </p>
            <div className="pt-2">
              <button
                onClick={onReserve}
                className="px-8 py-3.5 rounded-full bg-brand-forest hover:bg-[#1b2f23] text-brand-gold font-display font-medium text-xs tracking-widest uppercase cursor-pointer transition-colors shadow-sm"
              >
                Reserve a Table Today
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
