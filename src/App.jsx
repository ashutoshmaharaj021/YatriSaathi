import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import DestinationsSection from './components/DestinationsSection';
import PackagesSection from './components/PackagesSection';
import TrustAndPlanSection from './components/TrustAndPlanSection';
import ContactFooter from './components/ContactFooter';
import PackageDetailModal from './components/PackageDetailModal';
import BookingModal from './components/BookingModal';
import MyBookingsDrawer from './components/MyBookingsDrawer';
import { PACKAGES } from './data/toursData';

const STORAGE_KEY = 'yatrisaathi_bookings_v1';

export default function App() {
  const [selectedState, setSelectedState] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDestinationId, setSelectedDestinationId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const [viewingPackage, setViewingPackage] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingTargetPkg, setBookingTargetPkg] = useState(PACKAGES[0]);
  const [bookingInitialOptions, setBookingInitialOptions] = useState(null);
  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false);

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const scrollToPackages = () => {
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectDestination = (destinationId, stateName) => {
    setSelectedState(stateName);
    setSelectedCategory('All');
    setSelectedDestinationId(destinationId);
    setSearchQuery('');
    scrollToPackages();
  };

  const handleOpenBooking = (pkg = PACKAGES[0], options = null) => {
    setViewingPackage(null);
    setBookingTargetPkg(pkg);
    setBookingInitialOptions(options);
    setBookingModalOpen(true);
  };

  const handleConfirmBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  return (
    <div className="min-h-screen bg-[#DFE5C6] text-[#111814]">
      <Hero
        onExploreJourneys={scrollToPackages}
        onBookPackage={(pkg) => handleOpenBooking(pkg)}
        onViewPackage={(pkg) => setViewingPackage(pkg)}
        bookingsCount={bookings.length}
        onOpenBookings={() => setBookingsDrawerOpen(true)}
      />

      <main>
        <DestinationsSection onSelectDestination={handleSelectDestination} />

        <PackagesSection
          selectedState={selectedState}
          setSelectedState={setSelectedState}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedDestinationId={selectedDestinationId}
          setSelectedDestinationId={setSelectedDestinationId}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onViewPackage={(pkg) => setViewingPackage(pkg)}
          onBookPackage={(pkg) => handleOpenBooking(pkg)}
        />

        <TrustAndPlanSection />
      </main>

      <ContactFooter onBookNow={() => handleOpenBooking(PACKAGES[0])} />

      {/* Modals & Drawers */}
      <PackageDetailModal
        pkg={viewingPackage}
        onClose={() => setViewingPackage(null)}
        onProceedToBook={(pkg, options) => handleOpenBooking(pkg, options)}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        initialPackage={bookingTargetPkg}
        initialOptions={bookingInitialOptions}
        onClose={() => setBookingModalOpen(false)}
        onConfirmBooking={handleConfirmBooking}
      />

      <MyBookingsDrawer
        isOpen={bookingsDrawerOpen}
        onClose={() => setBookingsDrawerOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
