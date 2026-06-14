import React from 'react';
import { ArrowRight, Compass, ShieldCheck, Heart, Users, MapPin, Sparkles } from 'lucide-react';
import { MENU_ITEMS, INTERIOR_SPACES } from '../data';

interface HeroSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function HeroSection({ setActiveTab }: HeroSectionProps) {
  // Grab standard signatures to highlight on home page
  const signatures = MENU_ITEMS.filter((item) => item.tags?.includes('Signature')).slice(0, 3);
  const coreInteriors = INTERIOR_SPACES.slice(0, 3);

  const valueCards = [
    {
      icon: ShieldCheck,
      title: 'Specialty Craft',
      desc: 'Expertly roasted micro-lot beans, pristine Slayer temperature-guided brewing, and seasonal pour-overs.',
      color: 'bg-brand-gold/10 text-brand-gold',
    },
    {
      icon: Heart,
      title: 'Restorative Silence',
      desc: 'Thoughtfully planned seating spaces designed for remote concentration, writing, and relaxed conversations.',
      color: 'bg-brand-forest/10 text-brand-forest-light',
    },
    {
      icon: Users,
      title: 'Shanghai Lifestyle',
      desc: 'A gorgeous, warm botanical sanctuary located in the historical heart of Shanghai’s iconic Huangpu lanes.',
      color: 'bg-brand-gold/15 text-brand-espresso-light',
    },
  ];

  return (
    <div id="homepage-content" className="animate-fade-in">
      
      {/* 1. HERO SECTION */}
      <section
        id="hero-banner"
        className="relative min-h-screen flex items-center justify-center bg-brand-forest overflow-hidden py-24"
      >
        {/* Ambient Dark Overlay over background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1600&auto=format&fit=crop"
            alt="Moss & Bean Atmospheric Interior Cover"
            className="w-full h-full object-cover opacity-35 object-center mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/85 to-brand-forest/40" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-brand-gold/30 bg-brand-gold/10 text-brand-gold text-xs tracking-widest uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Exquisite Brews • Quiet Solitude</span>
          </div>

          <h1 className="font-serif italic font-normal text-brand-beige leading-tight tracking-tight text-4xl sm:text-5xl md:text-6xl max-w-4xl mx-auto mb-6">
            A Calm Escape for <br className="hidden sm:inline" />
            <span className="font-display font-medium tracking-wide not-italic text-brand-cream block mt-2 text-5xl sm:text-6xl md:text-7xl">
              Coffee, Craft & Conversation
            </span>
          </h1>

          <p className="font-sans text-brand-beige/80 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10 font-light">
            Discover handcrafted espresso, delicate hand drips, and boutique pastries. A premium specialty café space designed for quiet focus and creative minds in Shanghai.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-primary-cta"
              onClick={() => setActiveTab('reservations')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-gold hover:bg-brand-gold-dark text-brand-forest font-display font-semibold text-xs tracking-widest uppercase shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              Reserve a Table
            </button>
            <button
              id="hero-secondary-cta"
              onClick={() => setActiveTab('menu')}
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-brand-gold text-brand-gold hover:bg-brand-gold/10 font-display font-medium text-xs tracking-widest uppercase transition-colors duration-300 cursor-pointer"
            >
              Explore Full Menu
            </button>
          </div>
        </div>

        {/* Subtle scroll hint */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50">
          <span className="font-mono text-[9px] uppercase tracking-widest text-brand-beige">Scroll to Discover</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-brand-gold to-transparent" />
        </div>
      </section>

      {/* 2. BRAND PROMISE SECTION */}
      <section id="brand-promise" className="py-20 bg-brand-cream border-b border-brand-beige/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-3">Our Core Philosophy</span>
            <h2 className="font-serif italic text-3xl sm:text-4xl text-brand-espresso">
              More than premium coffee. <br />
              <span className="font-display not-italic font-bold tracking-tight text-brand-forest block mt-1 uppercase text-2xl sm:text-3xl">A deliberate place to slow down.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valueCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="bg-brand-cream border border-brand-beige/50 rounded-2xl p-8 hover:shadow-md transition-all duration-300 flex flex-col items-start hover:border-brand-gold/40"
                >
                  <div className={`p-3.5 rounded-2xl ${card.color} mb-6`}>
                    <Icon className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <h3 className="font-display font-semibold tracking-wider text-sm uppercase text-brand-espresso mb-3">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/80 leading-relaxed font-light">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED SIGNATURE MENU SPOTLIGHT */}
      <section id="featured-menu" className="py-20 bg-brand-beige/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-end justify-between mb-12">
            <div>
              <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-2">Exquisite Selections</span>
              <h2 className="font-serif italic text-3xl text-brand-espresso block">
                Signature House Brews
              </h2>
            </div>
            <button
              onClick={() => setActiveTab('menu')}
              className="mt-4 sm:mt-0 flex items-center space-x-1.5 font-display text-xs tracking-widest text-brand-forest font-semibold uppercase hover:text-brand-gold transition-colors cursor-pointer"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {signatures.map((item) => (
              <div
                key={item.id}
                className="bg-brand-cream border border-brand-beige/60 rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 object-center"
                    referrerPolicy="no-referrer"
                  />
                  {item.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="absolute top-4 left-4 inline-block px-2.5 py-1 rounded bg-brand-forest/90 text-brand-gold text-[9px] tracking-widest uppercase font-semibold border border-brand-gold/30"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="absolute bottom-4 right-4 inline-block px-2.5 py-1 rounded-full bg-brand-cream/80 text-brand-forest text-xs tracking-mono font-bold font-mono">
                    ¥{item.price}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold tracking-wider text-sm text-brand-espresso uppercase mb-1">
                    {item.name}
                  </h3>
                  <p className="font-serif italic text-[11px] text-brand-gold font-medium mb-3">
                    {item.enName}
                  </p>
                  <p className="font-sans text-xs text-brand-espresso-light/80 leading-relaxed line-clamp-2 font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERIOR DESIGN & ATMOSPHERE */}
      <section id="atmosphere" className="py-20 bg-brand-cream border-t border-brand-beige/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-3">Designed Seating Spaces</span>
            <h2 className="font-serif italic text-3xl sm:text-4xl text-brand-espresso">
              For Work, Reading & Soft Conversation
            </h2>
            <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/75 leading-relaxed mt-4 font-light max-w-lg mx-auto">
              Our floor layouts are carefully curated into distinct micro-atmospheres matching your creative and intellectual pace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreInteriors.map((space) => (
              <div
                key={space.id}
                className="group relative h-[380px] rounded-2xl overflow-hidden shadow-sm"
              >
                {/* Image Cover */}
                <img
                  src={space.image}
                  alt={space.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent transition-opacity duration-300" />

                {/* Info Deck */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-brand-cream">
                  <div className="flex items-center space-x-1 mb-2 text-brand-gold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="font-mono text-[9px] uppercase tracking-widest">{space.capacity}</span>
                  </div>
                  <h3 className="font-display font-bold tracking-wider text-sm uppercase text-brand-cream mb-1">
                    {space.title}
                  </h3>
                  <p className="font-serif italic text-[10px] text-brand-gold/90 font-medium mb-3">
                    {space.enTitle}
                  </p>
                  <p className="font-sans text-[11px] text-brand-cream/80 leading-relaxed font-light max-w-xs block opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {space.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick CTA to reservations */}
          <div className="mt-14 text-center">
            <button
              onClick={() => setActiveTab('reservations')}
              className="inline-flex items-center space-x-2.5 px-7 py-3 rounded-full bg-brand-forest hover:bg-brand-forest-light text-brand-gold text-xs tracking-widest uppercase font-semibold cursor-pointer shadow transition-all duration-300"
            >
              <span>Explore Seating Options</span>
              <Compass className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. BRAND QUOTE / TESTIMONIAL PREVIEW */}
      <section id="home-testimonials" className="py-20 bg-brand-forest/95 text-brand-cream">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-8" />
          <p className="font-serif italic text-lg sm:text-2xl text-brand-beige leading-relaxed mb-6">
            “One of the best design-forward cafés in Shanghai for focus meetings, rich pour-overs, and thoughtful slow conversations.”
          </p>
          <span className="font-display text-[10px] tracking-widest uppercase text-brand-gold block font-medium">
            — LIFESTYLE JOURNAL SHANGHAI • 5-STAR REVIEW
          </span>
          <div className="mt-10 flex items-center justify-center space-x-4">
            <button
              onClick={() => setActiveTab('about')}
              className="text-xs uppercase tracking-widest text-brand-gold border-b border-brand-gold/30 pb-1 hover:border-brand-gold transition-all"
            >
              Read Our Coffee Philosophy
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
