import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Calendar,
  MapPin,
  Users,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { PACKAGES, TRAVEL_TIERS, formatINR } from '../data/toursData';
import { submitTourInquiry } from '../lib/inquiriesService';

export default function BookingModal({ isOpen, initialPackage, initialOptions, onClose, onConfirmBooking }) {
  const [step, setStep] = useState(1);
  const [selectedPkgId, setSelectedPkgId] = useState(initialPackage?.id || PACKAGES[0].id);
  const [tierId, setTierId] = useState(initialOptions?.tierId || 'comfort');
  const [pickupHub, setPickupHub] = useState('');
  const [travelDate, setTravelDate] = useState('2027-01-15');
  const [adults, setAdults] = useState(initialOptions?.travelers || 2);
  const [children, setChildren] = useState(0);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState(null);

  const selectedPkg = PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[0];
  const activeTier = TRAVEL_TIERS.find((t) => t.id === tierId) || TRAVEL_TIERS[0];

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setConfirmedRef(null);
      setFormError('');
      const pkg = initialPackage || PACKAGES[0];
      setSelectedPkgId(pkg.id);
      setPickupHub(pkg.pickupHubs[0]);
      setTierId(initialOptions?.tierId || 'comfort');
      setAdults(initialOptions?.travelers || 2);
    }
  }, [isOpen, initialPackage, initialOptions]);

  useEffect(() => {
    if (selectedPkg && !selectedPkg.pickupHubs.includes(pickupHub)) {
      setPickupHub(selectedPkg.pickupHubs[0]);
    }
  }, [selectedPkg, pickupHub]);

  if (!isOpen) return null;

  const perAdult = Math.round(selectedPkg.price * activeTier.multiplier);
  const perChild = Math.round(perAdult * 0.65);
  const totalAmount = adults * perAdult + children * perChild;

  const handleNextStep = () => {
    setFormError('');
    if (!travelDate) {
      setFormError('Please select a preferred travel start date.');
      return;
    }
    setStep(2);
  };

  const handleSubmitReservation = async (e) => {
    e.preventDefault();
    setFormError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!email.includes('@')) {
      setFormError('Please enter a valid email address for your booking voucher.');
      return;
    }

    const bookingId = `YS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
      id: bookingId,
      packageId: selectedPkg.id,
      packageTitle: selectedPkg.title,
      locationLabel: selectedPkg.locationLabel,
      duration: selectedPkg.duration,
      tierId: activeTier.id,
      tierName: activeTier.name,
      pickupHub,
      travelDate,
      adults,
      children,
      totalAmount,
      customerName: fullName.trim(),
      phone: cleanPhone.slice(-10),
      email: email.trim(),
      city: city.trim() || 'India',
      notes: notes.trim(),
      status: 'Inquiry Received',
      createdAt: new Date().toISOString(),
    };

    try {
      setIsSubmitting(true);
      await submitTourInquiry(newBooking);
      onConfirmBooking(newBooking);
      setConfirmedRef(newBooking);
      setStep(3);
    } catch (err) {
      setFormError(err.message || 'Could not save your inquiry right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] bg-[#FBFDF7] shadow-2xl sm:rounded-[32px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E3EAD0] bg-[#111814] px-6 py-4 text-white">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-[#B4E61D] uppercase">
              {step === 3 ? 'Inquiry Submitted' : `Step ${step} of 2 • Tour Package Inquiry`}
            </span>
            <h2 id="booking-modal-title" className="font-display text-lg font-bold sm:text-xl">
              {step === 3 ? 'Your Mountain Trip Inquiry Is Sent!' : 'Inquire About Your Mountain Journey'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-[#B4E61D] hover:text-[#111814]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {step === 1 && (
            <div className="space-y-5">
              {/* Package Selector */}
              <div>
                <label className="block text-xs font-bold tracking-wider text-[#4E5A4C] uppercase">
                  Choose Tour Package
                </label>
                <select
                  value={selectedPkgId}
                  onChange={(e) => setSelectedPkgId(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#D4DCB8] bg-white px-4 py-3 text-sm font-semibold text-[#111814] outline-none focus:border-[#111814]"
                >
                  {PACKAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.duration}) — {formatINR(p.price)}/pax
                    </option>
                  ))}
                </select>
              </div>

              {/* Departure City & Travel Date */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#4E5A4C] uppercase">
                    <MapPin className="h-3.5 w-3.5 text-[#658C0C]" />
                    Pickup / Departure Hub
                  </label>
                  <select
                    value={pickupHub}
                    onChange={(e) => setPickupHub(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#D4DCB8] bg-white px-4 py-3 text-sm font-medium text-[#111814] outline-none focus:border-[#111814]"
                  >
                    {selectedPkg.pickupHubs.map((hub) => (
                      <option key={hub} value={hub}>
                        {hub}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#4E5A4C] uppercase">
                    <Calendar className="h-3.5 w-3.5 text-[#658C0C]" />
                    Preferred Start Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    min="2026-12-13"
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#D4DCB8] bg-white px-4 py-3 text-sm font-medium text-[#111814] outline-none focus:border-[#111814]"
                  />
                </div>
              </div>

              {/* Travelers Counter */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E2E8CD] bg-white p-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#111814]">Adults (12+ yrs)</p>
                      <p className="text-[11px] text-[#5E6B5B]">{formatINR(perAdult)} / adult</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAdults((v) => Math.max(1, v - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFF3E3] font-bold text-[#111814] hover:bg-[#B4E61D]"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-sm font-bold">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults((v) => Math.min(20, v + 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFF3E3] font-bold text-[#111814] hover:bg-[#B4E61D]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8CD] bg-white p-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#111814]">Children (5–11 yrs)</p>
                      <p className="text-[11px] text-[#5E6B5B]">{formatINR(perChild)} / child</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setChildren((v) => Math.max(0, v - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFF3E3] font-bold text-[#111814] hover:bg-[#B4E61D]"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-sm font-bold">{children}</span>
                      <button
                        type="button"
                        onClick={() => setChildren((v) => Math.min(10, v + 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFF3E3] font-bold text-[#111814] hover:bg-[#B4E61D]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comfort Tier */}
              <div>
                <label className="block text-xs font-bold tracking-wider text-[#4E5A4C] uppercase">
                  Accommodation &amp; Vehicle Tier
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {TRAVEL_TIERS.map((tier) => {
                    const active = tierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setTierId(tier.id)}
                        className={`rounded-2xl border p-3 text-left transition ${
                          active
                            ? 'border-[#111814] bg-[#F1F6DE] ring-1 ring-[#111814]'
                            : 'border-[#E2E8CD] bg-white hover:border-[#B4E61D]'
                        }`}
                      >
                        <p className="text-xs font-bold text-[#111814]">{tier.name}</p>
                        <p className="mt-1 text-[11px] leading-snug text-[#586456]">{tier.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Estimated Total Strip */}
              <div className="rounded-2xl border border-[#DCE4C4] bg-[#F2F6E4] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#111814]">Flexible Itinerary &amp; Date Planning</p>
                    <p className="text-[11px] text-[#586456]">No advance payment needed to send an inquiry</p>
                  </div>
                  <span className="font-display text-lg font-extrabold text-[#111814]">
                    Estimated Total: {formatINR(totalAmount)}
                  </span>
                </div>
              </div>

              {formError && <p className="text-xs font-semibold text-red-600">{formError}</p>}

              <button
                type="button"
                onClick={handleNextStep}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B4E61D] py-3.5 text-sm font-bold text-[#111814] shadow-md transition hover:bg-[#c5f336]"
              >
                <span>Continue to Traveler Details</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmitReservation} className="space-y-4">
              <div className="rounded-2xl border border-[#DCE4C4] bg-[#F2F6E4] p-3.5 text-xs text-[#3C4A39]">
                <span className="font-bold text-[#111814]">{selectedPkg.title}</span> • {travelDate} •{' '}
                {adults} Adults{children > 0 ? `, ${children} Children` : ''} • {activeTier.name} •{' '}
                <strong className="text-[#111814]">Est. {formatINR(totalAmount)}</strong>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#4E5A4C]">Lead Traveler Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="mt-1 w-full rounded-xl border border-[#D4DCB8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#111814]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4E5A4C]">WhatsApp / Mobile (+91) *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="mt-1 w-full rounded-xl border border-[#D4DCB8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#111814]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#4E5A4C]">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@example.in"
                    className="mt-1 w-full rounded-xl border border-[#D4DCB8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#111814]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4E5A4C]">Home City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Mumbai / Delhi / Pune"
                    className="mt-1 w-full rounded-xl border border-[#D4DCB8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#111814]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4E5A4C]">
                  Special Preferences (Jain meals, senior care, honeymoon decor, bike add-on)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional: Tell our Shimla coordinator any dietary or travel preferences..."
                  className="mt-1 w-full rounded-xl border border-[#D4DCB8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#111814]"
                />
              </div>

              <div className="flex items-center gap-2 text-xs text-[#4E5A4C]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#658C0C]" />
                <span>Your inquiry reference is generated immediately. Our Shimla tour coordinator confirms availability &amp; stays within 30 mins.</span>
              </div>

              {formError && <p className="text-xs font-semibold text-red-600">{formError}</p>}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4DCB8] bg-white px-5 py-3 text-sm font-semibold text-[#111814] hover:bg-[#F2F6E4]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B4E61D] py-3.5 text-sm font-bold text-[#111814] shadow-md transition hover:bg-[#c5f336] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4" />
                  {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                </button>
              </div>
            </form>
          )}

          {step === 3 && confirmedRef && (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F4BD] text-[#3C5B06]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <p className="mt-4 text-xs font-bold tracking-wider text-[#557012] uppercase">
                Inquiry Reference: {confirmedRef.id}
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold text-[#111814]">
                Namaste {confirmedRef.customerName}, Your Inquiry Is Received!
              </h3>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#586456] sm:text-sm">
                We’ve saved your inquiry in <strong>My Trips</strong> and sent an itinerary copy to{' '}
                <strong>{confirmedRef.email}</strong>. Our Shimla desk will reach out on{' '}
                <strong>+91 {confirmedRef.phone}</strong> shortly.
              </p>

              <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#DCE4C4] bg-white p-4 text-left text-xs">
                <div className="flex justify-between py-1.5">
                  <span className="text-[#5E6B5B]">Package</span>
                  <span className="font-bold text-[#111814]">{confirmedRef.packageTitle}</span>
                </div>
                <div className="flex justify-between border-t border-[#EFF3E3] py-1.5">
                  <span className="text-[#5E6B5B]">Departure Date</span>
                  <span className="font-semibold text-[#111814]">{confirmedRef.travelDate}</span>
                </div>
                <div className="flex justify-between border-t border-[#EFF3E3] py-1.5">
                  <span className="text-[#5E6B5B]">Pickup Hub</span>
                  <span className="font-semibold text-[#111814]">{confirmedRef.pickupHub}</span>
                </div>
                <div className="flex justify-between border-t border-[#EFF3E3] py-1.5">
                  <span className="text-[#5E6B5B]">Travelers</span>
                  <span className="font-semibold text-[#111814]">
                    <Users className="mr-1 inline h-3.5 w-3.5" />
                    {confirmedRef.adults} Adults{confirmedRef.children > 0 ? `, ${confirmedRef.children} Kids` : ''}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#EFF3E3] py-1.5">
                  <span className="text-[#5E6B5B]">Status</span>
                  <span className="rounded-full bg-[#ECF4CE] px-2.5 py-0.5 font-bold text-[#3C5609]">
                    {confirmedRef.status}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#EFF3E3] pt-2">
                  <span className="font-bold text-[#111814]">Estimated Total</span>
                  <span className="font-display text-base font-extrabold text-[#111814]">
                    {formatINR(confirmedRef.totalAmount)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-[#111814] px-8 py-3 text-sm font-bold text-[#B4E61D] transition hover:bg-[#223026]"
              >
                Done &amp; Continue Exploring
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
