import React, { useState } from 'react';
import {
  ShieldCheck,
  MountainSnow,
  Bus,
  PhoneCall,
  Sparkles,
  CheckCircle2,
  Quote,
  Star,
  CalendarDays,
} from 'lucide-react';
import { TESTIMONIALS, SEASON_GUIDE } from '../data/toursData';
import { submitCustomTripRequest } from '../lib/inquiriesService';

const PILLARS = [
  {
    icon: MountainSnow,
    title: 'Himachal-Born Local Team',
    desc: 'Operated directly out of Shimla & Manali — no middlemen, real-time landslide & weather updates.',
  },
  {
    icon: Bus,
    title: 'Mountain-Tested Vehicles',
    desc: 'Seasoned Pahadi drivers in Innova Crysta, 4x4 SUVs & Volvo sleeper coaches built for ghats.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent INR Pricing',
    desc: 'All tolls, state permits, inner-line passes & GST clarity upfront. Free 7-day date flex.',
  },
  {
    icon: PhoneCall,
    title: '24/7 En-Route SOS Desk',
    desc: 'Dedicated trip captain on WhatsApp & voice from your Delhi/Haridwar pickup till safe return.',
  },
];

export default function TrustAndPlanSection() {
  const [customState, setCustomState] = useState('Himachal Pradesh');
  const [customStyle, setCustomStyle] = useState('Family Vacation');
  const [customDays, setCustomDays] = useState('5–6 Days');
  const [customPhone, setCustomPhone] = useState('');
  const [customSubmitting, setCustomSubmitting] = useState(false);
  const [customError, setCustomError] = useState('');
  const [customSubmitted, setCustomSubmitted] = useState(false);

  const handleCustomSubmit = async (e) => {
    e.preventDefault();
    setCustomError('');
    const cleanPhone = customPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setCustomError('Please enter a valid 10-digit WhatsApp / mobile number.');
      return;
    }
    try {
      setCustomSubmitting(true);
      await submitCustomTripRequest({
        destinationRegion: customState,
        tripStyle: customStyle,
        durationRange: customDays,
        phone: cleanPhone.slice(-10),
      });
      setCustomSubmitted(true);
    } catch (err) {
      setCustomError(err.message || 'Could not submit request. Please try again.');
    } finally {
      setCustomSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      {/* 4-Pillar Trust Bar + Custom Itinerary Planner */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Why YatriSaathi */}
        <div className="rounded-[28px] bg-[#111814] p-6 text-white sm:rounded-[34px] sm:p-8 lg:col-span-7 lg:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#B4E61D]">
            <Sparkles className="h-3.5 w-3.5" />
            Why Indians Travel With YatriSaathi
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Built in Himachal. Trusted Across India.
          </h2>
          <p className="mt-2 text-sm text-white/75">
            Mountain travel isn’t like city holidays. From Atal Tunnel snow alerts to Kedarnath biometric passes, our local ground teams handle every detail.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#B4E61D]/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B4E61D] text-[#111814]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-3 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Quick Custom Trip Planner */}
        <div className="rounded-[28px] border border-[#D4DCB8] bg-[#F7F9EF] p-6 shadow-sm sm:rounded-[34px] sm:p-8 lg:col-span-5 lg:p-9">
          <span className="text-xs font-bold tracking-wider text-[#557012] uppercase">
            Tailored For Your Group
          </span>
          <h3 className="font-display mt-1 text-2xl font-bold text-[#111814]">
            Need a Custom Itinerary?
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#586456] sm:text-sm">
            Travelling with senior parents, a college group, or planning a surprise honeymoon? Get a free custom route plan in 20 minutes.
          </p>

          {customSubmitted ? (
            <div className="mt-6 rounded-2xl border border-[#B4E61D] bg-white p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#5D8708]" />
              <h4 className="font-display mt-3 text-lg font-bold text-[#111814]">
                Request Received!
              </h4>
              <p className="mt-1 text-xs text-[#586456]">
                Our Shimla route specialist will WhatsApp your custom <strong>{customState}</strong> ({customDays}) plan on{' '}
                <strong>+91 {customPhone}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCustomSubmitted(false);
                  setCustomPhone('');
                }}
                className="mt-4 rounded-full bg-[#111814] px-5 py-2 text-xs font-semibold text-[#B4E61D]"
              >
                Plan Another Trip
              </button>
            </div>
          ) : (
            <form onSubmit={handleCustomSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#424E3E]">Destination Region</label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {['Himachal Pradesh', 'Uttarakhand', 'Both States'].map((region) => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setCustomState(region)}
                      className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                        customState === region
                          ? 'bg-[#111814] text-[#B4E61D]'
                          : 'border border-[#D4DCB8] bg-white text-[#424E3E]'
                      }`}
                    >
                      {region.replace(' Pradesh', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#424E3E]">Trip Style</label>
                  <select
                    value={customStyle}
                    onChange={(e) => setCustomStyle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D4DCB8] bg-white px-3 py-2.5 text-xs font-semibold text-[#111814] outline-none"
                  >
                    <option>Family Vacation</option>
                    <option>Honeymoon Escape</option>
                    <option>Char Dham / Yatra</option>
                    <option>Friends Road Trip</option>
                    <option>Corporate Offsite</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#424E3E]">Duration</label>
                  <select
                    value={customDays}
                    onChange={(e) => setCustomDays(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D4DCB8] bg-white px-3 py-2.5 text-xs font-semibold text-[#111814] outline-none"
                  >
                    <option>3–4 Days</option>
                    <option>5–6 Days</option>
                    <option>7–9 Days</option>
                    <option>10+ Days Circuit</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#424E3E]">
                  Your WhatsApp / Mobile Number (+91)
                </label>
                <input
                  type="tel"
                  required
                  value={customPhone}
                  onChange={(e) => setCustomPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="mt-1 w-full rounded-xl border border-[#D4DCB8] bg-white px-4 py-2.5 text-sm text-[#111814] outline-none focus:border-[#111814]"
                />
              </div>

              {customError && <p className="text-xs font-semibold text-red-600">{customError}</p>}

              <button
                type="submit"
                disabled={customSubmitting}
                className="w-full rounded-full bg-[#B4E61D] py-3.5 text-sm font-bold text-[#111814] shadow-sm transition hover:bg-[#c5f336] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {customSubmitting ? 'Saving Request...' : 'Get Free Custom Quote on WhatsApp'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Best Time to Visit Calendar */}
      <div className="rounded-[28px] border border-[#D4DCB8] bg-[#F7F9EF] p-6 sm:rounded-[34px] sm:p-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#557012] uppercase">
              <CalendarDays className="h-4 w-4" />
              Seasonal Mountain Guide
            </span>
            <h3 className="font-display mt-1 text-2xl font-bold text-[#111814]">
              When to Visit Himachal &amp; Uttarakhand
            </h3>
          </div>
          <p className="text-xs text-[#586456]">Every season reveals a different Himalayan mood</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SEASON_GUIDE.map((s) => (
            <div key={s.season} className="rounded-2xl border border-[#E2E8CD] bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#ECF4CE] px-2.5 py-0.5 text-[11px] font-bold text-[#3C5609]">
                  {s.tag}
                </span>
                <span className="text-xs font-semibold text-[#586456]">{s.temp}</span>
              </div>
              <h4 className="font-display mt-3 text-base font-bold text-[#111814]">{s.season}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#586456]">{s.bestFor}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Indian Traveler Testimonials */}
      <div>
        <div className="text-center">
          <span className="text-xs font-bold tracking-wider text-[#465E0E] uppercase">
            Stories From The Mountains
          </span>
          <h3 className="font-display mt-1 text-2xl font-bold text-[#111814] sm:text-3xl">
            Loved by Travelers From Across India
          </h3>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-[24px] border border-[#DCE3C5] bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-[#B4E61D] text-[#B4E61D]" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#CBD5AA]" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#364234]">“{t.quote}”</p>
              </div>

              <div className="mt-5 border-t border-[#EFF3E3] pt-4">
                <p className="font-display text-sm font-bold text-[#111814]">{t.name}</p>
                <p className="text-xs text-[#5E6B5B]">
                  {t.city} • <span className="font-medium text-[#465E0E]">{t.trip}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
