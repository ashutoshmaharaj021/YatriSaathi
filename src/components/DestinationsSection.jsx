import React, { useState } from 'react';
import { Mountain, Calendar, ArrowUpRight, Compass } from 'lucide-react';
import { DESTINATIONS, formatINR } from '../data/toursData';

export default function DestinationsSection({ onSelectDestination }) {
  const [regionFilter, setRegionFilter] = useState('All');

  const regions = ['All', 'Himachal Pradesh', 'Uttarakhand'];
  const visibleDestinations =
    regionFilter === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.state === regionFilter);

  return (
    <section id="destinations" className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="rounded-[28px] bg-[#F7F9EF] p-5 shadow-sm sm:rounded-[36px] sm:p-8 lg:p-12">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3ECC2] px-3.5 py-1 text-xs font-semibold text-[#233219]">
              <Compass className="h-3.5 w-3.5 text-[#516B14]" />
              Two Himalayan States, Endless Trails
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#111814] sm:text-4xl">
              Popular Destinations Across Himachal &amp; Uttarakhand
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4E5A4C] sm:text-base">
              Pick a region or mountain town below to discover curated itineraries, road trips, treks, and family escapes departing from Delhi, Chandigarh, and Haridwar.
            </p>
          </div>

          {/* Region Tabs */}
          <div className="inline-flex self-start rounded-full border border-[#D4DCB8] bg-white p-1 shadow-xs md:self-auto">
            {regions.map((region) => {
              const active = regionFilter === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-[#111814] text-[#B4E61D] shadow-xs'
                      : 'text-[#4E5A4C] hover:text-[#111814]'
                  }`}
                >
                  {region === 'All' ? 'All Locations (8)' : region}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destinations Responsive Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleDestinations.map((dest) => (
            <article
              key={dest.id}
              onClick={() => onSelectDestination(dest.id, dest.state)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelectDestination(dest.id, dest.state);
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[24px] border border-[#E2E8CD] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B4E61D] hover:shadow-[0_16px_40px_rgba(17,24,20,0.08)]"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#111814] backdrop-blur-sm">
                  {dest.state === 'Himachal Pradesh' ? 'Himachal' : 'Uttarakhand'}
                </span>

                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  <Mountain className="h-3 w-3 text-[#B4E61D]" />
                  {dest.altitude}
                </span>

                <div className="absolute right-3.5 bottom-3 left-3.5 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[11px] font-medium text-white/80">Starting from</p>
                    <p className="font-display text-lg font-bold text-[#B4E61D]">
                      {formatINR(dest.startingPrice)}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111814] transition-transform group-hover:bg-[#B4E61D] group-hover:rotate-12">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#111814] group-hover:text-[#334B0B]">
                    {dest.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#586456]">{dest.tagline}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {dest.popularFor.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F1F5E4] px-2.5 py-0.5 text-[11px] font-medium text-[#3C4A28]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#EDF1DF] pt-3 text-xs text-[#586456]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Calendar className="h-3.5 w-3.5 text-[#6E8B17]" />
                    Best: {dest.bestTime}
                  </span>
                  <span className="font-semibold text-[#111814] underline decoration-[#B4E61D] decoration-2 underline-offset-4">
                    View Tours
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
