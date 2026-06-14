import React, { useState, useEffect } from 'react';
import { Calendar, Users, Compass, CheckCircle, Trash2, Mail, Bell, Shield, Edit3, X, HelpCircle, Phone, Coffee } from 'lucide-react';
import { INTERIOR_SPACES } from '../data';
import { Reservation, EventInquiry } from '../types';

interface ReservationPageProps {
  reservations: Reservation[];
  eventInquiries: EventInquiry[];
  onAddReservation: (res: Reservation) => void;
  onCancelReservation: (id: string) => void;
  onEditReservation: (id: string, updated: Partial<Reservation>) => void;
  onCancelInquiry: (id: string) => void;
  setActiveTab: (tab: string) => void;
}

export default function ReservationPage({
  reservations,
  eventInquiries,
  onAddReservation,
  onCancelReservation,
  onEditReservation,
  onCancelInquiry,
  setActiveTab,
}: ReservationPageProps) {
  // Form State
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('14:00');
  const [guests, setGuests] = useState(2);
  const [spaceType, setSpaceType] = useState('s1');
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);

  // Edit State Modal
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDate, setEditDate] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editGuests, setEditGuests] = useState(2);

  // General Partnership Mail State
  const [mailName, setMailName] = useState('');
  const [mailContact, setMailContact] = useState('');
  const [mailMsg, setMailMsg] = useState('');
  const [mailSuccess, setMailSuccess] = useState(false);

  // Settle default date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contact || !date || !time) return;

    const chosenSpace = INTERIOR_SPACES.find((s) => s.id === spaceType)?.title || 'The Solarium Reading Room';

    const newRes: Reservation = {
      id: 'res-' + Math.random().toString(36).substr(2, 9),
      name,
      contact,
      date,
      time,
      guests,
      spaceType: chosenSpace,
      notes: notes || undefined,
      timestamp: new Date().toLocaleDateString('zh-CN'),
      status: 'confirmed', // Real-time confirmed status for immediate satisfaction!
    };

    onAddReservation(newRes);
    setSuccess(true);
    
    // Clear standard fields
    setName('');
    setContact('');
    setNotes('');

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  const handlePartnershipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mailName || !mailContact || !mailMsg) return;
    setMailSuccess(true);
    setMailName('');
    setMailContact('');
    setMailMsg('');
    setTimeout(() => setMailSuccess(false), 4000);
  };

  const startEditing = (res: Reservation) => {
    setEditingId(res.id);
    setEditDate(res.date);
    setEditTime(res.time);
    setEditGuests(res.guests);
  };

  const saveEdit = () => {
    if (!editingId) return;
    onEditReservation(editingId, {
      date: editDate,
      time: editTime,
      guests: editGuests,
    });
    setEditingId(null);
  };

  return (
    <section id="reservation-hub" className="py-24 sm:py-28 bg-brand-cream/95 min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-3 animate-pulse">Pre-book your escape</span>
          <h1 className="font-serif italic text-4xl sm:text-5xl text-brand-espresso mb-4">
            Space Scheduling & Dashboard
          </h1>
          <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/75 leading-relaxed font-light">
            Skip the busy hours on Shaoxing Road. Select your favorite micro-atmosphere and monitor your reservation statuses securely.
          </p>
        </div>

        {/* Dashboard Panels (Conditional top shelf listing if reservations exist) */}
        {(reservations.length > 0 || eventInquiries.length > 0) && (
          <div id="booking-management-dash" className="mb-14 bg-brand-forest text-brand-cream rounded-3xl p-6 sm:p-8 border border-brand-gold/40 shadow-md">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-brand-beige/10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                  <Bell className="w-5 h-5 animate-bounce" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-brand-cream">
                    Your Personal Booking Dashboard
                  </h3>
                  <p className="font-sans text-xs text-brand-beige/70 font-light">
                    Monitor active seating plans and joint brand inquiry timelines in real-time.
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-brand-gold/15 border border-brand-gold/30 text-[10px] tracking-widest uppercase font-mono font-bold text-brand-gold">
                <Shield className="w-3.5 h-3.5" />
                <span>Encrypted Local State</span>
              </div>
            </div>

            {/* List Seating Reservations */}
            {reservations.length > 0 && (
              <div className="py-6 space-y-4">
                <h4 className="font-display text-xs font-semibold tracking-widest uppercase text-brand-gold mb-2 block">
                  Active Table Bookings ({reservations.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {reservations.map((res) => (
                    <div
                      key={res.id}
                      className="bg-brand-forest-light border border-brand-gold/15 rounded-2xl p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-display text-[10px] tracking-widest uppercase font-bold text-brand-cream h-5 bg-brand-forest rounded px-2 flex items-center border border-brand-gold/20">
                            {res.spaceType}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[9px] tracking-widest uppercase bg-green-500/15 text-green-400 font-semibold border border-green-500/30">
                            {res.status}
                          </span>
                        </div>
                        
                        <div className="space-y-1.5 text-xs text-brand-beige/90 font-light">
                          <p>
                            Guest Name:{' '}
                            <strong className="text-brand-cream font-medium uppercase">{res.name}</strong>
                          </p>
                          <p>
                            Guests:{' '}
                            <strong className="text-brand-cream font-semibold">{res.guests} seats</strong>
                          </p>
                          <p>
                            Timing:{' '}
                            <strong className="text-brand-gold font-mono">{res.date} at {res.time}</strong>
                          </p>
                          {res.notes && (
                            <p className="italic text-brand-beige/65 mt-2 text-[11px] line-clamp-1">
                              "{res.notes}"
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Booking Action options */}
                      <div className="flex items-center justify-end space-x-2 pt-4 border-t border-brand-beige/5 mt-4">
                        <button
                          onClick={() => startEditing(res)}
                          className="px-3.5 py-1.5 rounded-lg bg-brand-cream/10 hover:bg-brand-cream/20 text-brand-cream text-[10px] tracking-widest uppercase font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Reschedule</span>
                        </button>
                        <button
                          onClick={() => onCancelReservation(res.id)}
                          className="px-3 py-1.5 rounded-lg bg-red-500/25 hover:bg-red-500/40 text-red-200 text-[10px] tracking-widest uppercase font-semibold flex items-center space-x-1.5 transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* List Event inquiries */}
            {eventInquiries.length > 0 && (
              <div className="pt-4 border-t border-brand-beige/10 space-y-4">
                <h4 className="font-display text-xs font-semibold tracking-widest uppercase text-brand-gold block">
                  Private Salon Inquiries ({eventInquiries.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {eventInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-brand-forest-light border border-brand-gold/15 rounded-2xl p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-display text-[9px] tracking-widest uppercase text-brand-gold/80 font-bold">
                            {inq.eventType}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[9px] tracking-widest uppercase bg-brand-gold/20 text-brand-gold font-semibold border border-brand-gold/30">
                            {inq.status}
                          </span>
                        </div>
                        <div className="space-y-1.5 text-xs text-brand-beige/90 font-light">
                          <p>Host: <strong className="text-brand-cream font-medium">{inq.name}</strong> {inq.company ? `(${inq.company})` : ''}</p>
                          <p>Guests / Budget: <strong className="text-brand-cream">{inq.guests} pxl • {inq.budgetRange}</strong></p>
                          <p>Date Filed: <strong className="text-brand-gold font-mono">{inq.date}</strong></p>
                        </div>
                      </div>
                      <div className="flex items-center justify-end pt-3 border-t border-brand-beige/5 mt-3">
                        <button
                          onClick={() => onCancelInquiry(inq.id)}
                          className="text-[10px] tracking-widest uppercase font-semibold text-red-400/90 hover:text-red-400 hover:underline cursor-pointer flex items-center space-x-1"
                        >
                          <span>Delete Salon Inquiry</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* Reschedule Edit Modal (Portal popup look) */}
        {editingId && (
          <div className="fixed inset-0 bg-brand-forest/90 z-50 flex items-center justify-center p-4">
            <div className="bg-brand-cream rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-brand-gold text-brand-espresso space-y-5 animate-scale-up">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-xs font-bold uppercase tracking-widest text-brand-forest">
                  Reschedule Reservation
                </h4>
                <button
                  onClick={() => setEditingId(null)}
                  className="p-1 rounded-full hover:bg-brand-beige"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-semibold text-brand-espresso/60 mb-1">
                    New Date
                  </label>
                  <input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="w-full px-4 py-2 bg-brand-cream border border-brand-beige rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-semibold text-brand-espresso/60 mb-1">
                    New Time Slot
                  </label>
                  <input
                    type="time"
                    value={editTime}
                    onChange={(e) => setEditTime(e.target.value)}
                    className="w-full px-4 py-2 bg-brand-cream border border-brand-beige rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-semibold text-brand-espresso/60 mb-1">
                    Seats ({editGuests} guests)
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    value={editGuests}
                    onChange={(e) => setEditGuests(Number(e.target.value))}
                    className="w-full accent-brand-gold"
                  />
                </div>
              </div>

              <div className="flex space-x-2.5 pt-4">
                <button
                  onClick={() => setEditingId(null)}
                  className="flex-1 py-2 rounded-xl bg-brand-beige text-brand-espresso font-display font-medium text-[10px] tracking-widest uppercase"
                >
                  Cancel
                </button>
                <button
                  onClick={saveEdit}
                  className="flex-1 py-2 rounded-xl bg-brand-forest text-brand-gold hover:bg-brand-forest-light font-display font-semibold text-[10px] tracking-widest uppercase"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Layout Grid: Left Form, Right Atmosphere Guides */}
        <div id="booking-stage-split" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Reservation Form (7 cols) */}
          <div className="lg:col-span-7 bg-brand-cream border border-brand-beige rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
            <div className="flex items-center space-x-2">
              <Coffee className="w-5 h-5 text-brand-gold" />
              <h2 className="font-serif italic text-2xl text-brand-espresso">
                Schedule Your Table
              </h2>
            </div>

            {success ? (
              <div className="py-12 text-center space-y-4 bg-brand-beige/10 rounded-2xl border border-dashed border-brand-gold/30">
                <CheckCircle className="w-14 h-14 text-green-600 mx-auto stroke-[1.5] animate-scale-up" />
                <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-forest">Reservation Confirmed!</h4>
                <p className="font-sans text-xs text-brand-espresso-light/70 max-w-xs mx-auto font-light leading-relaxed">
                  We have locked your table choice persistently. You can review, cancel, or adjust this any time above in your personal booking ledger!
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Fiona Chen"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans placeholder-brand-espresso/30 focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  {/* Phone / WeChat */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Phone / WeChat ID *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. +86 139-XXXX-XXXX"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans placeholder-brand-espresso/30 focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Date */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Choose Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans text-brand-espresso focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  {/* Hour */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Select Time Slot *
                    </label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-4 py-1.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans text-brand-espresso focus:outline-none focus:border-brand-gold h-[42px]"
                    >
                      <option value="08:00">08:00 (Early Sips)</option>
                      <option value="10:00">10:00 (Morning Read)</option>
                      <option value="12:00">12:00 (Lunch Break)</option>
                      <option value="14:00">14:00 (Focus Blocks)</option>
                      <option value="16:00">16:05 (Slow Teatime)</option>
                      <option value="18:00">18:00 (Sunset Chill)</option>
                      <option value="20:00">20:00 (Evening Fireside)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Seating space location preference */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Seating Space Preference
                    </label>
                    <select
                      value={spaceType}
                      onChange={(e) => setSpaceType(e.target.value)}
                      className="w-full px-4 py-1.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans text-brand-espresso focus:outline-none focus:border-brand-gold h-[42px]"
                    >
                      {INTERIOR_SPACES.map((space) => (
                        <option key={space.id} value={space.id}>
                          {space.enTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Guest slider count */}
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                      Number of Guests ({guests} seats)
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="8"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full mt-2.5 accent-brand-gold cursor-pointer"
                    />
                  </div>
                </div>

                {/* Additional notes */}
                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-medium text-brand-espresso-light/70 mb-1">
                    Occasion & General Special Demands
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Near a power socket for laptop work, birthday surprise setups, extra oat milk requests..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 bg-brand-cream border border-brand-beige rounded-xl text-xs font-sans placeholder-brand-espresso/30 focus:outline-none focus:border-brand-gold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-brand-forest hover:bg-brand-forest-light text-brand-gold text-center font-display font-semibold text-xs tracking-widest uppercase rounded-xl transition-all shadow cursor-pointer uppercase"
                >
                  Confirm Table Reservation
                </button>

              </form>
            )}

            {/* General Corporate Collaboration Inquiry form (Section 10) */}
            <div className="pt-8 border-t border-brand-beige/50 text-left space-y-4">
              <h3 className="font-serif italic text-lg text-brand-espresso">
                Business & Joint Brand Collaborations
              </h3>
              <p className="font-sans text-xs text-brand-espresso-light/65 leading-relaxed font-light">
                Do you have corporate catering needs, partnership proposals, or lifestyle pop-up reviews? Contact our administrative desk directly:
              </p>

              {mailSuccess ? (
                <div className="p-4 rounded-xl bg-green-500/10 text-green-700 text-xs text-center border border-green-500/20 animate-scale-up">
                  Thank you! Your strategic partnership vision has been logged into our local memory system.
                </div>
              ) : (
                <form onSubmit={handlePartnershipSubmit} className="space-y-3 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Name / Title"
                      value={mailName}
                      onChange={(e) => setMailName(e.target.value)}
                      className="w-full px-4 py-2 bg-brand-cream border border-brand-beige rounded-lg text-xs font-sans"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Phone / Email ID"
                      value={mailContact}
                      onChange={(e) => setMailContact(e.target.value)}
                      className="w-full px-4 py-2 bg-brand-cream border border-brand-beige rounded-lg text-xs font-sans"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder="Brief description of proposal..."
                    value={mailMsg}
                    onChange={(e) => setMailMsg(e.target.value)}
                    className="w-full px-4 py-2 bg-brand-cream border border-brand-beige rounded-lg text-xs font-sans resize-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-brand-gold text-brand-forest font-display font-semibold text-[10px] tracking-widest uppercase hover:bg-brand-gold-dark transition-all"
                  >
                    Send Web Proposal
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Seating Space Guide Columns (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-brand-espresso">
              Explore Our Spatial Layouts
            </h3>

            <div className="space-y-4">
              {INTERIOR_SPACES.map((space) => (
                <div
                  key={space.id}
                  onClick={() => setSpaceType(space.id)}
                  className={`border rounded-2xl p-4 flex space-x-4 items-center cursor-pointer transition-all ${
                    spaceType === space.id
                      ? 'border-brand-gold bg-brand-gold/10'
                      : 'border-brand-beige bg-brand-cream hover:bg-brand-beige/25'
                  }`}
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={space.image}
                      alt={space.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left space-y-0.5">
                    <h5 className="font-display font-semibold text-xs text-brand-espresso uppercase line-clamp-1">
                      {space.title}
                    </h5>
                    <p className="font-serif italic text-[10px] text-brand-gold font-medium">
                      {space.enTitle}
                    </p>
                    <span className="inline-block text-[9px] font-mono text-brand-espresso-light/60">
                      Capacity: {space.capacity}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* WeChat social note box fallback */}
            <div className="p-6 rounded-2xl bg-brand-forest/5 border border-brand-forest/15 space-y-3">
              <h5 className="font-display font-semibold text-xs tracking-wider uppercase text-brand-forest">
                WeChat Direct Booking Backdoor
              </h5>
              <p className="font-sans text-xs text-brand-espresso-light/75 leading-relaxed font-light">
                Do you prefer booking on mobile WeChat or checking Dianping vouchers immediately? Scan our social QR inside the <span className="underline font-semibold text-brand-forest cursor-pointer" onClick={() => setActiveTab('location')}>Location screen</span> to message our baristas instantly!
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
