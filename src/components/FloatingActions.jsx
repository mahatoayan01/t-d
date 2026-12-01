import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarHeart, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/siteData';
import { useBooking } from '../context/BookingContext';

export function FloatingActions() {
  const { selectedServices } = useBooking();
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    SALON_INFO.whatsappPrefill
  )}`;

  return (
    <>
      {/* Desktop / Tablet Floating Call & WhatsApp Pill */}
      <div className="fixed bottom-20 right-4 z-30 flex flex-col gap-2.5 md:bottom-6 md:right-6">
        <a
          href={SALON_INFO.phoneHref}
          aria-label={`Call ${SALON_INFO.name} at ${SALON_INFO.phoneDisplay}`}
          className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#C79A4B]/40 bg-[#FBF6F1] text-[#5B1526] shadow-lg transition hover:scale-105 hover:bg-[#5B1526] hover:text-[#FBF6F1] md:flex"
          title={`Call ${SALON_INFO.phoneDisplay}`}
        >
          <Phone className="h-4 w-4" />
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1FB857]"
          title="WhatsApp T&D Parlour"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>

      {/* Sticky Mobile "Book Now" Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C79A4B]/30 bg-[#FBF6F1]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <a
            href={SALON_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#5B1526]/25 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#5B1526]"
          >
            <Phone className="h-3.5 w-3.5" />
            Call
          </a>
          <Link
            to="/book"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#5B1526] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#FBF6F1] uppercase shadow-sm"
          >
            <CalendarHeart className="h-4 w-4 text-[#DFBD7C]" />
            <span>
              Book Now
              {selectedServices.length > 0 ? ` (${selectedServices.length})` : ''}
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}
