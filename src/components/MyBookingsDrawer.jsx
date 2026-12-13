import React from 'react';
import { X, Calendar, MapPin, Users, Trash2, Compass } from 'lucide-react';
import { formatINR } from '../data/toursData';

export default function MyBookingsDrawer({ isOpen, onClose, bookings, onCancelBooking }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs" role="dialog" aria-modal="true">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FBFDF7] shadow-2xl">
        <div className="flex items-center justify-between bg-[#111814] px-6 py-5 text-white">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-[#B4E61D] uppercase">
              Your Inquiries
            </span>
            <h2 className="font-display text-xl font-bold">My Trip Inquiries</h2>
          </div>
          <button
            type="button"
            aria-label="Close bookings drawer"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#B4E61D] hover:text-[#111814]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {bookings.length === 0 ? (
            <div className="mt-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ECF3D5] text-[#4E6B12]">
                <Compass className="h-7 w-7" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-[#111814]">No trip inquiries yet</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5E6B5B]">
                Choose any Himachal or Uttarakhand package and click Send Inquiry to submit your trip request.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-[#DCE4C4] bg-white p-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-[#557012]">{b.id}</span>
                      <h3 className="font-display text-base font-bold text-[#111814]">
                        {b.packageTitle}
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#ECF4CE] px-2.5 py-0.5 text-[10px] font-bold text-[#3C5609]">
                      {b.status}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs text-[#4E5A4C]">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#658C0C]" />
                      {b.travelDate} • {b.duration}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#658C0C]" />
                      Pickup: {b.pickupHub}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#658C0C]" />
                      {b.customerName} ({b.adults} Adults{b.children > 0 ? `, ${b.children} Kids` : ''}) • {b.tierName}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#EFF3E3] pt-3">
                    <div>
                      <p className="text-[11px] text-[#6B7768]">Estimated Total</p>
                      <p className="font-display text-sm font-extrabold text-[#111814]">
                        {formatINR(b.totalAmount)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
