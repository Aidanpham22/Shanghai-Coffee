import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MenuPage from './components/MenuPage';
import AboutPage from './components/AboutPage';
import LocationPage from './components/LocationPage';
import EventsPage from './components/EventsPage';
import GalleryPage from './components/GalleryPage';
import ReservationPage from './components/ReservationPage';
import Footer from './components/Footer';
import StickyMobileCTA from './components/StickyMobileCTA';

import { Reservation, EventInquiry } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Bootstrap initial persistent state trackers
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [eventInquiries, setEventInquiries] = useState<EventInquiry[]>([]);

  // Safely synchronize state from localStorage on mount
  useEffect(() => {
    const cachedRes = localStorage.getItem('moss_bean_reservations');
    const cachedInq = localStorage.getItem('moss_bean_event_inquiries');

    if (cachedRes) {
      setReservations(JSON.parse(cachedRes));
    } else {
      // Seed a beautiful personalized default table booking for Aidan!
      const initialRes: Reservation[] = [
        {
          id: 'res-default-1',
          name: 'Aidan Pham',
          contact: 'WeChat: aidan_sh_22',
          date: '2026-06-15',
          time: '14:00',
          guests: 2,
          spaceType: 'Sunlit Reading Room',
          notes: 'Prefer a seat with high-speed power outlets adjacent to the oak columns to draft some high-fidelity code.',
          timestamp: '2026-06-14',
          status: 'confirmed',
        },
      ];
      setReservations(initialRes);
      localStorage.setItem('moss_bean_reservations', JSON.stringify(initialRes));
    }

    if (cachedInq) {
      setEventInquiries(JSON.parse(cachedInq));
    } else {
      // Seed an initial event inquiry quote to make the dashboard look active!
      const initialInq: EventInquiry[] = [
        {
          id: 'inq-default-1',
          name: 'Aidan Pham',
          company: "Aidan's Creative Studio",
          contact: 'AidanPham22@gmail.com',
          eventType: 'Guided Coffee Tasting / Cupping Session',
          date: '2026-06-25',
          guests: 15,
          budgetRange: '¥5,000 - ¥10,000',
          message: 'Planning an afternoon coffee cupping masterclass for a small group of local engineers, creatives, and visual founders.',
          timestamp: '2026-06-14',
          status: 'reviewed',
        },
      ];
      setEventInquiries(initialInq);
      localStorage.setItem('moss_bean_event_inquiries', JSON.stringify(initialInq));
    }
  }, []);

  // Setters writing directly back to localStorage
  const handleAddReservation = (newRes: Reservation) => {
    const updated = [newRes, ...reservations];
    setReservations(updated);
    localStorage.setItem('moss_bean_reservations', JSON.stringify(updated));
  };

  const handleCancelReservation = (id: string) => {
    const updated = reservations.filter((r) => r.id !== id);
    setReservations(updated);
    localStorage.setItem('moss_bean_reservations', JSON.stringify(updated));
  };

  const handleEditReservation = (id: string, updatedParams: Partial<Reservation>) => {
    const updated = reservations.map((res) => {
      if (res.id === id) {
        return { ...res, ...updatedParams };
      }
      return res;
    });
    setReservations(updated);
    localStorage.setItem('moss_bean_reservations', JSON.stringify(updated));
  };

  const handleAddInquiry = (newInq: EventInquiry) => {
    const updated = [newInq, ...eventInquiries];
    setEventInquiries(updated);
    localStorage.setItem('moss_bean_event_inquiries', JSON.stringify(updated));
  };

  const handleCancelInquiry = (id: string) => {
    const updated = eventInquiries.filter((inq) => inq.id !== id);
    setEventInquiries(updated);
    localStorage.setItem('moss_bean_event_inquiries', JSON.stringify(updated));
  };

  // Helper linking to reserve tab
  const handleTransitionToReserve = () => {
    setActiveTab('reservations');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Switch Case Router
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HeroSection setActiveTab={setActiveTab} />;
      case 'menu':
        return <MenuPage onReserve={handleTransitionToReserve} />;
      case 'about':
        return <AboutPage />;
      case 'location':
        return <LocationPage />;
      case 'events':
        return <EventsPage onAddInquiry={handleAddInquiry} setActiveTab={setActiveTab} />;
      case 'gallery':
        return <GalleryPage onReserve={handleTransitionToReserve} />;
      case 'reservations':
        return (
          <ReservationPage
            reservations={reservations}
            eventInquiries={eventInquiries}
            onAddReservation={handleAddReservation}
            onCancelReservation={handleCancelReservation}
            onEditReservation={handleEditReservation}
            onCancelInquiry={handleCancelInquiry}
            setActiveTab={setActiveTab}
          />
        );
      default:
        return <HeroSection setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-brand-espresso font-sans">
      
      {/* 1. STICKY BRAND NAVIGATION HEADER */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. CORE DYNAMIC SCREEN CONTAINER */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* 3. BRAND INFO FOOTER */}
      <Footer setActiveTab={setActiveTab} />

      {/* 4. CONVERSION FOCUS: BOTTOM FLOATING CTA (MOBILE SMALL TARGET ONLY) */}
      <StickyMobileCTA activeTab={activeTab} setActiveTab={setActiveTab} />

    </div>
  );
}
