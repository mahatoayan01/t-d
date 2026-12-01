import React from 'react';
import { Check, Clock, Plus } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export function ServiceCard({ service, variant = 'arched' }) {
  const { cartIds, toggleServiceInBooking } = useBooking();
  const isAdded = cartIds.includes(service.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#C79A4B]/25 bg-white shadow-[0_8px_30px_rgba(62,12,24,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(91,21,38,0.1)]">
      <div className="p-3 pb-0">
        <div
          className={`relative aspect-[4/5] w-full overflow-hidden bg-[#F4EAE2] ${
            variant === 'arched' ? 'arch-mask-sm' : 'rounded-xl'
          }`}
        >
          <img
            src={service.image}
            alt={service.alt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {service.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-[#3E0C18]/90 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#DFBD7C] uppercase backdrop-blur-sm">
              {service.badge}
            </span>
          )}
          {service.sampleImage && (
            <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#FBF6F1]/90 px-2.5 py-0.5 text-[10px] font-medium text-[#5E4D52] backdrop-blur-sm">
              Sample reference photo
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 pt-4">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] font-medium tracking-wider text-[#8C6736] uppercase">
          <span>{service.category}</span>
          <span className="inline-flex items-center gap-1 text-[#5E4D52]">
            <Clock className="h-3 w-3 text-[#C79A4B]" />
            {service.duration}
          </span>
        </div>

        <h3 className="font-serif-display text-xl font-semibold leading-snug text-[#1F1719]">
          {service.name}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5E4D52]">
          {service.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#C79A4B]/20 pt-4">
          <div>
            <span className="block text-[10px] font-semibold tracking-widest text-[#8C6736] uppercase">
              Price
            </span>
            <span
              className={`text-sm font-semibold ${
                typeof service.price === 'number'
                  ? 'text-[#5B1526]'
                  : 'italic text-[#7D6167]'
              }`}
            >
              {service.priceLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleServiceInBooking(service.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              isAdded
                ? 'bg-[#5B1526] text-[#FBF6F1] shadow-sm'
                : 'border border-[#5B1526]/30 bg-[#FBF6F1] text-[#5B1526] hover:bg-[#5B1526] hover:text-[#FBF6F1]'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#DFBD7C]" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Add to booking
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
