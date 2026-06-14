import React from 'react';
import { Leaf, Award, Compass, Eye, Heart } from 'lucide-react';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Harlan Shen',
      role: 'Founder & Design director',
      zhRole: '创始人 / 设计总监',
      desc: 'Inspired by Japanese minimalism and Shanghaiese lane structure, Harlan created Moss & Bean as a design-forward sanctuary for creatives.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop', // Elegant portrait
    },
    {
      name: 'Yoyo Lin',
      role: 'Head Barista & Brewmaster',
      zhRole: '首席咖啡师 / 品控总监',
      desc: 'SCA-certified trainer with 9+ years calibrating single-origins and roasting micro-lot Geisha coffees across East Asia.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    },
    {
      name: 'Lucas Marc',
      role: 'Artisan Pastry Chef',
      zhRole: '法式甜点主厨',
      desc: 'Formally trained in Paris, Lucas merges authentic French lamination techniques with traditional Shanghai seasonal florals and fruits.',
      image: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?q=80&w=300&auto=format&fit=crop',
    }
  ];

  const pillarCards = [
    {
      icon: Leaf,
      title: 'Bean Sourcing',
      desc: 'We source directly from eco-conscious small estate farms in Yirgacheffe, Sidamo, and Huila, ensuring full transparency.',
    },
    {
      icon: Award,
      title: 'Precision Roasting',
      desc: 'Our beans are light roasted in micro-lots to lock in structural sugars, delicate jasmines, and citrus acidity profiles.',
    },
    {
      icon: Compass,
      title: 'Spatial Harmony',
      desc: 'Every furniture piece, acoustic filter, and warm 2700K dimmer was designed to foster flow and quiet deep focus.',
    }
  ];

  return (
    <section id="about-page" className="py-24 sm:py-28 bg-brand-cream/95 min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Intro Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          <div className="relative h-[320px] sm:h-[450px] rounded-3xl overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop"
              alt="Moss & Bean interior atmosphere"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            {/* Minimalist overlay */}
            <div className="absolute inset-0 bg-brand-forest/20 mix-blend-multiply" />
          </div>

          <div className="flex flex-col justify-center">
            <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-3">Our Core Origin Story</span>
            <h1 className="font-serif italic text-3xl sm:text-4xl lg:text-5xl text-brand-espresso mb-6 leading-tight">
              A Quiet Rhythm in <br />
              <span className="font-display not-italic font-bold tracking-tight text-brand-forest block mt-1 uppercase text-2xl sm:text-3xl">The Heart of Shanghai</span>
            </h1>
            <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/80 leading-relaxed font-light mb-4">
              Moss & Bean was conceptualized as a quiet physical haven for individuals pursuing remarkable accomplishments. In a city driven by the speed of Shanghai’s financial centers, we wanted to construct a space dedicated to stopping time.
            </p>
            <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/80 leading-relaxed font-light mb-6">
              Our name represents the pairing of organic botanical warmth (the comforting Moss) with precise technical execution (the roasted Coffee Bean). We hope every visitor finds deep flow, authentic coffee craft, and soft, warm light in our space.
            </p>
            <div className="inline-flex items-center space-x-2 text-brand-gold">
              <span className="w-8 h-[1px] bg-brand-gold" />
              <span className="font-display text-[9px] uppercase tracking-widest font-semibold text-brand-gold">Est. 2024 • Huangpu Lane</span>
            </div>
          </div>
        </div>

        {/* Pillars of Sourcing and Space Elements */}
        <div className="py-16 border-t border-b border-brand-beige/50 mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-2">Our Methodologies</span>
            <h2 className="font-serif italic text-2xl sm:text-3xl text-brand-espresso">The Pillars of Moss & Bean Sourcing</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {pillarCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="text-center md:text-left flex flex-col items-center md:items-start">
                  <div className="w-12 h-12 rounded-xl bg-brand-forest/5 flex items-center justify-center text-brand-forest mb-5 border border-brand-forest/15">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold tracking-wider text-xs sm:text-sm text-brand-espresso uppercase mb-2">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/75 leading-relaxed font-light">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Meet the Artisans (Team) */}
        <div id="team-section" className="mb-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-3">Dedicated Artisans</span>
            <h2 className="font-serif italic text-3xl text-brand-espresso mb-1">Meet Our Head Craftsmen</h2>
            <p className="font-sans text-xs text-brand-espresso-light/70 font-light mt-2 max-w-xs mx-auto">
              The designers, brewmasters, and pastry chefs executing our quality standards every single day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="bg-brand-cream border border-brand-beige/50 rounded-2xl overflow-hidden hover:shadow-sm hover:border-brand-gold/30 transition-all duration-300 flex flex-col items-center text-center p-6"
              >
                <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-2 border-brand-beige shadow-sm">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <h3 className="font-display font-semibold tracking-wider text-sm text-brand-espresso uppercase mb-1">
                  {member.name}
                </h3>
                <span className="font-sans text-[10px] uppercase tracking-widest text-brand-gold font-semibold mb-1">
                  {member.role}
                </span>
                <span className="font-sans text-[10px] text-brand-espresso-light/60 font-light mb-4 block">
                  {member.zhRole}
                </span>
                <p className="font-sans text-xs text-brand-espresso-light/75 leading-relaxed font-light">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
