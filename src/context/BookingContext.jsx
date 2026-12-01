import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_DEMO_BOOKINGS,
  OWNER_DEMO_CREDENTIALS,
  SERVICES,
} from '../data/siteData';

const BookingContext = createContext(null);

const CART_KEY = 'td_makeup_demo_cart_v1';
const BOOKINGS_KEY = 'td_makeup_demo_bookings_v1';
const OWNER_AUTH_KEY = 'td_makeup_demo_owner_auth_v1';

export function BookingProvider({ children }) {
  const [cartIds, setCartIds] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_DEMO_BOOKINGS;
  });

  const [isOwnerAuthenticated, setIsOwnerAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(OWNER_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cartIds));
    } catch {
      // ignore
    }
  }, [cartIds]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  const selectedServices = cartIds
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter(Boolean);

  const addServiceToBooking = (serviceId) => {
    setCartIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
  };

  const toggleServiceInBooking = (serviceId) => {
    setCartIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const removeServiceFromBooking = (serviceId) => {
    setCartIds((prev) => prev.filter((id) => id !== serviceId));
  };

  const addPackageToBooking = (serviceIds) => {
    setCartIds((prev) => {
      const next = [...prev];
      serviceIds.forEach((id) => {
        if (!next.includes(id)) next.push(id);
      });
      return next;
    });
  };

  const clearCart = () => setCartIds([]);

  const createBooking = ({
    customerName,
    phone,
    email,
    date,
    timeSlot,
    stylist,
    paymentMode,
    notes,
  }) => {
    const servicesToBook =
      selectedServices.length > 0
        ? selectedServices
        : [SERVICES.find((s) => s.id === 'festive-combo') || SERVICES[0]];

    const numericTotal = servicesToBook.reduce(
      (sum, item) => sum + (typeof item.price === 'number' ? item.price : 0),
      0
    );

    const isDemoOnlinePay = paymentMode === 'demo_online';
    const hasUnpricedItems = servicesToBook.some((s) => typeof s.price !== 'number');

    const newBooking = {
      id: `TD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : '',
      services: servicesToBook.map((s) => ({
        id: s.id,
        name: s.name,
        price: s.price,
        priceLabel: s.priceLabel,
      })),
      date,
      timeSlot,
      stylist,
      status: isDemoOnlinePay ? 'Confirmed' : 'Pending',
      paymentMethod: isDemoOnlinePay
        ? 'Demo payment – no real money is charged'
        : 'Pay at Parlour (Google Pay / NFC / Cash)',
      paymentStatus: isDemoOnlinePay
        ? numericTotal > 0
          ? 'Demo Paid'
          : 'Demo Reserved (Quote Pending)'
        : hasUnpricedItems && numericTotal === 0
        ? 'Quote Pending'
        : 'Pay at Studio',
      totalAmount: numericTotal,
      notes: notes ? notes.trim() : '',
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    setCartIds([]);
    return newBooking;
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  const resetDemoBookings = () => {
    setBookings(INITIAL_DEMO_BOOKINGS);
  };

  const loginOwner = (username, password) => {
    const valid =
      username.trim().toLowerCase() === OWNER_DEMO_CREDENTIALS.username.toLowerCase() &&
      password === OWNER_DEMO_CREDENTIALS.password;
    if (valid) {
      setIsOwnerAuthenticated(true);
      try {
        localStorage.setItem(OWNER_AUTH_KEY, 'true');
      } catch {
        // ignore
      }
      return true;
    }
    return false;
  };

  const logoutOwner = () => {
    setIsOwnerAuthenticated(false);
    try {
      localStorage.removeItem(OWNER_AUTH_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <BookingContext.Provider
      value={{
        cartIds,
        selectedServices,
        addServiceToBooking,
        toggleServiceInBooking,
        removeServiceFromBooking,
        addPackageToBooking,
        clearCart,
        bookings,
        createBooking,
        updateBookingStatus,
        resetDemoBookings,
        isOwnerAuthenticated,
        loginOwner,
        logoutOwner,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used inside a BookingProvider');
  }
  return ctx;
}
