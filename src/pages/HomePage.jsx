import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarHeart,
  ChevronDown,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  Quote,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  BRAND_BRIEF,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  INSTAGRAM_POSTS,
  OPENING_HOURS,
  PACKAGES,
  REVIEWS,
  SALON_INFO,
  SERVICES,
  TEAM_MEMBERS,
  TRUST_PILLARS,
} from '../data/siteData';
import { useBooking } from '../context/BookingContext';
import { ServiceCard } from '../components/ServiceCard';

const HOME_SERVICE_TABS = [
  'Popular',
  'Bridal',
  'Makeup',
  'Saree Draping & Pre-Pleating',
  'Hair & Styling',
  'Skin & Facials',
];

const GALLERY_FILTERS = ['All', 'Bridal & Reception', 'Hair & Poola Jada', 'Saree Pre-Pleating'];

export function HomePage() {
  const [activeServiceTab, setActiveServiceTab] = useState('Popular');
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const { addPackageToBooking } = useBooking();
  const navigate = useNavigate();

  const visibleServices =
    activeServiceTab === 'Popular'
      ? SERVICES.filter((s) => s.popular).slice(0, 6)
      : SERVICES.filter((s) => s.category === activeServiceTab);

  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const handleBookPackage = (pkg) => {
    addPackageToBooking(pkg.serviceIds);
    navigate('/book');
  };

  return (
    <div className="overflow-x-clip">
      {/* 1. EDITORIAL ASYMMETRIC HERO WITH ARCHED BRIDAL FRAME */}
      <section className="relative bg-[#FBF6F1] pb-16 pt-10 sm:pb-24 sm:pt-14">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="animate-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C79A4B]/40 bg-[#F4EAE2] px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#5B1526] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C79A4B]" />
              <span>Kompally, Hyderabad · Only for Ladies</span>
            </div>

            <h1 className="mt-6 font-serif-display text-5xl font-semibold leading-[1.04] tracking-tight text-[#1F1719] sm:text-6xl lg:text-[4.25rem]">
              {SALON_INFO.heroHeadlinePrefix}{' '}
              <span className="italic font-normal text-[#5B1526]">
                {SALON_INFO.heroHeadlineItalic}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5E4D52] sm:text-lg">
              {BRAND_BRIEF}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#5B1526] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FBF6F1] shadow-md transition hover:bg-[#3E0C18]"
              >
                <CalendarHeart className="h-4 w-4 text-[#DFBD7C]" />
                Book Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#C79A4B] bg-white/70 px-7 py-3.5 text-sm font-semibold text-[#5B1526] transition hover:bg-[#F4EAE2]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Verified Maps Trust Pill */}
            <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-[#C79A4B]/25 pt-6">
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl border border-[#C79A4B]/30 bg-white px-4 py-2.5 shadow-sm transition hover:border-[#5B1526]/40"
              >
                <div className="flex items-center gap-0.5 text-[#C79A4B]">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#C79A4B]" />
                  ))}
                </div>
                <div className="text-left">
                  <span className="block text-sm font-bold text-[#1F1719]">
                    {SALON_INFO.rating.toFixed(1)} · {SALON_INFO.reviewCount} Reviews
                  </span>
                  <span className="block text-[11px] text-[#5E4D52]">
                    Verified on Google Maps
                  </span>
                </div>
              </a>

              <div className="text-xs leading-relaxed text-[#5E4D52]">
                <span className="block font-semibold text-[#1F1719]">
                  {SALON_INFO.tagline}
                </span>
                <span>In-studio &amp; on-site bridal bookings</span>
              </div>
            </div>
          </div>

          {/* Right Arched Bridal Showcase + Overlapping Saree Pre-Pleating Card */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-lg">
            <div className="relative">
              {/* Hairline Gold Offset Border */}
              <div
                className="arch-mask absolute -right-3 -top-3 bottom-3 left-3 border border-[#C79A4B]/60"
                aria-hidden="true"
              />
              <div className="arch-mask relative aspect-[3/4] overflow-hidden bg-[#F4EAE2] shadow-xl">
                <img
                  src="/images/td-makeup-bridal-braid-02.jpg"
                  alt="South Indian bridal hair styling with gold jada billalu medallions and purple-pink Kanjeevaram saree by T&D"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B0A13]/85 via-[#2B0A13]/25 to-transparent p-6 pt-16 text-[#FBF6F1]">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#DFBD7C] uppercase">
                    Real Studio Craft
                  </p>
                  <p className="font-serif-display text-2xl font-medium">
                    Traditional Bridal &amp; Jada Billalu Styling
                  </p>
                </div>
              </div>

              {/* Overlapping Inset Detail Card */}
              <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#C79A4B]/40 bg-white p-3 shadow-lg sm:absolute sm:-bottom-6 sm:-left-10 sm:mt-0 sm:w-72">
                <img
                  src="/images/td-makeup-saree-prepleating-01.jpg"
                  alt="Neatly pre-pleated Kanjeevaram silk sarees by T&D Kompally"
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold tracking-widest text-[#8C6736] uppercase">
                    Saree Pre-Pleating
                  </span>
                  <p className="truncate font-serif-display text-lg font-semibold text-[#1F1719]">
                    Box &amp; Hanger Fold
                  </p>
                  <p className="text-xs font-semibold text-[#5B1526]">₹300 per saree</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST PILLARS STRIP */}
      <section className="border-y border-[#C79A4B]/25 bg-[#F4EAE2]/70 py-8">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST_PILLARS.map((pillar, idx) => (
            <div key={pillar.title} className="flex items-start gap-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C79A4B]/50 bg-[#FBF6F1] font-serif-display text-sm font-semibold text-[#5B1526]">
                0{idx + 1}
              </span>
              <div>
                <h2 className="font-serif-display text-lg font-semibold text-[#1F1719]">
                  {pillar.title}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5E4D52]">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT / STUDIO SANCTUARY */}
      <section id="about" className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[#C79A4B]/30 bg-white shadow-sm">
                <img
                  src="/images/td-makeup-logo-wall-01.jpg"
                  alt="T&D Makeup Studio and Beauty Parlour circular gold-rimmed emblem wall panel"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="rounded-2xl border border-[#C79A4B]/30 bg-[#3E0C18] p-4 text-[#FBF6F1]">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#DFBD7C] uppercase">
                  Studio Motto
                </p>
                <p className="mt-1 font-serif-display text-lg">
                  {SALON_INFO.brandValues.join(' · ')}
                </p>
              </div>
            </div>
            <div className="pt-8">
              <div className="overflow-hidden rounded-2xl border border-[#C79A4B]/30 bg-white shadow-sm">
                <img
                  src="/images/td-makeup-interior-01.jpg"
                  alt="Inside T&D Makeup and Beauty Parlour studio showing mirror, styling tools, and frosted glass partitions"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-center text-xs text-[#5E4D52]">
                Calm, private ladies-only studio in Satyam Enclave, Kompally
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
              Our Studio Story
            </p>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold leading-tight text-[#1F1719] sm:text-5xl">
              A warm, unhurried haven crafted{' '}
              <span className="italic font-normal text-[#5B1526]">only for ladies</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#5E4D52]">
              Led by founder and makeup artist <strong className="text-[#1F1719]">Triveni</strong>,
              T&amp;D Makeup and Beauty Parlour recently moved from Chintal into a bright, peaceful
              ground-floor studio in <strong className="text-[#1F1719]">North NCL Colony, Kompally</strong>{' '}
              (right beside Hamsa Homeopathy on Vegetable Market Road).
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5E4D52]">
              Clients visit us for natural, breathable bridal and party makeup that lasts all day,
              impeccably pre-pleated Kanjeevaram sarees, painless waxing, relaxing facials, and
              patient one-on-one consultations where your preferences always come first.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {SALON_INFO.serviceModes.map((mode) => (
                <div
                  key={mode}
                  className="rounded-xl border border-[#C79A4B]/30 bg-[#F4EAE2]/60 px-4 py-3 text-sm font-medium text-[#1F1719]"
                >
                  {mode}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. POPULAR SERVICES (TABBED ARCHED GRID) */}
      <section className="border-t border-[#C79A4B]/20 bg-[#F4EAE2]/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
                Curated Menu
              </p>
              <h2 className="mt-2 font-serif-display text-4xl font-semibold text-[#1F1719] sm:text-5xl">
                Signature Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B1526] underline decoration-[#C79A4B] underline-offset-8 hover:text-[#3E0C18]"
            >
              View full service menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {HOME_SERVICE_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveServiceTab(tab)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                  activeServiceTab === tab
                    ? 'bg-[#5B1526] text-[#FBF6F1] shadow-sm'
                    : 'border border-[#C79A4B]/35 bg-white text-[#5E4D52] hover:border-[#5B1526] hover:text-[#5B1526]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <ServiceCard key={service.id} service={service} variant="arched" />
            ))}
          </div>
        </div>
      </section>

      {/* 5. PACKAGES & OFFERS (DEEP BURGUNDY CONTRAST BAND) */}
      <section className="bg-[#3E0C18] py-16 text-[#FBF6F1] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#DFBD7C] uppercase">
              Bridal, Festive &amp; Trousseau Offers
            </p>
            <h2 className="mt-2 font-serif-display text-4xl font-semibold sm:text-5xl">
              Packages tailored for your celebration
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#E3D3CC] sm:text-base">
              Includes our verified Kompally studio combo offer alongside customizable bridal and
              trousseau saree bundles.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition ${
                  pkg.featured
                    ? 'border-[#DFBD7C] bg-[#5B1526] shadow-2xl'
                    : 'border-[#C79A4B]/30 bg-[#2B0A13]/70'
                }`}
              >
                <div>
                  <span className="inline-block rounded-full border border-[#DFBD7C]/40 bg-[#2B0A13]/50 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#DFBD7C] uppercase">
                    {pkg.tag}
                  </span>
                  <h3 className="mt-4 font-serif-display text-2xl font-semibold text-[#FBF6F1]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-2xl font-bold text-[#DFBD7C]">{pkg.priceLabel}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#E3D3CC]">
                    {pkg.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-sm text-[#F4EAE2]">
                    {pkg.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFBD7C]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookPackage(pkg)}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#DFBD7C] px-5 py-3 text-xs font-bold tracking-wider text-[#2B0A13] uppercase transition hover:bg-[#FBF6F1]"
                >
                  Select Package &amp; Book
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WORK GALLERY / TRANSFORMATIONS */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
                Real Client Portfolio
              </p>
              <h2 className="mt-2 font-serif-display text-4xl font-semibold text-[#1F1719] sm:text-5xl">
                Bridal, Hair &amp; Saree Work Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setGalleryFilter(f)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    galleryFilter === f
                      ? 'bg-[#5B1526] text-[#FBF6F1]'
                      : 'border border-[#C79A4B]/35 bg-white text-[#5E4D52] hover:border-[#5B1526]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative overflow-hidden rounded-2xl border border-[#C79A4B]/25 bg-[#F4EAE2] text-left shadow-sm"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="inset-x-0 bottom-0 bg-gradient-to-t from-[#1F1719]/85 via-[#1F1719]/25 to-transparent p-5 pt-14 text-white sm:absolute">
                  <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#DFBD7C] uppercase">
                    {item.category}
                  </span>
                  <span className="mt-0.5 block font-serif-display text-xl font-medium">
                    {item.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MEET THE TEAM (REAL FOUNDER + NEUTRAL PLACEHOLDERS — NO FAKE PORTRAITS) */}
      <section className="border-t border-[#C79A4B]/20 bg-[#F4EAE2]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
              Studio Artists
            </p>
            <h2 className="mt-2 font-serif-display text-4xl font-semibold text-[#1F1719] sm:text-5xl">
              Meet the Team
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E4D52]">
              Warm, patient hands behind every bridal look, haircut, and pre-pleated silk saree.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="flex flex-col items-center rounded-2xl border border-[#C79A4B]/30 bg-white p-8 text-center shadow-sm"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C79A4B] bg-[#3E0C18] font-serif-display text-2xl font-semibold text-[#DFBD7C]">
                  {member.initials}
                </div>
                <h3
                  className={`mt-5 font-serif-display text-2xl font-semibold ${
                    member.isPlaceholder ? 'italic text-[#7D6167]' : 'text-[#1F1719]'
                  }`}
                >
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[#5B1526] uppercase">
                  {member.role}
                </p>
                <p className="mt-3 text-xs font-medium text-[#8C6736]">{member.specialty}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5E4D52]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OPENING HOURS & KOMPALLY STUDIO LOCATION STRIP */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 overflow-hidden rounded-3xl border border-[#C79A4B]/30 bg-white shadow-sm lg:grid-cols-12">
            <div className="p-8 sm:p-10 lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
                Opening Hours &amp; Visit Us
              </p>
              <h2 className="mt-2 font-serif-display text-3xl font-semibold text-[#1F1719] sm:text-4xl">
                Plan your visit to our Kompally studio
              </h2>
              <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-[#5E4D52]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5B1526]" />
                <span>
                  {SALON_INFO.address} — <strong className="text-[#1F1719]">{SALON_INFO.landmark}</strong>
                </span>
              </p>

              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {OPENING_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between rounded-xl border border-[#C79A4B]/20 bg-[#FBF6F1] px-4 py-2.5 text-xs"
                  >
                    <span className="font-semibold text-[#1F1719]">{row.day}</span>
                    <span className="text-[#5E4D52]">{row.hours}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SALON_INFO.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5B1526] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FBF6F1] uppercase hover:bg-[#3E0C18]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#DFBD7C]" />
                  Get Directions
                </a>
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C79A4B]/50 px-5 py-2.5 text-xs font-semibold text-[#5B1526] hover:bg-[#F4EAE2]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="relative min-h-[260px] lg:col-span-5">
              <img
                src="/images/td-makeup-exterior-01.jpg"
                alt="T&D Bridal Makeup and Beauty Parlour exterior signboard in Kompally above Hamsa Homeopathy"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#2B0A13]/85 p-3.5 text-xs text-[#FBF6F1] backdrop-blur-sm">
                <span className="flex items-center gap-1.5 font-semibold text-[#DFBD7C]">
                  <Clock className="h-3.5 w-3.5" />
                  Appointment Required
                </span>
                <span className="mt-0.5 block text-[#E3D3CC]">
                  Plus Code: {SALON_INFO.plusCode}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. REAL CUSTOMER REVIEWS FROM GOOGLE MAPS */}
      <section className="border-t border-[#C79A4B]/20 bg-[#F4EAE2]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
                Verified Google Maps Reviews
              </p>
              <h2 className="mt-2 font-serif-display text-4xl font-semibold text-[#1F1719] sm:text-5xl">
                Loved by 40+ brides &amp; clients
              </h2>
            </div>
            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C79A4B]/45 bg-white px-4 py-2 text-xs font-semibold text-[#5B1526] hover:bg-[#5B1526] hover:text-[#FBF6F1]"
            >
              <Star className="h-3.5 w-3.5 fill-[#C79A4B] text-[#C79A4B]" />
              5.0 Rating on Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.slice(0, 9).map((rev) => (
              <blockquote
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-[#C79A4B]/25 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#C79A4B]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#C79A4B]" />
                      ))}
                    </div>
                    <Quote className="h-4 w-4 text-[#C79A4B]/50" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#3E2F34]">“{rev.text}”</p>
                </div>

                <div className="mt-5 border-t border-[#C79A4B]/15 pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <cite className="not-italic font-semibold text-[#1F1719]">
                      {rev.author}
                    </cite>
                    <span className="text-[#8C6736]">{rev.date}</span>
                  </div>
                  {rev.services.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {rev.services.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F4EAE2] px-2.5 py-0.5 text-[10px] font-medium text-[#5B1526]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {rev.ownerReply && (
                    <p className="mt-2.5 rounded-lg bg-[#FBF6F1] px-3 py-2 text-[11px] text-[#5E4D52]">
                      <strong className="text-[#5B1526]">Owner reply:</strong> “{rev.ownerReply}”
                    </p>
                  )}
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INSTAGRAM GRID SECTION */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
                Studio Moments
              </p>
              <h2 className="mt-2 font-serif-display text-4xl font-semibold text-[#1F1719]">
                Follow us on Instagram
              </h2>
              <p className="mt-1 text-sm text-[#5E4D52]">
                Scan or tap through to {SALON_INFO.instagramHandle} (featured on our Kompally studio signboard).
              </p>
            </div>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#5B1526] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FBF6F1] uppercase hover:bg-[#3E0C18]"
            >
              <Instagram className="h-4 w-4 text-[#DFBD7C]" />
              {SALON_INFO.instagramHandle}
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_POSTS.map((post) => (
              <a
                key={post.id}
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl border border-[#C79A4B]/25 bg-[#F4EAE2]"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#2B0A13]/85 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-[10px] font-semibold text-[#DFBD7C] uppercase">
                    {post.tag}
                  </span>
                  <span className="line-clamp-2 text-[11px] text-white">{post.caption}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ ACCORDION & SOCIAL LINKS */}
      <section className="border-t border-[#C79A4B]/20 bg-[#F4EAE2]/45 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
              Helpful Answers
            </p>
            <h2 className="mt-2 font-serif-display text-4xl font-semibold text-[#1F1719]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E4D52]">
              Everything you need to know before visiting our ladies-only studio in Kompally.
            </p>

            <div className="mt-7 rounded-2xl border border-[#C79A4B]/30 bg-white p-6">
              <p className="text-xs font-semibold tracking-widest text-[#8C6736] uppercase">
                Connect Directly
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
                    SALON_INFO.whatsappPrefill
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#5B1526] px-4 py-2 text-xs font-semibold text-[#FBF6F1] hover:bg-[#3E0C18]"
                >
                  WhatsApp Studio
                </a>
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#C79A4B]/50 px-4 py-2 text-xs font-semibold text-[#5B1526] hover:bg-[#F4EAE2]"
                >
                  Instagram
                </a>
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#C79A4B]/50 px-4 py-2 text-xs font-semibold text-[#5B1526] hover:bg-[#F4EAE2]"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#C79A4B]/25 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif-display text-xl font-semibold text-[#1F1719]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5B1526] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#C79A4B]/15 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#5E4D52]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl bg-[#FBF6F1] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-[#2B0A13]/80 p-2 text-white hover:bg-[#5B1526]"
              aria-label="Close image preview"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.alt}
              className="max-h-[75vh] w-full object-contain bg-[#1F1719]"
            />
            <div className="p-4">
              <span className="text-[10px] font-semibold tracking-widest text-[#8C6736] uppercase">
                {lightboxItem.category}
              </span>
              <p className="font-serif-display text-xl font-semibold text-[#1F1719]">
                {lightboxItem.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
