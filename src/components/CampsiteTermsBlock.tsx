import React, { useState } from 'react';
import {
  ClipboardCheck,
  CalendarX2,
  FileText,
  BadgeCheck,
  Flame,
  Utensils,
  Car,
  ShieldAlert,
  AlertTriangle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface CampsiteTermsBlockProps {
  defaultExpanded?: boolean;
}

export const CampsiteTermsBlock: React.FC<CampsiteTermsBlockProps> = ({
  defaultExpanded = true
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="rounded-3xl border border-amber-400/25 bg-gradient-to-b from-[#0E1621] via-[#0B121B] to-[#090E15] text-white shadow-2xl overflow-hidden">
      {/* Header Banner */}
      <div className="px-6 py-5 sm:px-8 sm:py-6 bg-gradient-to-r from-[#131E2E] via-[#0F1926] to-[#131E2E] border-b border-amber-400/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-2">
            <span>Wiktrip Campsite · The Hornbill Music Festival 2026</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-amber-300 uppercase">
            Campsite Terms & Conditions
          </h3>
          <p className="text-xs text-neutral-300 mt-1">
            1 December – 12 December 2026 · Kisama Heritage Village, Kohima, Nagaland
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-colors cursor-pointer shrink-0"
        >
          <span>{isExpanded ? 'Hide Details' : 'Read Full Terms & Conditions'}</span>
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Main Two-Column Grid */}
      {isExpanded && (
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* LEFT COLUMN */}
          <div className="space-y-6">
            {/* 1. Booking & Payment */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-400 text-[#0B0D0C] flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h4 className="px-3 py-1 rounded bg-amber-400 text-[#0B0D0C] font-display text-xs sm:text-sm font-black uppercase tracking-wide">
                  Booking & Payment
                </h4>
              </div>
              <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-200 leading-relaxed pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold mt-0.5">•</span>
                  <span>
                    A <strong className="text-white">50% advance payment</strong> is mandatory to initiate and confirm a booking.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold mt-0.5">•</span>
                  <div>
                    <span>A booking receipt will be issued, clearly mentioning:</span>
                    <ul className="mt-1 space-y-1 text-neutral-300 pl-3">
                      <li>– Total booking amount</li>
                      <li>– Advance amount paid (50%)</li>
                      <li>– Balance amount to be paid at the campsite</li>
                    </ul>
                  </div>
                </li>
              </ul>
            </div>

            {/* 2. Cancellation / Modification / Refund */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-400 text-[#0B0D0C] flex items-center justify-center shrink-0">
                  <CalendarX2 className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h4 className="px-3 py-1 rounded bg-amber-400 text-[#0B0D0C] font-display text-xs sm:text-sm font-black uppercase tracking-wide">
                  Cancellation / Modification / Refund
                </h4>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-neutral-200 leading-relaxed pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold mt-0.5">•</span>
                  <span>
                    Once a booking is confirmed, <strong className="text-white">no cancellation, modification, or refund will be entertained</strong> — from any mode (call, message, email, or any other channel), including last-minute or one day before arrival.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold mt-0.5">•</span>
                  <span>
                    Bookings are accepted after sharing complete campsite details (including videos, images, and all relevant information) and only upon the guest&apos;s confirmation.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold mt-0.5">•</span>
                  <span>
                    We reserve the tent/slot for your selected date, and do not accept other bookings for the same. In case of cancellation, this results in a direct loss for us, which cannot be recovered.
                  </span>
                </li>
              </ul>
              <div className="mt-2 px-4 py-2.5 rounded-full bg-amber-400 text-[#0B0D0C] text-xs font-extrabold text-center flex items-center justify-center gap-2 shadow-sm">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Therefore, all bookings are non-refundable under any circumstances.</span>
              </div>
            </div>

            {/* 3. Information Required for Booking */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-400 text-[#0B0D0C] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h4 className="px-3 py-1 rounded bg-amber-400 text-[#0B0D0C] font-display text-xs sm:text-sm font-black uppercase tracking-wide">
                  Information Required For Booking
                </h4>
              </div>
              <p className="text-xs sm:text-[13px] text-neutral-300">
                To create a booking, we collect the following details:
              </p>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-neutral-200 leading-relaxed pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Lead Guest Name (in whose name the booking will be made)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Total Number of Guests</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Expected Arrival Time in Kohima</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Check-in Date and Check-out Date</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Selected Accommodation / Tent Option</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <div>
                    <span>Chosen Package:</span>
                    <div className="text-amber-300 font-semibold mt-0.5">
                      – Stay Only &nbsp;|&nbsp; Stay with Breakfast &nbsp;|&nbsp; Stay with Breakfast &amp; Dinner
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Any Special Requirement (will be accepted or declined based on feasibility)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* 4. Inner Line Permit (ILP) */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-400 text-[#0B0D0C] flex items-center justify-center shrink-0">
                  <BadgeCheck className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h4 className="px-3 py-1 rounded bg-amber-400 text-[#0B0D0C] font-display text-xs sm:text-sm font-black uppercase tracking-wide">
                  Inner Line Permit (ILP)
                </h4>
              </div>
              <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-200 leading-relaxed pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold mt-0.5">•</span>
                  <span>Inner Line Permit (ILP) is mandatory for all guests visiting Nagaland.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold mt-0.5">•</span>
                  <span>We will assist and guide you in the ILP application process, if required.</span>
                </li>
              </ul>
            </div>

            {/* 5. Campfire */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-400 text-[#0B0D0C] flex items-center justify-center shrink-0">
                  <Flame className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h4 className="px-3 py-1 rounded bg-amber-400 text-[#0B0D0C] font-display text-xs sm:text-sm font-black uppercase tracking-wide">
                  Campfire
                </h4>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-neutral-200 leading-relaxed pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Campfire is available at the campsite.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>
                    Charge: <strong className="text-white">₹70 per person (up to 4 hours)</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>T&amp;C apply.</span>
                </li>
              </ul>
            </div>

            {/* 6. Food Court */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-400 text-[#0B0D0C] flex items-center justify-center shrink-0">
                  <Utensils className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h4 className="px-3 py-1 rounded bg-amber-400 text-[#0B0D0C] font-display text-xs sm:text-sm font-black uppercase tracking-wide">
                  Food Court
                </h4>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-neutral-200 leading-relaxed pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>
                    A food court is available at the campsite, serving Breakfast, Lunch, Dinner, and Beverages.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Both Veg and Non-Veg options are available.</span>
                </li>
              </ul>
            </div>

            {/* 7. Pickup & Drop */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-400 text-[#0B0D0C] flex items-center justify-center shrink-0">
                  <Car className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h4 className="px-3 py-1 rounded bg-amber-400 text-[#0B0D0C] font-display text-xs sm:text-sm font-black uppercase tracking-wide">
                  Pickup &amp; Drop
                </h4>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-neutral-200 leading-relaxed pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Pickup and drop facilities can be arranged on request.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>T&amp;C apply.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>
                    It is recommended to book in advance with a certain amount, which goes directly to the driver.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Please share your exact arrival date and time at the time of request.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>
                    During the festival season, drivers are often fully booked. Last-minute requests may not be possible, and we will not be responsible in such cases.
                  </span>
                </li>
              </ul>
            </div>

            {/* 8. Guest Responsibilities */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-400 text-[#0B0D0C] flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h4 className="px-3 py-1 rounded bg-amber-400 text-[#0B0D0C] font-display text-xs sm:text-sm font-black uppercase tracking-wide">
                  Guest Responsibilities
                </h4>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-neutral-200 leading-relaxed pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>
                    Guests are responsible for the safety of their personal belongings and valuables at the campsite.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Ensure you do not have any major sickness or existing health issues before visiting.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>
                    The weather is cold and the region is at a high altitude. We are not responsible for any health issues or medical emergencies during your stay.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
