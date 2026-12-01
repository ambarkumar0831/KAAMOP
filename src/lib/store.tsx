import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/* ------------------------------------------------------------------ */
/* Small localStorage helper                                           */
/* ------------------------------------------------------------------ */

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — state stays in memory only */
  }
}

function makeId(prefix: string) {
  const rand =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${rand}`;
}

/* ------------------------------------------------------------------ */
/* Notifications                                                       */
/* ------------------------------------------------------------------ */

export type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
};

const NOTIF_KEY = "kaamop.notifications";

const seedNotifications: Notification[] = [
  {
    id: "notif-welcome",
    title: "Welcome to Kaamop",
    body: "Your account is ready. Search for a worker near you to get started.",
    time: "Just now",
    read: false,
  },
  {
    id: "notif-verified",
    title: "Workers near you are verified",
    body: "Every professional completes an ID + skills check before going live.",
    time: "2h ago",
    read: false,
  },
  {
    id: "notif-payment",
    title: "Payments are held safely",
    body: "Your money is released to the worker only after you confirm the job.",
    time: "1d ago",
    read: false,
  },
];

type NotificationsValue = {
  items: Notification[];
  unread: number;
  markAllRead: () => void;
  push: (n: { title: string; body: string }) => void;
};

const NotificationsContext = createContext<NotificationsValue | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Notification[]>(() =>
    readJson<Notification[]>(NOTIF_KEY, seedNotifications),
  );

  const persist = useCallback((next: Notification[]) => {
    setItems(next);
    writeJson(NOTIF_KEY, next);
  }, []);

  const markAllRead = useCallback(() => {
    persist(items.map((n) => ({ ...n, read: true })));
  }, [items, persist]);

  const push = useCallback(
    ({ title, body }: { title: string; body: string }) => {
      persist([
        { id: makeId("notif"), title, body, time: "Just now", read: false },
        ...items,
      ]);
    },
    [items, persist],
  );

  const value = useMemo(
    () => ({ items, unread: items.filter((n) => !n.read).length, markAllRead, push }),
    [items, markAllRead, push],
  );

  return (
    <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error("useNotifications must be used within a NotificationsProvider");
  return ctx;
}

/* ------------------------------------------------------------------ */
/* Bookings                                                            */
/* ------------------------------------------------------------------ */

export type BookingStatus = "Pending" | "Completed" | "Cancelled";

export type Booking = {
  id: string;
  workerId: string;
  workerName: string;
  workerSkill: string;
  city: string;
  mode: string;
  date: string;
  time: string;
  address: string;
  notes: string;
  rate: string;
  status: BookingStatus;
  createdAt: string;
  userEmail: string;
};

export type NewBooking = Omit<Booking, "id" | "status" | "createdAt">;

const BOOKINGS_KEY = "kaamop.bookings";

type BookingsValue = {
  bookings: Booking[];
  createBooking: (input: NewBooking) => Booking;
  setStatus: (id: string, status: BookingStatus) => void;
};

const BookingsContext = createContext<BookingsValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const { push } = useNotifications();
  const [bookings, setBookings] = useState<Booking[]>(() =>
    readJson<Booking[]>(BOOKINGS_KEY, []),
  );

  const persist = useCallback((next: Booking[]) => {
    setBookings(next);
    writeJson(BOOKINGS_KEY, next);
  }, []);

  const createBooking = useCallback(
    (input: NewBooking) => {
      const booking: Booking = {
        ...input,
        id: makeId("booking"),
        status: "Pending",
        createdAt: new Date().toISOString(),
      };
      persist([booking, ...bookings]);
      push({
        title: "Booking request sent",
        body: `${booking.workerName} (${booking.workerSkill}) — ${booking.date} at ${booking.time}.`,
      });
      return booking;
    },
    [bookings, persist, push],
  );

  const setStatus = useCallback(
    (id: string, status: BookingStatus) => {
      persist(bookings.map((b) => (b.id === id ? { ...b, status } : b)));
      const booking = bookings.find((b) => b.id === id);
      if (booking) {
        push({
          title: status === "Cancelled" ? "Booking cancelled" : `Booking ${status.toLowerCase()}`,
          body: `${booking.workerName} (${booking.workerSkill}) — ${booking.date} at ${booking.time}.`,
        });
      }
    },
    [bookings, persist, push],
  );

  const value = useMemo(
    () => ({ bookings, createBooking, setStatus }),
    [bookings, createBooking, setStatus],
  );

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
}

export function useBookings() {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw new Error("useBookings must be used within a BookingsProvider");
  return ctx;
}
