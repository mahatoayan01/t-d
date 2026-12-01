import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CalendarHeart, Menu, ShieldCheck, X } from 'lucide-react';
import { SALON_INFO } from '../data/siteData';
import { useBooking } from '../context/BookingContext';
import { BrandCrest } from './BrandCrest';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedServices, isOwnerAuthenticated } = useBooking();
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/location', label: 'Location' },
    { to: '/contact', label: 'Contact' },
  ];

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${
      isActive
        ? 'text-[#5B1526] underline decoration-[#C79A4B] decoration-2 underline-offset-8'
        : 'text-[#4B3A3F] hover:text-[#5B1526]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#C79A4B]/25 bg-[#FBF6F1]/95 backdrop-blur-md">
      {/* Subtle Ladies-Only Studio Top Strip */}
      <div className="bg-[#3E0C18] px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.16em] text-[#F4EAE2] uppercase">
        <span>{SALON_INFO.audienceBadge}</span>
        <span className="mx-2 text-[#DFBD7C]">•</span>
        <span className="hidden sm:inline">Kompally, Hyderabad · Call {SALON_INFO.phoneDisplay}</span>
        <span className="sm:hidden">Kompally · {SALON_INFO.phoneDisplay}</span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 group"
        >
          <BrandCrest />
          <div className="leading-tight">
            <span className="block font-serif-display text-lg font-semibold tracking-tight text-[#1F1719] sm:text-xl">
              T&amp;D Makeup
            </span>
            <span className="block text-[10px] font-medium tracking-[0.18em] text-[#7D6167] uppercase">
              &amp; Beauty Parlour
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to={isOwnerAuthenticated ? '/owner' : '/owner/login'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
              location.pathname.startsWith('/owner')
                ? 'border-[#5B1526] bg-[#5B1526]/10 text-[#5B1526]'
                : 'border-[#C79A4B]/40 text-[#5E4D52] hover:border-[#5B1526] hover:text-[#5B1526]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#C79A4B]" />
            {isOwnerAuthenticated ? 'Owner Dashboard' : 'Owner Login'}
          </Link>

          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-[#5B1526] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FBF6F1] uppercase shadow-sm transition hover:bg-[#3E0C18]"
          >
            <CalendarHeart className="h-4 w-4 text-[#DFBD7C]" />
            <span>Book Now</span>
            {selectedServices.length > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C79A4B] px-1.5 text-[11px] font-bold text-[#1F1719]">
                {selectedServices.length}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="inline-flex items-center justify-center rounded-full border border-[#C79A4B]/40 p-2 text-[#1F1719] md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#C79A4B]/20 bg-[#FBF6F1] px-4 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-base font-medium transition ${
                    isActive
                      ? 'bg-[#5B1526] text-[#FBF6F1]'
                      : 'text-[#1F1719] hover:bg-[#F4EAE2]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center justify-between rounded-xl border border-[#C79A4B]/40 bg-[#F4EAE2] px-4 py-3 text-sm font-semibold text-[#5B1526]"
            >
              <span>Book Appointment</span>
              <span className="rounded-full bg-[#5B1526] px-2.5 py-0.5 text-xs text-[#FBF6F1]">
                {selectedServices.length} selected
              </span>
            </Link>
            <Link
              to={isOwnerAuthenticated ? '/owner' : '/owner/login'}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-[#5E4D52] hover:bg-[#F4EAE2]"
            >
              <ShieldCheck className="h-4 w-4 text-[#C79A4B]" />
              {isOwnerAuthenticated ? 'Owner Dashboard (Demo)' : 'Owner Login (Demo)'}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
