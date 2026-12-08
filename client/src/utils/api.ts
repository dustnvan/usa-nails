import axios from 'axios';
import { useEffect, useState } from 'react';
import categoriesDummyData from '../dummyData/categoriesDummyData';
import servicesDummyData from '../dummyData/servicesDummyData';
import staffDummyData from '../dummyData/staffDummyData';
import { Category, Service, Staff } from '../types/booking';

// The app runs "live" against the Express/MongoDB API, or in "demo" mode with
// sample data and bookings kept in this browser. The first request decides
// which, once per page load, so the two never mix.
const LIVE_CHECK_TIMEOUT = 3000;
const REQUEST_TIMEOUT = 15000;
const DEMO_BOOKINGS_KEY = 'usa-nails-demo-bookings';

const api = axios.create({
  baseURL: `${import.meta.env.VITE_RENDER_API ?? ''}/api`,
  timeout: REQUEST_TIMEOUT,
});

export interface NewBooking {
  clientName: string;
  clientPhone: string;
  selections: { staff: string; service: string }[];
  date: Date;
}

let liveCheck: Promise<boolean> | null = null;

const isLive = () => {
  liveCheck ??= api
    .get('/categories', {
      timeout: LIVE_CHECK_TIMEOUT,
      signal: AbortSignal.timeout(LIVE_CHECK_TIMEOUT),
    })
    // A missing API can still answer 200 with the app's own index.html
    .then((res) => Array.isArray(res.data))
    .catch(() => false);
  return liveCheck;
};

const readDemoBookings = (): { date: string }[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(DEMO_BOOKINGS_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const getCategories = async (): Promise<Category[]> =>
  (await isLive()) ? (await api.get('/categories')).data : categoriesDummyData;

export const getServices = async (): Promise<Service[]> =>
  (await isLive()) ? (await api.get('/services')).data : servicesDummyData;

export const getStaff = async (): Promise<Staff[]> =>
  (await isLive()) ? (await api.get('/staff')).data : staffDummyData;

export const getBookedDates = async (): Promise<string[]> => {
  const bookings: { date: string }[] = (await isLive())
    ? (await api.get('/bookings')).data
    : readDemoBookings();
  return bookings.map((booking) => booking.date);
};

export const createBooking = async (booking: NewBooking) => {
  if (await isLive()) {
    await api.post('/bookings', booking);
    return;
  }
  // Only the time is needed to block the slot; no name or phone is stored
  try {
    localStorage.setItem(
      DEMO_BOOKINGS_KEY,
      JSON.stringify([
        ...readDemoBookings(),
        { date: booking.date.toISOString() },
      ])
    );
  } catch {
    // Storage blocked (private browsing): the demo still completes
  }
};

export const useDemoMode = () => {
  const [demo, setDemo] = useState(false);
  useEffect(() => {
    isLive().then((live) => setDemo(!live));
  }, []);
  return demo;
};
