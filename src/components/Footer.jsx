import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Instagram, MapPin, Phone, Star } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/siteData';
import { BrandCrest } from './BrandCrest';

export function Footer() {
  return (
    <footer className="bg-[#2B0A13] text-[#F4EAE2] pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandCrest size="md" dark />
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-[#FBF6F1]">
                  {SALON_INFO.name}
                </h3>
                <p className="text-xs tracking-[0.14em] text-[#DFBD7C] uppercase">
                  {SALON_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#E3D3CC]">
              Women-owned, ladies-only bridal makeup studio and beauty parlour in North NCL Colony,
              Kompally. {SALON_INFO.brandValues.join(' · ')}.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C79A4B]/35 bg-[#3E0C18] px-3.5 py-1.5 text-xs">
              <Star className="h-3.5 w-3.5 fill-[#DFBD7C] text-[#DFBD7C]" />
              <span className="font-semibold text-[#FBF6F1]">{SALON_INFO.rating.toFixed(1)}</span>
              <span className="text-[#E3D3CC]">({SALON_INFO.reviewCount} Google reviews)</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-[0.18em] text-[#DFBD7C] uppercase">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E3D3CC]">
              <li>
                <Link to="/" className="hover:text-[#DFBD7C] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#DFBD7C] transition-colors">
                  Services &amp; Menu
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#DFBD7C] transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/location" className="hover:text-[#DFBD7C] transition-colors">
                  Kompally Studio Location
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#DFBD7C] transition-colors">
                  Contact &amp; Enquiries
                </Link>
              </li>
              <li>
                <Link to="/owner/login" className="hover:text-[#DFBD7C] transition-colors">
                  Owner Portal (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#DFBD7C] uppercase">
              <Clock className="h-3.5 w-3.5" />
              Opening Hours
            </h4>
            <ul className="space-y-1.5 text-sm text-[#E3D3CC]">
              <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                <span>Mon – Sat</span>
                <span className="font-medium text-[#FBF6F1]">10:00 AM – 9:00 PM</span>
              </li>
              <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                <span>Sunday</span>
                <span className="font-medium text-[#FBF6F1]">3:00 PM – 9:00 PM</span>
              </li>
            </ul>
            <p className="mt-3 text-xs text-[#DFBD7C]/90">
              {SALON_INFO.planningNote}. Accepts {SALON_INFO.paymentMethods.join(', ')}.
            </p>
            <p className="mt-2 text-[11px] text-[#E3D3CC]/75">
              Note: {OPENING_HOURS[0].day}–{OPENING_HOURS[5].day} full-day studio hours; Sunday afternoon opening.
            </p>
          </div>

          {/* Contact & Social */}
          <div className="space-y-3 text-sm text-[#E3D3CC]">
            <h4 className="mb-4 text-xs font-semibold tracking-[0.18em] text-[#DFBD7C] uppercase">
              Visit &amp; Connect
            </h4>
            <p className="flex items-start gap-2.5 leading-relaxed">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFBD7C]" />
              <span>{SALON_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#DFBD7C]" />
              <a href={SALON_INFO.phoneHref} className="font-medium text-[#FBF6F1] hover:text-[#DFBD7C]">
                {SALON_INFO.phoneDisplay}
              </a>
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C79A4B]/40 px-3.5 py-1.5 text-xs font-medium text-[#FBF6F1] hover:border-[#DFBD7C] hover:text-[#DFBD7C]"
              >
                <Instagram className="h-3.5 w-3.5" />
                {SALON_INFO.instagramHandle}
              </a>
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C79A4B]/40 px-3.5 py-1.5 text-xs font-medium text-[#FBF6F1] hover:border-[#DFBD7C] hover:text-[#DFBD7C]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#C7B3AB] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SALON_INFO.name} · Kompally, Hyderabad.
          </p>
          <p>Interactive Demo Website · Online booking &amp; payments are simulated locally.</p>
        </div>
      </div>
    </footer>
  );
}
