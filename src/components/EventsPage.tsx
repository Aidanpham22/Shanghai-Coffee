import React, { useState } from 'react';
import { Sparkles, Calendar, Users, DollarSign, Mail, CheckCircle, ArrowRight } from 'lucide-react';
import { EVENT_TYPES } from '../data';
import { EventInquiry } from '../types';

interface EventsPageProps {
  onAddInquiry: (inquiry: EventInquiry) => void;
  setActiveTab: (tab: string) => void;
}

export default function EventsPage({ onAddInquiry, setActiveTab }: EventsPageProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0].id);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(15);
  const [budget, setBudget] = useState('¥5,000 - ¥10,000');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const eventPackages = [
    {
      title: 'Guided Specialty Cupping',
      zhTitle: '咖啡感官杯测沙龙',
      desc: 'Hosted by Head Barista Yoyo Lin. Custom sensory evaluation flight of 5 rare Geisha micro-lots and fermentation experiments.',
      capacity: '6 – 12 guests',
      price: 'From ¥380 / guest',
      image: 'https://images.unsplash.com/photo-1511520778007-07937e31be01?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Brand Pop-Up & Salon Venue',
      zhTitle: '品牌联名 / 艺术发布',
      desc: 'Transform our minimalist concrete and timber showroom. Ideal for sustainable fashion launches, design releases, or VIP previews.',
      capacity: 'Up to 45 guests',
      price: 'Custom hourly lease options',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Private Social Gathering',
      zhTitle: '私人密友派对及茶歇',
      desc: 'Exclusive booking of the Garden Terrace with custom French catering boards designed by our Chef Lucas and ambient candle-light lanterns.',
      capacity: '15 – 30 guests',
      price: 'From ¥4,500 total lease',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop',
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contact || !date) return;

    const newInquiry: EventInquiry = {
      id: 'inq-' + Math.random().toString(36).substr(2, 9),
      name,
      company: company || undefined,
      contact,
      eventType: EVENT_TYPES.find(t => t.id === eventType)?.label || eventType,
      date,
      guests: Number(guests),
      budgetRange: budget,
      message,
      timestamp: new Date().toLocaleDateString('zh-CN'),
      status: 'received'
    };

    onAddInquiry(newInquiry);
    setSuccess(true);
    
    // Reset standard form
    setName('');
    setCompany('');
    setContact('');
    setDate('');
    setGuests(15);
    setMessage('');

    setTimeout(() => {
      setSuccess(false);
      setActiveTab('reservations'); // Redirect them to dashboard to track their inquiry!
    }, 4500);
  };

  return (
    <section id="events-page" className="py-24 sm:py-28 bg-brand-cream min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-3 animate-pulse">Exquisite Venues</span>
          <h1 className="font-serif italic text-4xl sm:text-5xl text-brand-espresso mb-4">
            Host Your Event With Moss
          </h1>
          <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/75 leading-relaxed font-light">
            We partner with creative communities, designer brands, and modern businesses to shape unforgettable high-contrast sensory experiences.
          </p>
        </div>

        {/* Event Packages List Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {eventPackages.map((pkg, idx) => (
            <div
              key={idx}
              className="bg-brand-cream border border-brand-beige/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-brand-gold/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="h-56 relative overflow-hidden bg-brand-beige/20">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-brand-gold">
                      {pkg.price}
                    </span>
                    <span className="font-mono text-[9px] tracking-widest uppercase text-brand-espresso-light/60 font-medium">
                      {pkg.capacity}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold tracking-wider text-sm text-brand-espresso uppercase">
                    {pkg.title}
                  </h3>
                  <p className="font-serif italic text-[11px] text-brand-gold font-medium">
                    {pkg.zhTitle}
                  </p>
                  <p className="font-sans text-xs text-brand-espresso-light/75 leading-relaxed font-light">
                    {pkg.desc}
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <a
                  href="#inquiry-form"
                  className="w-full py-2.5 rounded-lg border border-brand-gold/40 text-brand-forest hover:bg-brand-gold/15 text-center font-display font-medium text-[10px] tracking-widest uppercase transition-colors duration-300 cursor-pointer block"
                >
                  Configure This Package
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Inquiry Form Core and Guidelines Container */}
        <div id="inquiry-form" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-brand-beige/20 border border-brand-beige/50 rounded-3xl p-6 sm:p-10">
          
          {/* Instructions Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-brand-forest/5 text-brand-forest font-mono text-[9px] uppercase tracking-wider font-semibold border border-brand-forest/10">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Event Booking Rules</span>
            </div>

            <h3 className="font-serif italic text-2xl text-brand-espresso leading-tight">
              Bespoke Spaces Built For High-Value Conversions
            </h3>

            <p className="font-sans text-xs text-brand-espresso-light/75 leading-relaxed font-light">
              Moss & Bean offers exclusive, high-end leases covering audio configurations, specialty coffee catering bars, curated dessert lists, and custom botanical decors.
            </p>

            <ul className="space-y-4 pt-4">
              <li className="flex items-start space-x-3">
                <span className="w-5 h-5 rounded-full bg-brand-forest/5 text-brand-gold text-xs flex items-center justify-center font-mono font-bold shrink-0">1</span>
                <div>
                  <h5 className="font-display text-[11px] font-semibold uppercase text-brand-espresso">Flexible Timings</h5>
                  <p className="font-sans text-xs text-brand-espresso-light/70 font-light">Fully reserve mornings (08:00 - 12:00) or high-end evenings (18:00 - 22:00).</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-5 h-5 rounded-full bg-brand-forest/5 text-brand-gold text-xs flex items-center justify-center font-mono font-bold shrink-0">2</span>
                <div>
                  <h5 className="font-display text-[11px] font-semibold uppercase text-brand-espresso">Slayer Brew Service</h5>
                  <p className="font-sans text-xs text-brand-espresso-light/70 font-light">Professional baristas providing custom cup flights, microfoams, and herbal mocktails.</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-5 h-5 rounded-full bg-brand-forest/5 text-brand-gold text-xs flex items-center justify-center font-mono font-bold shrink-0">3</span>
                <div>
                  <h5 className="font-display text-[11px] font-semibold uppercase text-brand-espresso">Botanical Architecture</h5>
                  <p className="font-sans text-xs text-brand-espresso-light/70 font-light">Lush green moss framing, custom concrete, warm lighting layers, and soft jazz ambient music.</p>
                </div>
              </li>
            </ul>

          </div>

          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7 bg-brand-cream border border-brand-beige rounded-2xl p-6 sm:p-8 shadow-sm">
            
            {success ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle className="w-14 h-14 text-green-600 mx-auto stroke-[1.5] animate-scale-up" />
                <h4 className="font-display text-base font-semibold uppercase tracking-widest text-brand-forest">Inquiry Filed Successfully</h4>
                <p className="font-sans text-xs text-brand-espresso-light/70 leading-relaxed max-w-sm mx-auto font-light">
                  Your event design proposal is now logged inside your **Dashboard tab**. Yoyo Lin will reach out on WeChat within 12 business hours. Redirecting there now...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Liam Zhang"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans placeholder-brand-espresso/30 focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  {/* Company/Group */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Company / Group name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Shanghai Creatives Club"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans placeholder-brand-espresso/30 focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Contact WhatsApp/WeChat */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Phone / WeChat ID *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. +86 138-XXXX-XXXX"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans placeholder-brand-espresso/30 focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  {/* Date selection */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Proposed Event Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans text-brand-espresso focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Event Type */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Collaborative Event Theme
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans text-brand-espresso focus:outline-none focus:border-brand-gold"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.enLabel} ({type.id})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Guest count */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Estimated Guests ({guests})
                    </label>
                    <input
                      type="range"
                      min="5"
                      max="60"
                      step="5"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full mt-2.5 accent-brand-gold cursor-pointer"
                    />
                  </div>
                </div>

                {/* Budget range */}
                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                    Event Budget Target Range
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['¥3,000 - ¥5,000', '¥5,000 - ¥10,000', '¥10,000+'].map((range) => (
                      <button
                        key={range}
                        type="button"
                        onClick={() => setBudget(range)}
                        className={`py-2 rounded-xl text-[10px] font-sans tracking-wide border transition-all ${
                          budget === range
                            ? 'bg-brand-forest text-brand-gold border-brand-gold'
                            : 'bg-brand-cream border-brand-beige text-brand-espresso/80 hover:bg-brand-beige/20'
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Event Message */}
                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                    Vision & Branding Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your brand aesthetic, catering preferences, or coffee cupping desires..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans placeholder-brand-espresso/30 focus:outline-none focus:border-brand-gold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-brand-forest hover:bg-brand-forest-light text-brand-gold text-center font-display font-medium text-xs tracking-widest uppercase rounded-xl transition-colors cursor-pointer flex items-center justify-center space-x-2 shadow"
                >
                  <Mail className="w-4 h-4" />
                  <span>Submit Event Inquiry Quote</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
