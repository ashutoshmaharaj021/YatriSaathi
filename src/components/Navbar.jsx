import React, { useState } from 'react';
import { ArrowDownRight, Menu, X, Compass, CalendarCheck } from 'lucide-react';

export default function Navbar({ onBookNow, bookingsCount, onOpenBookings }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Packages', href: '#packages' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative z-30 w-full px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8 lg:pt-6">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/30 bg-white/15 px-3 py-2 text-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md sm:px-5 sm:py-2.5"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-2.5 pl-1 transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/15 sm:h-9 sm:w-9">
            <Compass className="h-4 w-4 text-[#B4E61D] sm:h-5 sm:w-5" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
            YatriSaathi
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium text-white/90 transition-colors hover:text-[#B4E61D]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {bookingsCount > 0 && (
            <button
              type="button"
              onClick={onOpenBookings}
              className="hidden items-center gap-1.5 rounded-full border border-white/30 bg-black/25 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-black/40 sm:inline-flex"
            >
              <CalendarCheck className="h-3.5 w-3.5 text-[#B4E61D]" />
              <span>My Trips ({bookingsCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onBookNow()}
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#B4E61D] py-1.5 pr-1.5 pl-4 text-xs font-semibold text-[#111814] shadow-sm transition-all hover:bg-[#c5f336] active:scale-[0.98] sm:gap-2 sm:py-1.5 sm:pr-1.5 sm:pl-5 sm:text-sm"
          >
            <span>Book Now</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111814] transition-transform group-hover:rotate-[-15deg] sm:h-8 sm:w-8">
              <ArrowDownRight className="h-4 w-4" />
            </span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white transition hover:bg-black/40 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/25 bg-[#121a14]/95 p-4 text-white shadow-2xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-[#B4E61D]"
              >
                {link.label}
              </a>
            ))}
            {bookingsCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookings();
                }}
                className="mt-1 flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-left text-sm font-semibold text-[#B4E61D]"
              >
                <span className="flex items-center gap-2">
                  <CalendarCheck className="h-4 w-4" />
                  My Trip Inquiries
                </span>
                <span className="rounded-full bg-[#B4E61D] px-2 py-0.5 text-xs text-[#111814]">
                  {bookingsCount}
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
