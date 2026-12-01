import React from 'react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/siteData';

export function LocationPage() {
  const mapEmbedSrc = `https://maps.google.com/maps?q=${SALON_INFO.coordinates.lat},${SALON_INFO.coordinates.lng}&z=16&output=embed`;

  return (
    <div className="pb-20">
      <section className="border-b border-[#C79A4B]/25 bg-[#F4EAE2]/65 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
            Visit Our Studio
          </p>
          <h1 className="mt-2 font-serif-display text-4xl font-semibold text-[#1F1719] sm:text-5xl">
            Location &amp; Opening Hours
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E4D52] sm:text-base">
            Conveniently located in North NCL Colony, Satyam Enclave, Kompally (moved from
            Chintal to Kompally, right beside Hamsa Homeopathy).
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#C79A4B]/30 bg-white p-6 shadow-sm">
              <h2 className="font-serif-display text-2xl font-semibold text-[#1F1719]">
                Studio Address
              </h2>
              <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-[#5E4D52]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5B1526]" />
                <span>{SALON_INFO.address}</span>
              </p>
              <p className="mt-2 rounded-xl bg-[#FBF6F1] px-4 py-2.5 text-xs text-[#5E4D52]">
                <strong className="text-[#5B1526]">Landmark:</strong> {SALON_INFO.landmark}
              </p>
              <p className="mt-2 text-xs text-[#8C6736]">Plus Code: {SALON_INFO.plusCode}</p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SALON_INFO.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5B1526] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FBF6F1] uppercase hover:bg-[#3E0C18]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#DFBD7C]" />
                  Get Directions
                </a>
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C79A4B]/50 px-5 py-2.5 text-xs font-semibold text-[#5B1526] hover:bg-[#F4EAE2]"
                >
                  Open in Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#C79A4B]/30 bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-serif-display text-2xl font-semibold text-[#1F1719]">
                <Clock className="h-5 w-5 text-[#C79A4B]" />
                Weekly Timings
              </h2>
              <ul className="mt-4 divide-y divide-[#C79A4B]/15 text-sm">
                {OPENING_HOURS.map((row) => (
                  <li key={row.day} className="flex items-center justify-between py-2.5">
                    <span className="font-medium text-[#1F1719]">{row.day}</span>
                    <span className="text-[#5E4D52]">{row.hours}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-[#C79A4B]/20 pt-4">
                <p className="text-xs font-semibold tracking-widest text-[#8C6736] uppercase">
                  Appointment Phone
                </p>
                <a
                  href={SALON_INFO.phoneHref}
                  className="mt-1 inline-flex items-center gap-2 text-lg font-semibold text-[#5B1526] hover:underline"
                >
                  <Phone className="h-4 w-4 text-[#C79A4B]" />
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Map + Exterior Photo */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#C79A4B]/30 bg-white shadow-sm">
              <iframe
                title="T&D Makeup and Beauty Parlour Kompally Location Map"
                src={mapEmbedSrc}
                className="h-[380px] w-full border-0 sm:h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#C79A4B]/30 bg-white shadow-sm sm:flex">
              <img
                src="/images/td-makeup-exterior-01.jpg"
                alt="T&D Bridal Makeup and Beauty Parlour exterior signboard in Kompally"
                loading="lazy"
                className="h-52 w-full object-cover sm:h-auto sm:w-64"
              />
              <div className="p-6">
                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#8C6736] uppercase">
                  Storefront Guide
                </span>
                <h3 className="mt-1 font-serif-display text-2xl font-semibold text-[#1F1719]">
                  Look for our white &amp; gold banner
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E4D52]">
                  Located directly above Hamsa Homeopathy on Vegetable Market Road in North NCL
                  Colony, Satyam Enclave. Call {SALON_INFO.phoneDisplay} if you need help finding
                  the entrance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
