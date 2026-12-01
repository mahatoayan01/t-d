import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { BOOKABLE_STYLISTS, SALON_INFO, SERVICES } from '../data/siteData';
import { useBooking } from '../context/BookingContext';

const WEEKDAY_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '08:00 PM',
];

const SUNDAY_SLOTS = ['03:00 PM', '04:00 PM', '05:30 PM', '06:30 PM', '08:00 PM'];

export function BookPage() {
  const {
    selectedServices,
    addServiceToBooking,
    removeServiceFromBooking,
    createBooking,
  } = useBooking();

  const defaultDate = new Date().toISOString().split('T')[0];

  const [date, setDate] = useState(defaultDate);
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [stylist, setStylist] = useState(BOOKABLE_STYLISTS[0].label);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMode, setPaymentMode] = useState('demo_online');
  const [quickAddId, setQuickAddId] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const isSunday = useMemo(() => {
    if (!date) return false;
    const d = new Date(`${date}T00:00:00`);
    return d.getDay() === 0;
  }, [date]);

  const availableSlots = isSunday ? SUNDAY_SLOTS : WEEKDAY_SLOTS;

  // Ensure selected timeSlot stays valid if user picks a Sunday
  const effectiveTimeSlot = availableSlots.includes(timeSlot)
    ? timeSlot
    : availableSlots[0];

  const activeCart =
    selectedServices.length > 0
      ? selectedServices
      : [];

  const knownSubtotal = activeCart.reduce(
    (sum, s) => sum + (typeof s.price === 'number' ? s.price : 0),
    0
  );
  const hasQuoteItems = activeCart.some((s) => typeof s.price !== 'number');

  const remainingServices = SERVICES.filter(
    (s) => !activeCart.some((selected) => selected.id === s.id)
  );

  const handleQuickAdd = (id) => {
    if (!id) return;
    addServiceToBooking(id);
    setQuickAddId('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) return;
    const created = createBooking({
      customerName,
      phone,
      email,
      date,
      timeSlot: effectiveTimeSlot,
      stylist,
      paymentMode,
      notes,
    });
    setConfirmedBooking(created);
  };

  if (confirmedBooking) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[#C79A4B]/40 bg-white p-8 shadow-lg sm:p-10">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5B1526] text-[#DFBD7C]">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
              Booking Confirmed (Demo)
            </p>
            <h1 className="mt-2 font-serif-display text-4xl font-semibold text-[#1F1719]">
              See you at T&amp;D, {confirmedBooking.customerName}!
            </h1>
            <p className="mt-2 text-sm text-[#5E4D52]">
              Booking Reference:{' '}
              <strong className="font-mono text-[#5B1526]">{confirmedBooking.id}</strong>
            </p>
          </div>

          <div className="mt-8 grid gap-4 rounded-2xl border border-[#C79A4B]/25 bg-[#FBF6F1] p-6 text-sm sm:grid-cols-2">
            <div>
              <span className="block text-[11px] font-semibold text-[#8C6736] uppercase">
                Date &amp; Time
              </span>
              <span className="font-semibold text-[#1F1719]">
                {confirmedBooking.date} · {confirmedBooking.timeSlot}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-[#8C6736] uppercase">
                Stylist Preference
              </span>
              <span className="font-semibold text-[#1F1719]">{confirmedBooking.stylist}</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-[#8C6736] uppercase">
                Payment Selection
              </span>
              <span className="font-semibold text-[#5B1526]">{confirmedBooking.paymentMethod}</span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold text-[#8C6736] uppercase">
                Booking Status
              </span>
              <span className="inline-block rounded-full bg-[#5B1526] px-3 py-0.5 text-xs font-semibold text-[#FBF6F1]">
                {confirmedBooking.status}
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#C79A4B]/20 p-5">
            <h2 className="text-xs font-semibold tracking-widest text-[#8C6736] uppercase">
              Booked Services
            </h2>
            <ul className="mt-3 divide-y divide-[#C79A4B]/15 text-sm">
              {confirmedBooking.services.map((s) => (
                <li key={s.id} className="flex items-center justify-between py-2">
                  <span className="text-[#1F1719]">{s.name}</span>
                  <span className="font-semibold text-[#5B1526]">{s.priceLabel}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-[#C79A4B]/25 pt-3 text-sm font-bold text-[#1F1719]">
              <span>Confirmed Known Total</span>
              <span className="text-[#5B1526]">
                {confirmedBooking.totalAmount > 0
                  ? `₹${confirmedBooking.totalAmount.toLocaleString('en-IN')}`
                  : 'Quote at studio'}
              </span>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-amber-300/60 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            <strong>Demo Notice:</strong> Demo payment – no real money is charged. Your booking
            is saved in this browser and is immediately visible in the Owner Dashboard demo.
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/owner/login"
              className="rounded-full border border-[#5B1526] px-6 py-2.5 text-xs font-semibold text-[#5B1526] hover:bg-[#F4EAE2]"
            >
              View in Owner Dashboard (Demo)
            </Link>
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              className="rounded-full bg-[#5B1526] px-6 py-2.5 text-xs font-semibold text-[#FBF6F1] hover:bg-[#3E0C18]"
            >
              Book Another Appointment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <section className="border-b border-[#C79A4B]/25 bg-[#F4EAE2]/65 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C79A4B]/40 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#5B1526] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#C79A4B]" />
            Appointment &amp; Demo Checkout
          </div>
          <h1 className="mt-3 font-serif-display text-4xl font-semibold text-[#1F1719] sm:text-5xl">
            Book Your Appointment
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5E4D52] sm:text-base">
            Select your services, preferred date, time slot, and stylist. All bookings and online
            payments on this site are interactive client-side demos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12">
          {/* Left 7 Cols: Services + Date/Time + Customer Form */}
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Selected Services */}
            <div className="rounded-2xl border border-[#C79A4B]/30 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif-display text-2xl font-semibold text-[#1F1719]">
                  1. Selected Services
                </h2>
                <Link
                  to="/services"
                  className="text-xs font-semibold text-[#5B1526] underline decoration-[#C79A4B] underline-offset-4"
                >
                  Browse full menu
                </Link>
              </div>

              {activeCart.length === 0 ? (
                <p className="mt-3 rounded-xl border border-dashed border-[#C79A4B]/40 bg-[#FBF6F1] p-4 text-sm text-[#5E4D52]">
                  No services selected yet. Choose one below—or if you submit directly, we will
                  pre-select our popular <strong>Festive Ready Combo (₹2,500)</strong>.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[#C79A4B]/15">
                  {activeCart.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#1F1719]">{service.name}</p>
                        <p className="text-xs text-[#5E4D52]">
                          {service.duration} ·{' '}
                          <span className="font-medium text-[#5B1526]">{service.priceLabel}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeServiceFromBooking(service.id)}
                        className="rounded-full p-2 text-[#8C6736] hover:bg-[#F4EAE2] hover:text-[#5B1526]"
                        aria-label={`Remove ${service.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {remainingServices.length > 0 && (
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <select
                    value={quickAddId}
                    onChange={(e) => setQuickAddId(e.target.value)}
                    aria-label="Add another service"
                    className="flex-1 rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-3.5 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                  >
                    <option value="">+ Add a service to this booking...</option>
                    {remainingServices.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.priceLabel})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(quickAddId)}
                    disabled={!quickAddId}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#5B1526] px-4 py-2.5 text-xs font-semibold text-[#FBF6F1] disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>
                </div>
              )}
            </div>

            {/* Step 2: Date, Time & Stylist */}
            <div className="rounded-2xl border border-[#C79A4B]/30 bg-white p-6 shadow-sm">
              <h2 className="font-serif-display text-2xl font-semibold text-[#1F1719]">
                2. Date, Time Slot &amp; Stylist
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#C79A4B]" />
                    Preferred Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={defaultDate}
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-stylist"
                    className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                  >
                    <User className="h-3.5 w-3.5 text-[#C79A4B]" />
                    Stylist Choice
                  </label>
                  <select
                    id="booking-stylist"
                    value={stylist}
                    onChange={(e) => setStylist(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                  >
                    {BOOKABLE_STYLISTS.map((st) => (
                      <option key={st.id} value={st.label}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold tracking-wider text-[#5E4D52] uppercase">
                    <Clock className="h-3.5 w-3.5 text-[#C79A4B]" />
                    Select Time Slot *
                  </span>
                  <span className="text-[#8C6736]">
                    {isSunday ? 'Sunday hours: 3 PM – 9 PM' : 'Mon–Sat hours: 10 AM – 9 PM'}
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        effectiveTimeSlot === slot
                          ? 'border-[#5B1526] bg-[#5B1526] text-[#FBF6F1]'
                          : 'border-[#C79A4B]/35 bg-[#FBF6F1] text-[#1F1719] hover:border-[#5B1526]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Customer Details */}
            <div className="rounded-2xl border border-[#C79A4B]/30 bg-white p-6 shadow-sm">
              <h2 className="font-serif-display text-2xl font-semibold text-[#1F1719]">
                3. Your Details
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cust-name"
                    className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-phone"
                    className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit WhatsApp / call number"
                    className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cust-email"
                    className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="cust-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-notes"
                    className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                  >
                    Notes / Preferences
                  </label>
                  <input
                    id="cust-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Box folding, natural finish, on-site venue"
                    className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Order Summary & Demo Payment */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-[#C79A4B]/40 bg-[#3E0C18] p-7 text-[#FBF6F1] shadow-xl">
              <h2 className="font-serif-display text-3xl font-semibold">Order Summary</h2>
              <p className="mt-1 text-xs text-[#DFBD7C]">
                {SALON_INFO.name} · Kompally (Ladies Only)
              </p>

              <div className="mt-6 space-y-2.5 border-y border-white/15 py-5 text-sm">
                {activeCart.length === 0 ? (
                  <p className="text-xs text-[#E3D3CC]">
                    Default selection if submitted now: Festive Ready Combo (₹2,500).
                  </p>
                ) : (
                  activeCart.map((s) => (
                    <div key={s.id} className="flex items-start justify-between gap-3">
                      <span className="text-[#F4EAE2]">{s.name}</span>
                      <span className="shrink-0 font-semibold text-[#DFBD7C]">{s.priceLabel}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 flex items-center justify-between text-base font-bold">
                <span>Known Total</span>
                <span className="text-xl text-[#DFBD7C]">
                  {knownSubtotal > 0
                    ? `₹${knownSubtotal.toLocaleString('en-IN')}`
                    : activeCart.length === 0
                    ? '₹2,500'
                    : 'Quote at studio'}
                </span>
              </div>
              {hasQuoteItems && (
                <p className="mt-1 text-[11px] text-[#E3D3CC]">
                  Items marked “Add price here” will be confirmed by the studio before billing.
                </p>
              )}

              {/* Payment Method Selector */}
              <div className="mt-6 space-y-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#DFBD7C] uppercase">
                  <CreditCard className="h-3.5 w-3.5" />
                  Demo Payment Option
                </p>

                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                    paymentMode === 'demo_online'
                      ? 'border-[#DFBD7C] bg-[#5B1526]'
                      : 'border-white/20 bg-[#2B0A13]/60'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMode"
                    value="demo_online"
                    checked={paymentMode === 'demo_online'}
                    onChange={() => setPaymentMode('demo_online')}
                    className="mt-1 accent-[#DFBD7C]"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-white">
                      Demo Online Payment (Simulated UPI / Card)
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-[#DFBD7C]">
                      Demo payment – no real money is charged
                    </span>
                  </div>
                </label>

                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                    paymentMode === 'pay_at_parlour'
                      ? 'border-[#DFBD7C] bg-[#5B1526]'
                      : 'border-white/20 bg-[#2B0A13]/60'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMode"
                    value="pay_at_parlour"
                    checked={paymentMode === 'pay_at_parlour'}
                    onChange={() => setPaymentMode('pay_at_parlour')}
                    className="mt-1 accent-[#DFBD7C]"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-white">
                      Pay at Parlour (Google Pay / NFC / Cash)
                    </span>
                    <span className="mt-0.5 block text-xs text-[#E3D3CC]">
                      Reserve your appointment now and pay at the Kompally studio.
                    </span>
                  </div>
                </label>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#2B0A13]/80 p-3 text-[11px] text-[#E3D3CC]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#DFBD7C]" />
                <span>
                  Demo payment – no real money is charged. Bookings are stored locally in your
                  browser for demonstration.
                </span>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#DFBD7C] px-6 py-3.5 text-xs font-bold tracking-widest text-[#2B0A13] uppercase shadow-md transition hover:bg-[#FBF6F1]"
              >
                Confirm Appointment (Demo)
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
