import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, MapPin, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from './Navbar';
import { PACKAGES, formatINR } from '../data/toursData';

export default function Hero({ onExploreJourneys, onBookPackage, onViewPackage, bookingsCount, onOpenBookings }) {
  const featuredPackages = PACKAGES.filter((p) => p.heroFeatured);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const activeSpotlight = featuredPackages[spotlightIndex] || PACKAGES[0];

  const handlePrevSpotlight = (e) => {
    e.stopPropagation();
    setSpotlightIndex((prev) => (prev - 1 + featuredPackages.length) % featuredPackages.length);
  };

  const handleNextSpotlight = (e) => {
    e.stopPropagation();
    setSpotlightIndex((prev) => (prev + 1) % featuredPackages.length);
  };

  return (
    <section id="home" className="w-full px-2 pt-2 pb-4 sm:px-4 sm:pt-4 sm:pb-6 lg:px-6 lg:pt-5">
      <div className="relative mx-auto min-h-[700px] max-w-[1440px] overflow-hidden rounded-[26px] bg-[#132018] shadow-[0_24px_60px_rgba(17,24,20,0.2)] sm:min-h-[740px] sm:rounded-[34px] lg:min-h-[780px] lg:rounded-[40px]">
        {/* Full-Bleed Hero Scenic Image */}
        <img
          src="/images/hero-himalaya.jpg"
          alt="Himalayan peaks and valley trekker overlooking Himachal and Uttarakhand mountains"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Atmospheric Gradient Overlays for Legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/55" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/35" />

        {/* Giant Translucent Watermark Brand Title */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-14 z-10 flex justify-center overflow-hidden select-none sm:top-12 lg:top-10"
        >
          <span className="font-display text-[11vw] font-extrabold tracking-[0.04em] whitespace-nowrap text-white/20 uppercase mix-blend-overlay sm:text-[10.2vw] lg:text-[9.2rem] lg:leading-none">
            YATRISAATHI
          </span>
        </div>

        {/* Top Floating Glassmorphic Navbar */}
        <Navbar
          onBookNow={() => onBookPackage(activeSpotlight)}
          bookingsCount={bookingsCount}
          onOpenBookings={onOpenBookings}
        />

        {/* Hero Main Content Grid (Responsive Mobile -> Tablet -> Desktop) */}
        <div className="relative z-20 mx-auto flex min-h-[600px] max-w-7xl flex-col justify-between gap-8 px-4 pt-10 pb-8 sm:min-h-[640px] sm:px-8 sm:pt-14 sm:pb-10 lg:min-h-[670px] lg:grid lg:grid-cols-12 lg:items-end lg:gap-6 lg:px-10 lg:pt-16 lg:pb-12">
          {/* Left Column: Headline & Primary CTA */}
          <div className="flex flex-col items-start justify-center lg:col-span-4 lg:self-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3.5 py-1 text-xs font-medium text-white/95 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#B4E61D]" />
              Shimla • Manali • Spiti • Kedarnath • Nainital
            </span>

            <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.6rem]">
              Travel
              <br />
              Beyond the
              <br />
              Expected.
            </h1>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85 sm:hidden">
              Curated Himachal &amp; Uttarakhand tours crafted by local mountain specialists for Indian travelers.
            </p>

            <div className="mt-6 flex items-center gap-2.5 sm:mt-7">
              <button
                type="button"
                onClick={onExploreJourneys}
                className="rounded-full bg-[#B4E61D] px-6 py-3 text-sm font-semibold text-[#111814] shadow-lg transition hover:bg-[#c5f336] active:scale-[0.98]"
              >
                Explore Journeys
              </button>
              <button
                type="button"
                aria-label="Scroll to journeys"
                onClick={onExploreJourneys}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#111814] shadow-lg transition-transform hover:scale-105 hover:-rotate-12"
              >
                <ArrowDownRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center Column: Viewfinder Spotlight Card */}
          <div className="mx-auto flex w-full max-w-[310px] flex-col items-center sm:max-w-[330px] lg:col-span-4 lg:self-center">
            <div
              onClick={() => onViewPackage(activeSpotlight)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onViewPackage(activeSpotlight);
              }}
              className="group relative w-full cursor-pointer overflow-hidden rounded-[26px] border-[3px] border-white/95 bg-transparent shadow-[0_24px_50px_rgba(0,0,0,0.38)] transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Viewfinder Window Preview */}
              <div className="relative h-60 w-full overflow-hidden sm:h-72">
                <img
                  src={activeSpotlight.image}
                  alt={activeSpotlight.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/20" />

                {/* Carousel Controls */}
                <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                  <span className="rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-[#B4E61D] backdrop-blur-md">
                    {activeSpotlight.duration} • {formatINR(activeSpotlight.price)}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Previous featured tour"
                      onClick={handlePrevSpotlight}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition hover:bg-white hover:text-[#111814]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next featured tour"
                      onClick={handleNextSpotlight}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition hover:bg-white hover:text-[#111814]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Rating & Location Row */}
                <div className="absolute right-3.5 bottom-3 left-3.5 flex items-center justify-between text-xs font-medium text-white">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-white text-white" />
                    {activeSpotlight.rating}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#B4E61D]" />
                    {activeSpotlight.locationLabel}
                  </span>
                </div>
              </div>

              {/* White Bottom Footer Strip */}
              <div className="flex items-center justify-between gap-3 bg-white px-4 py-3.5 text-[#111814]">
                <div className="min-w-0">
                  <p className="font-display truncate text-base font-bold leading-tight">
                    {activeSpotlight.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-neutral-500">
                    {activeSpotlight.state} • Ex-Delhi / Chandigarh
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B4E61D] text-[#111814] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>

            {/* Spotlight Dots & Sub-caption */}
            <div className="mt-3 flex items-center gap-1.5">
              {featuredPackages.map((pkg, idx) => (
                <button
                  key={pkg.id}
                  type="button"
                  aria-label={`Show ${pkg.title}`}
                  onClick={() => setSpotlightIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === spotlightIndex ? 'w-6 bg-[#B4E61D]' : 'w-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            <p className="mt-2.5 max-w-xs text-center text-xs leading-relaxed text-white/90 sm:text-[13px]">
              Discover remarkable valleys, sacred Himalayan dhams, and unforgettable escapes crafted for Indian travelers.
            </p>
          </div>

          {/* Right Column: Glassmorphic Trust Badge */}
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-[300px] rounded-2xl border border-white/25 bg-white/15 p-4 text-white shadow-xl backdrop-blur-md sm:p-5">
              <div className="flex items-center gap-3">
                {/* 3 Avatar Badges */}
                <div className="flex -space-x-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-[#2a4d36] text-xs font-bold text-white">
                    RM
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-[#8d5b34] text-xs font-bold text-white">
                    AS
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-[#324a6d] text-xs font-bold text-white">
                    KV
                  </span>
                </div>
                <div className="font-display text-3xl font-extrabold tracking-tight text-white">
                  4.8<span className="text-xl font-semibold text-white/80">/5</span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/90">
                Trusted by 12,400+ travelers across Delhi, Mumbai &amp; Bengaluru to create seamless, unforgettable Himachal &amp; Uttarakhand journeys.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
