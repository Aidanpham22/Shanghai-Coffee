import React, { useState } from 'react';
import { MapPin, Clock, Phone, QrCode, Train, Car, Compass, Navigation, Info, Users } from 'lucide-react';

export default function LocationPage() {
  const [activeHour, setActiveHour] = useState<number | null>(null);

  const hoursData = [
    { hour: '08:00', busyLevel: 35, desc: 'Quiet & Calm' },
    { hour: '10:00', busyLevel: 65, desc: 'Mid-Morning Rush' },
    { hour: '12:00', busyLevel: 90, desc: 'Lunch Seating Peak' },
    { hour: '14:00', busyLevel: 80, desc: 'Afternoon Remote Work Peak' },
    { hour: '16:00', busyLevel: 60, desc: 'Slow Tea Time' },
    { hour: '18:00', busyLevel: 45, desc: 'Sunset Desert Hour' },
    { hour: '20:00', busyLevel: 75, desc: 'Evening Cozy Fireplace Warmth' },
    { hour: '22:00', busyLevel: 15, desc: 'Closing Down' },
  ];

  const handleDirectionsClick = () => {
    // Open standard directions view
    window.open('https://map.baidu.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="location-page" className="py-24 sm:py-28 bg-brand-cream/95 min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-3">Visit us in Shanghai</span>
          <h1 className="font-serif italic text-4xl sm:text-5xl text-brand-espresso mb-4">
            Find Your Way to Moss
          </h1>
          <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/75 leading-relaxed font-light">
            Located within the historical red-brick lanes of Huangpu District, adjacent to the iconic Xintiandi fashion corridors.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Detailed Direction Info Panels (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Hour and Addressing details */}
            <div className="bg-brand-cream border border-brand-beige rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-brand-beige/50">
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 rounded-2xl bg-brand-forest/5 text-brand-forest border border-brand-forest/10 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-semibold tracking-wider uppercase text-brand-espresso mb-1">
                      Our Address
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-brand-espresso-light leading-relaxed font-light">
                      Block B, Lane 120, Shaoxing Road,<br />
                      Huangpu District, Shanghai, China
                    </p>
                    <p className="font-sans text-[11px] text-brand-espresso-light/60 font-medium mt-1">
                      上海市黄浦区绍兴路120弄B弄
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-3 rounded-2xl bg-brand-forest/5 text-brand-forest border border-brand-forest/10 mt-1">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-semibold tracking-wider uppercase text-brand-espresso mb-1">
                      Opening Hours
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-brand-espresso-light leading-relaxed font-medium">
                      Monday – Sunday
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-brand-gold font-semibold mt-0.5">
                      08:00 – 22:00
                    </p>
                    <p className="font-sans text-[11px] text-brand-espresso-light/60 font-light mt-1">
                      *Open on National Holidays
                    </p>
                  </div>
                </div>
              </div>

              {/* Metro and Parking Guides */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <Train className="w-5 h-5 text-brand-gold stroke-[1.5] mt-1 shrink-0" />
                  <div>
                    <h5 className="font-display text-[11px] font-bold tracking-wider uppercase text-brand-espresso mb-1">
                      Metro Access
                    </h5>
                    <p className="font-sans text-xs text-brand-espresso-light/80 leading-relaxed font-light">
                      Take Subway **Line 10** or **Line 13** to **Xintiandi Station**. Exit the turnstiles via **Exit 6**, then follow Shaoxing Road walking South-West for 5 minutes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Car className="w-5 h-5 text-brand-gold stroke-[1.5] mt-1 shrink-0" />
                  <div>
                    <h5 className="font-display text-[11px] font-bold tracking-wider uppercase text-brand-espresso mb-1">
                      Parking & Valet
                    </h5>
                    <p className="font-sans text-xs text-brand-espresso-light/80 leading-relaxed font-light">
                      Available at the Xintiandi underground lot (¥15/hour) or lane curbside valet service adjacent to Shaoxing Park.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* SEAT BUSINESS HOURLY VISUALIZER - Beautiful Custom SVG Bar Chart */}
            <div className="bg-brand-cream border border-brand-beige rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-brand-forest" />
                  <div>
                    <h4 className="font-display text-xs font-semibold tracking-wider uppercase text-brand-espresso">
                      Seat Occupancy Hourly Level
                    </h4>
                    <p className="font-sans text-[10px] text-brand-espresso-light/60 font-light mt-0.5">
                      Shanghai local time occupancy rate projection
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center space-x-1 px-2.5 py-1 rounded bg-brand-gold/10 text-brand-gold font-mono text-[9px] uppercase tracking-wider font-semibold border border-brand-gold/20">
                  Interactive Chart
                </div>
              </div>

              {/* Bar Visualizer Deck */}
              <div className="space-y-4 pt-2">
                <div className="flex items-end justify-between h-40 gap-1.5 xs:gap-2.5 border-b border-brand-beige/70 pb-2 px-1">
                  {hoursData.map((d, idx) => {
                    const isActive = activeHour === idx;
                    return (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col items-center group cursor-pointer"
                        onMouseEnter={() => setActiveHour(idx)}
                        onMouseLeave={() => setActiveHour(null)}
                      >
                        {/* Occupancy Bar */}
                        <div
                          className={`w-full rounded-t-lg transition-all duration-300 relative ${
                            isActive
                              ? 'bg-brand-forest'
                              : d.busyLevel > 80
                              ? 'bg-brand-gold'
                              : 'bg-brand-gold/35 group-hover:bg-brand-gold/65'
                          }`}
                          style={{ height: `${d.busyLevel}%` }}
                        >
                          {/* Hover Tooltip inside bar */}
                          {isActive && (
                            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-brand-forest text-brand-cream text-[9px] font-medium tracking-wider uppercase px-2 py-1 rounded shadow-md z-20 whitespace-nowrap border border-brand-gold/30">
                              {d.busyLevel}% Space Occupied
                            </div>
                          )}
                        </div>
                        {/* Label */}
                        <span className="font-mono text-[9px] text-brand-espresso-light/60 mt-2 font-medium">
                          {d.hour}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Legend & Tooltip feedback display */}
                <div className="flex items-center justify-between bg-brand-beige/25 p-3 rounded-xl border border-brand-beige/40">
                  <div className="flex items-center space-x-1.5">
                    <Info className="w-3.5 h-3.5 text-brand-gold" />
                    <span className="font-sans text-[11px] text-brand-espresso-light leading-relaxed">
                      {activeHour !== null ? (
                        <span>
                          Expected occupancy at **{hoursData[activeHour].hour}**:{' '}
                          <strong className="text-brand-forest font-semibold">
                            {hoursData[activeHour].desc} ({hoursData[activeHour].busyLevel}%)
                          </strong>
                        </span>
                      ) : (
                        <span>Hover over occupancy pillars above to scan busy hours.</span>
                      )}
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Map Image and Social WeChat Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Embedded maps or visual placeholder */}
            <div className="bg-brand-cream border border-brand-beige rounded-3xl overflow-hidden shadow-sm group">
              <div className="relative h-64 sm:h-72 bg-brand-beige/35">
                {/* Visual map rendering using stylized Unsplash map view */}
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop"
                  alt="Aesthetic map coordinate placeholder"
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Map Pins overlay effect */}
                <div className="absolute inset-0 bg-brand-forest/10 mix-blend-multiply" />
                
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-brand-forest text-brand-gold border-2 border-brand-gold flex items-center justify-center animate-bounce shadow-lg">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <span className="mt-2 bg-brand-forest text-brand-cream px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-semibold shadow-md whitespace-nowrap">
                    Moss & Bean Café
                  </span>
                </div>

                {/* Coordinates Label */}
                <span className="absolute bottom-4 left-4 inline-block px-2.5 py-1 rounded bg-brand-forest/90 text-[9px] tracking-mono font-mono text-brand-gold uppercase">
                  31.2157° N, 121.4646° E
                </span>
              </div>
              <div className="p-5 text-center bg-brand-cream border-t border-brand-beige/40">
                <button
                  onClick={handleDirectionsClick}
                  className="w-full py-3 rounded-full bg-brand-forest hover:bg-brand-forest-light text-brand-gold font-display font-medium text-xs tracking-widest uppercase cursor-pointer transition-colors flex items-center justify-center space-x-2 shadow-sm"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions in Baidu / Gaode</span>
                </button>
              </div>
            </div>

            {/* WeChat QR Scan Social Promo Box */}
            <div className="bg-brand-forest text-brand-cream rounded-3xl p-6 sm:p-8 border border-brand-gold/30 text-center space-y-6">
              <div className="space-y-2">
                <span className="font-sans text-[10px] tracking-widest text-brand-gold font-semibold uppercase block">
                  Connect on Socials
                </span>
                <h4 className="font-display font-bold tracking-wider text-sm uppercase text-brand-cream">
                  WeChat Official ID & Dianping
                </h4>
                <p className="font-sans text-xs text-brand-beige/70 leading-relaxed font-light max-w-xs mx-auto">
                  Scan to preview daily single-origin updates, holiday hours, local events, or dial directly:
                </p>
              </div>

              {/* QR Code Placeholder Graphic */}
              <div className="relative w-36 h-36 bg-brand-cream rounded-2xl mx-auto flex items-center justify-center p-3 border border-brand-gold/40 shadow-inner group">
                <QrCode className="w-full h-full text-brand-forest stroke-[1.25]" />
                <div className="absolute inset-0 bg-brand-forest/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl">
                  <span className="bg-brand-forest text-brand-gold px-2.5 py-1 rounded text-[8px] tracking-widest uppercase font-semibold border border-brand-gold/20">
                    ID: MossBeanSH
                  </span>
                </div>
              </div>

              <div className="border-t border-brand-beige/10 pt-5 space-y-2.5">
                <div className="flex items-center justify-center space-x-2 text-brand-gold">
                  <Phone className="w-3.5 h-3.5" />
                  <span className="font-mono text-xs font-semibold">+86 021-5460-XXXX</span>
                </div>
                <p className="font-sans text-[10px] text-brand-beige/60 font-light">
                  Need a brand pop-up quote? Contact us via email or phone.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
