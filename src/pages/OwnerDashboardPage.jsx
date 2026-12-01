import React, { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  CreditCard,
  IndianRupee,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { OWNER_DEMO_CREDENTIALS } from '../data/siteData';
import { useBooking } from '../context/BookingContext';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_BADGE = {
  Pending: 'bg-amber-100 text-amber-900 border-amber-300',
  Confirmed: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  Completed: 'bg-[#5B1526] text-[#FBF6F1] border-[#5B1526]',
  Cancelled: 'bg-rose-100 text-rose-900 border-rose-300',
};

export function OwnerDashboardPage() {
  const {
    bookings,
    updateBookingStatus,
    resetDemoBookings,
    isOwnerAuthenticated,
    logoutOwner,
  } = useBooking();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('appointments');

  if (!isOwnerAuthenticated) {
    return <Navigate to="/owner/login" replace />;
  }

  const todayStr = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const todaysBookings = bookings.filter(
      (b) => b.date === todayStr && b.status !== 'Cancelled'
    );
    const todayRevenue = todaysBookings.reduce(
      (sum, b) => sum + (typeof b.totalAmount === 'number' ? b.totalAmount : 0),
      0
    );
    return {
      todayCount: todaysBookings.length,
      todayRevenue,
      totalCount: bookings.length,
    };
  }, [bookings, todayStr]);

  const filteredBookings =
    statusFilter === 'All'
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  const handleLogout = () => {
    logoutOwner();
    navigate('/owner/login');
  };

  return (
    <div className="pb-20">
      {/* Top Bar */}
      <section className="border-b border-[#C79A4B]/25 bg-[#3E0C18] py-10 text-[#FBF6F1]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFBD7C]/40 bg-[#2B0A13] px-3 py-1 text-[10px] font-semibold tracking-widest text-[#DFBD7C] uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Client-Side Demo Owner Area
            </span>
            <h1 className="mt-2 font-serif-display text-3xl font-semibold sm:text-4xl">
              Welcome, {OWNER_DEMO_CREDENTIALS.ownerName}
            </h1>
            <p className="mt-1 text-xs text-[#E3D3CC]">
              Manage online demo bookings, statuses, and simulated payment records stored in this
              browser.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={resetDemoBookings}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-[#F4EAE2] hover:border-[#DFBD7C]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample Data
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#DFBD7C] px-4 py-2 text-xs font-bold text-[#2B0A13] hover:bg-[#FBF6F1]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#C79A4B]/30 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-[#8C6736] uppercase">
                Today&apos;s Appointments
              </span>
              <CalendarCheck className="h-5 w-5 text-[#5B1526]" />
            </div>
            <p className="mt-3 font-serif-display text-4xl font-semibold text-[#1F1719]">
              {stats.todayCount}
            </p>
            <p className="mt-1 text-xs text-[#5E4D52]">Scheduled for {todayStr}</p>
          </div>

          <div className="rounded-2xl border border-[#C79A4B]/30 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-[#8C6736] uppercase">
                Today&apos;s Revenue (Demo)
              </span>
              <IndianRupee className="h-5 w-5 text-[#5B1526]" />
            </div>
            <p className="mt-3 font-serif-display text-4xl font-semibold text-[#5B1526]">
              ₹{stats.todayRevenue.toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-xs text-[#5E4D52]">
              From priced services scheduled today
            </p>
          </div>

          <div className="rounded-2xl border border-[#C79A4B]/30 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-[#8C6736] uppercase">
                Total Bookings
              </span>
              <Users className="h-5 w-5 text-[#5B1526]" />
            </div>
            <p className="mt-3 font-serif-display text-4xl font-semibold text-[#1F1719]">
              {stats.totalCount}
            </p>
            <p className="mt-1 text-xs text-[#5E4D52]">Sample + live public bookings</p>
          </div>
        </div>

        {/* View Toggle & Status Filters */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-full border border-[#C79A4B]/35 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab('appointments')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeTab === 'appointments'
                  ? 'bg-[#5B1526] text-[#FBF6F1]'
                  : 'text-[#5E4D52]'
              }`}
            >
              All Appointments
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('payments')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeTab === 'payments'
                  ? 'bg-[#5B1526] text-[#FBF6F1]'
                  : 'text-[#5E4D52]'
              }`}
            >
              <CreditCard className="h-3.5 w-3.5" />
              Payment History (Demo)
            </button>
          </div>

          {activeTab === 'appointments' && (
            <div className="flex flex-wrap gap-2">
              {['All', ...STATUS_OPTIONS].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    statusFilter === st
                      ? 'bg-[#5B1526] text-[#FBF6F1]'
                      : 'border border-[#C79A4B]/35 bg-white text-[#5E4D52]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Appointments Table */}
        {activeTab === 'appointments' ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-[#C79A4B]/30 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#C79A4B]/20 text-left text-sm">
                <thead className="bg-[#F4EAE2]/75 text-[11px] font-semibold tracking-wider text-[#5B1526] uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Booking ID</th>
                    <th className="px-5 py-3.5">Client</th>
                    <th className="px-5 py-3.5">Services</th>
                    <th className="px-5 py-3.5">Date &amp; Slot</th>
                    <th className="px-5 py-3.5">Stylist</th>
                    <th className="px-5 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C79A4B]/15">
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-[#FBF6F1]/70">
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-semibold text-[#5B1526]">
                        {booking.id}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#1F1719]">{booking.customerName}</p>
                        <p className="text-xs text-[#5E4D52]">{booking.phone}</p>
                      </td>
                      <td className="max-w-xs px-5 py-4">
                        <ul className="space-y-1 text-xs text-[#1F1719]">
                          {booking.services.map((s) => (
                            <li key={s.id}>
                              • {s.name}{' '}
                              <span className="text-[#8C6736]">({s.priceLabel})</span>
                            </li>
                          ))}
                        </ul>
                        {booking.notes && (
                          <p className="mt-1 text-[11px] italic text-[#5E4D52]">
                            Note: {booking.notes}
                          </p>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-[#1F1719]">
                        <span className="block font-semibold">{booking.date}</span>
                        <span className="text-[#5E4D52]">{booking.timeSlot}</span>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#5E4D52]">{booking.stylist}</td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <select
                          aria-label={`Change status for ${booking.customerName}`}
                          value={booking.status}
                          onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-semibold focus:outline-none ${
                            STATUS_BADGE[booking.status] || 'bg-white text-[#1F1719]'
                          }`}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-white text-[#1F1719]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Payment History Table */
          <div className="mt-5 overflow-hidden rounded-2xl border border-[#C79A4B]/30 bg-white shadow-sm">
            <div className="border-b border-[#C79A4B]/20 bg-amber-50 px-5 py-3 text-xs text-amber-900">
              <strong>Demo Payment Ledger:</strong> All online payment entries are simulated
              client-side records — no real money is charged.
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#C79A4B]/20 text-left text-sm">
                <thead className="bg-[#F4EAE2]/75 text-[11px] font-semibold tracking-wider text-[#5B1526] uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Ref ID</th>
                    <th className="px-5 py-3.5">Client</th>
                    <th className="px-5 py-3.5">Method</th>
                    <th className="px-5 py-3.5">Payment State</th>
                    <th className="px-5 py-3.5">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C79A4B]/15">
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-semibold text-[#5B1526]">
                        {booking.id}
                      </td>
                      <td className="px-5 py-4 font-medium text-[#1F1719]">
                        {booking.customerName}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#5E4D52]">
                        {booking.paymentMethod}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-[#F4EAE2] px-3 py-1 text-xs font-semibold text-[#5B1526]">
                          {booking.paymentStatus}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#1F1719]">
                        {booking.totalAmount > 0
                          ? `₹${booking.totalAmount.toLocaleString('en-IN')}`
                          : 'Quote Pending'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
