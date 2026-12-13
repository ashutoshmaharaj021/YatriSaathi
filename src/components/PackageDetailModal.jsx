import React, { useState } from 'react';
import {
  X,
  Star,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Users,
} from 'lucide-react';
import { TRAVEL_TIERS, formatINR } from '../data/toursData';

export default function PackageDetailModal({ pkg, onClose, onProceedToBook }) {
  const [selectedTierId, setSelectedTierId] = useState('comfort');
  const [travelers, setTravelers] = useState(2);
  const [expandedDay, setExpandedDay] = useState(0);

  if (!pkg) return null;

  const activeTier = TRAVEL_TIERS.find((t) => t.id === selectedTierId) || TRAVEL_TIERS[0];
  const perPersonPrice = Math.round(pkg.price * activeTier.multiplier);
  const totalEstimate = perPersonPrice * travelers;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="package-modal-title"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] bg-[#FBFDF7] shadow-2xl sm:rounded-[32px]">
        {/* Top Hero Banner */}
        <div className="relative h-52 shrink-0 sm:h-64">
          <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

          <button
            type="button"
            aria-label="Close itinerary modal"
            onClick={onClose}
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#111814] shadow-md transition hover:bg-[#B4E61D]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute right-5 bottom-4 left-5 text-white sm:right-8 sm:bottom-5 sm:left-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-[#B4E61D] px-3 py-1 text-[#111814]">{pkg.state}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 backdrop-blur-md">
                <Clock className="h-3.5 w-3.5 text-[#B4E61D]" />
                {pkg.duration}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 backdrop-blur-md">
                <Star className="h-3.5 w-3.5 fill-[#B4E61D] text-[#B4E61D]" />
                {pkg.rating} ({pkg.reviewsCount} reviews)
              </span>
            </div>
            <h2 id="package-modal-title" className="font-display mt-2 text-2xl font-bold sm:text-3xl">
              {pkg.title}
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/85 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-[#B4E61D]" />
              {pkg.locationLabel} • Pickups: {pkg.pickupHubs.join(', ')}
            </p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
          {/* Quick Price Estimator Strip */}
          <div className="rounded-2xl border border-[#DCE4C4] bg-[#F1F5E3] p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-center">
              <div>
                <label className="block text-[11px] font-bold tracking-wider text-[#4E5A4C] uppercase">
                  Stay &amp; Cab Comfort Tier
                </label>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {TRAVEL_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        selectedTierId === tier.id
                          ? 'bg-[#111814] text-[#B4E61D]'
                          : 'bg-white text-[#424E3E] hover:bg-[#E2EBC3]'
                      }`}
                    >
                      {tier.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] text-[#586456]">{activeTier.desc}</p>
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-wider text-[#4E5A4C] uppercase">
                  Group Size
                </label>
                <div className="mt-1.5 inline-flex items-center gap-3 rounded-full border border-[#D4DCB8] bg-white px-3 py-1.5">
                  <Users className="h-4 w-4 text-[#586456]" />
                  <button
                    type="button"
                    aria-label="Decrease travelers"
                    onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F1F5E3] font-bold text-[#111814] hover:bg-[#B4E61D]"
                  >
                    -
                  </button>
                  <span className="min-w-[5.5rem] text-center text-xs font-bold text-[#111814]">
                    {travelers} {travelers === 1 ? 'Traveler' : 'Travelers'}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase travelers"
                    onClick={() => setTravelers((n) => Math.min(20, n + 1))}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F1F5E3] font-bold text-[#111814] hover:bg-[#B4E61D]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col md:items-end">
                <span className="text-xs text-[#586456]">
                  {formatINR(perPersonPrice)} / person × {travelers}
                </span>
                <span className="font-display text-2xl font-extrabold text-[#111814]">
                  {formatINR(totalEstimate)}
                </span>
                <span className="text-[11px] text-[#4E5A4C]">Estimated total • No advance required</span>
              </div>
            </div>
          </div>

          {/* Day-by-Day Itinerary */}
          <div className="mt-7">
            <h3 className="font-display text-lg font-bold text-[#111814]">
              Day-by-Day Itinerary ({pkg.duration})
            </h3>
            <div className="mt-3 space-y-2.5">
              {pkg.itinerary.map((step, index) => {
                const isOpen = expandedDay === index;
                return (
                  <div
                    key={step.day}
                    className="overflow-hidden rounded-2xl border border-[#E3EAD0] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedDay(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#F7F9EF]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-[#111814] px-2.5 py-1 text-[11px] font-bold text-[#B4E61D]">
                          {step.day}
                        </span>
                        <span className="text-sm font-semibold text-[#111814]">{step.title}</span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-[#586456]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#586456]" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#EEF2E0] bg-[#FAFDF5] px-4 py-3 text-xs leading-relaxed text-[#4E5A4C] sm:text-sm">
                        {step.detail}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#DCE4C4] bg-white p-4">
              <h4 className="font-display text-sm font-bold text-[#111814]">What’s Included</h4>
              <ul className="mt-3 space-y-2">
                {pkg.inclusions.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#3C4A39]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#658C0C]" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#ECEAD9] bg-white p-4">
              <h4 className="font-display text-sm font-bold text-[#111814]">Exclusions</h4>
              <ul className="mt-3 space-y-2">
                {pkg.exclusions.map((exc, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#6B7168]">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A86262]" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#E2E8CD] bg-white px-5 py-4 sm:px-8">
          <div>
            <p className="text-xs text-[#5E6B5B]">Estimated Total ({travelers} Pax • {activeTier.name})</p>
            <p className="font-display text-xl font-extrabold text-[#111814]">
              {formatINR(totalEstimate)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onProceedToBook(pkg, { tierId: selectedTierId, travelers })}
            className="inline-flex items-center gap-2 rounded-full bg-[#B4E61D] px-6 py-3 text-sm font-bold text-[#111814] shadow-md transition hover:bg-[#c5f336] active:scale-[0.98]"
          >
            <span>Send Inquiry</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
