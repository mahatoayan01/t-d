import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarHeart, Search, Sparkles } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/siteData';
import { useBooking } from '../context/BookingContext';
import { ServiceCard } from '../components/ServiceCard';

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { selectedServices } = useBooking();

  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchesCat =
        selectedCategory === 'All' || service.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="pb-20">
      {/* Header Banner */}
      <section className="border-b border-[#C79A4B]/25 bg-[#F4EAE2]/65 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C79A4B]/40 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#5B1526] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#C79A4B]" />
            Only for Ladies · Kompally Studio
          </div>
          <h1 className="mt-4 font-serif-display text-4xl font-semibold text-[#1F1719] sm:text-5xl">
            Services &amp; Menu
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E4D52] sm:text-base">
            Explore bridal makeup, saree pre-pleating &amp; draping, hair styling, facials, waxing,
            threading, and manicure care. Add one or more services to reserve your slot.
          </p>

          {/* Search & Category Pills */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === category
                      ? 'bg-[#5B1526] text-[#FBF6F1] shadow-sm'
                      : 'border border-[#C79A4B]/35 bg-white text-[#5E4D52] hover:border-[#5B1526] hover:text-[#5B1526]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6736]" />
              <input
                id="services-search"
                name="servicesSearch"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bridal, saree, facial..."
                aria-label="Search services"
                className="w-full rounded-full border border-[#C79A4B]/40 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1F1719] placeholder:text-[#8C7B80] focus:border-[#5B1526] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {selectedServices.length > 0 && (
          <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C79A4B]/40 bg-[#3E0C18] px-6 py-4 text-[#FBF6F1] sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#DFBD7C] uppercase">
                Booking Tray
              </p>
              <p className="mt-0.5 text-sm">
                <strong>{selectedServices.length}</strong>{' '}
                {selectedServices.length === 1 ? 'service' : 'services'} ready for your appointment
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-[#DFBD7C] px-5 py-2.5 text-xs font-bold tracking-wider text-[#2B0A13] uppercase hover:bg-[#FBF6F1]"
            >
              <CalendarHeart className="h-4 w-4" />
              Proceed to Booking
            </Link>
          </div>
        )}

        {filteredServices.length === 0 ? (
          <div className="rounded-2xl border border-[#C79A4B]/25 bg-white p-12 text-center">
            <p className="font-serif-display text-2xl font-semibold text-[#1F1719]">
              No matching services found
            </p>
            <p className="mt-2 text-sm text-[#5E4D52]">
              Try clearing your search or choosing another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 rounded-full bg-[#5B1526] px-5 py-2 text-xs font-semibold text-[#FBF6F1]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} variant="arched" />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
