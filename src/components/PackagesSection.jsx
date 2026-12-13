import React, { useMemo } from 'react';
import {
  Search,
  Star,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { PACKAGES, formatINR } from '../data/toursData';

const CATEGORIES = [
  'All',
  'Adventure & Trek',
  'Spiritual & Yatra',
  'Honeymoon',
  'Family & Leisure',
  'Backpacker & Road Trip',
];

const STATES = ['All', 'Himachal Pradesh', 'Uttarakhand'];

export default function PackagesSection({
  selectedState,
  setSelectedState,
  selectedCategory,
  setSelectedCategory,
  selectedDestinationId,
  setSelectedDestinationId,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onViewPackage,
  onBookPackage,
}) {
  const filteredPackages = useMemo(() => {
    let list = [...PACKAGES];

    if (selectedState !== 'All') {
      list = list.filter((p) => p.state === selectedState);
    }
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (selectedDestinationId) {
      list = list.filter((p) => p.destinationId === selectedDestinationId);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.locationLabel.toLowerCase().includes(q) ||
          p.state.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'duration') {
      list.sort((a, b) => a.days - b.days);
    } else {
      list.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    return list;
  }, [selectedState, selectedCategory, selectedDestinationId, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedState !== 'All' ||
    selectedCategory !== 'All' ||
    Boolean(selectedDestinationId) ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setSelectedState('All');
    setSelectedCategory('All');
    setSelectedDestinationId(null);
    setSearchQuery('');
    setSortBy('popular');
  };

  return (
    <section id="packages" className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111814] px-3.5 py-1 text-xs font-semibold text-[#B4E61D]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Curated Tour Packages
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#111814] sm:text-4xl">
            Book Ready-to-Go Himalayan Escapes
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#424E3E] sm:text-base">
            Every package includes verified mountain stays, seasoned Pahadi drivers, daily breakfast &amp; dinner, and transparent INR pricing with zero hidden fees.
          </p>
        </div>

        {/* Sort & Count */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-[#424E3E]">
            Showing {filteredPackages.length} {filteredPackages.length === 1 ? 'package' : 'packages'}
          </span>
          <select
            aria-label="Sort tour packages"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-full border border-[#C6D1A3] bg-white px-4 py-2 text-xs font-semibold text-[#111814] outline-none focus:border-[#111814] sm:text-sm"
          >
            <option value="popular">Sort: Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration">Duration: Shortest First</option>
          </select>
        </div>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="mt-6 rounded-[24px] border border-[#D4DCB8] bg-[#F7F9EF] p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5E6B5B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Spiti, Kedarnath, Manali, Rafting..."
              className="w-full rounded-full border border-[#D4DCB8] bg-white py-2.5 pr-10 pl-11 text-sm text-[#111814] placeholder-[#7B8777] outline-none transition focus:border-[#111814]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#5E6B5B] hover:text-[#111814]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* State Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {STATES.map((state) => {
              const active = selectedState === state;
              return (
                <button
                  key={state}
                  type="button"
                  onClick={() => {
                    setSelectedState(state);
                    setSelectedDestinationId(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#111814] text-[#B4E61D]'
                      : 'border border-[#D4DCB8] bg-white text-[#424E3E] hover:border-[#111814]'
                  }`}
                >
                  {state === 'All' ? 'Both States' : state}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E4EAD0] pt-4">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-[#B4E61D] font-semibold text-[#111814] shadow-xs'
                    : 'bg-white text-[#4E5A4C] hover:bg-[#ECF2D4]'
                }`}
              >
                {cat}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#8A2E2E] transition hover:bg-red-50"
            >
              <X className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Packages Cards Grid */}
      {filteredPackages.length === 0 ? (
        <div className="mt-8 rounded-[28px] border border-dashed border-[#BDC89B] bg-[#F7F9EF] px-6 py-16 text-center">
          <p className="font-display text-xl font-bold text-[#111814]">
            No packages match those exact filters.
          </p>
          <p className="mt-2 text-sm text-[#586456]">
            Try clearing your search or switching regions — or let our Shimla desk tailor a custom itinerary for you.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-5 rounded-full bg-[#B4E61D] px-6 py-2.5 text-sm font-semibold text-[#111814] transition hover:bg-[#c5f336]"
          >
            Show All Tour Packages
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="group flex flex-col overflow-hidden rounded-[26px] border border-[#DCE3C5] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(17,24,20,0.1)]"
            >
              {/* Image Top */}
              <div
                onClick={() => onViewPackage(pkg)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onViewPackage(pkg);
                }}
                className="relative h-56 w-full cursor-pointer overflow-hidden"
              >
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#B4E61D] px-3 py-1 text-[11px] font-bold text-[#111814] shadow-xs">
                    {pkg.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    <Star className="h-3.5 w-3.5 fill-[#B4E61D] text-[#B4E61D]" />
                    {pkg.rating} ({pkg.reviewsCount})
                  </span>
                </div>

                <div className="absolute right-3.5 bottom-3 left-3.5 flex items-center justify-between text-xs font-medium text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#B4E61D]" />
                    {pkg.locationLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 backdrop-blur-sm">
                    <Clock className="h-3.5 w-3.5 text-[#B4E61D]" />
                    {pkg.duration}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-wider text-[#557012] uppercase">
                      {pkg.category}
                    </span>
                    <span className="text-[11px] font-medium text-[#6B7768]">
                      Ex-{pkg.pickupHubs[0].split(' ')[0]} / {pkg.pickupHubs[1].split(' ')[0]}
                    </span>
                  </div>

                  <h3
                    onClick={() => onViewPackage(pkg)}
                    className="font-display mt-1.5 cursor-pointer text-xl font-bold leading-snug text-[#111814] transition-colors group-hover:text-[#3A5409]"
                  >
                    {pkg.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5E6B5B]">{pkg.subtitle}</p>

                  {/* Top 2 Highlights */}
                  <ul className="mt-4 space-y-2 border-t border-[#EFF3E3] pt-4">
                    {pkg.highlights.slice(0, 2).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-[#3B4739]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B9011]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price & CTA Footer */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EFF3E3] pt-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#8A9486] line-through">
                        {formatINR(pkg.originalPrice)}
                      </span>
                      <span className="rounded bg-[#ECF4CE] px-1.5 py-0.5 text-[10px] font-bold text-[#3C5609]">
                        SAVE {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}%
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-2xl font-extrabold text-[#111814]">
                        {formatINR(pkg.price)}
                      </span>
                      <span className="text-xs text-[#5E6B5B]">/ person</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onViewPackage(pkg)}
                      className="rounded-full border border-[#D4DCB8] px-3.5 py-2.5 text-xs font-semibold text-[#111814] transition hover:border-[#111814] hover:bg-[#F7F9EF]"
                    >
                      Itinerary
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookPackage(pkg)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#B4E61D] px-4 py-2.5 text-xs font-bold text-[#111814] shadow-xs transition hover:bg-[#c5f336] active:scale-[0.98]"
                    >
                      <span>Send Inquiry</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
