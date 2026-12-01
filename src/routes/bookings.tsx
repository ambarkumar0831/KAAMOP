import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Check, Clock, MapPin, Wallet, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth } from "@/lib/auth";
import { useBookings, type BookingStatus } from "@/lib/store";

export const Route = createFileRoute("/bookings")({
  head: () => ({
    meta: [{ title: "My bookings — Kaamop" }],
  }),
  component: BookingsPage,
});

const statusStyles: Record<BookingStatus, string> = {
  Pending: "bg-saffron/15 text-saffron",
  Completed: "bg-teal/15 text-teal",
  Cancelled: "bg-destructive/10 text-destructive",
};

function BookingsPage() {
  const { user } = useAuth();
  const { bookings, setStatus } = useBookings();

  const mine = user ? bookings.filter((b) => b.userEmail === user.email) : [];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <p className="font-script text-3xl text-teal">Track every job</p>
        <h1 className="mt-1 text-3xl font-extrabold text-navy sm:text-4xl">My bookings</h1>

        {!user ? (
          <div className="mt-8 rounded-3xl border border-border bg-card p-10 text-center">
            <h2 className="text-2xl font-extrabold text-navy">Please sign in</h2>
            <p className="mt-2 text-muted-foreground">
              Log in to see your bookings and manage their status.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/auth"
                search={{ mode: "login", role: "customer" }}
                className="rounded-full bg-navy px-6 py-3 font-bold text-primary-foreground hover:opacity-90"
              >
                Login
              </Link>
              <Link
                to="/auth"
                search={{ mode: "register", role: "customer" }}
                className="rounded-full border-2 border-navy px-6 py-3 font-bold text-navy hover:bg-sky"
              >
                Create account
              </Link>
            </div>
          </div>
        ) : mine.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-border p-12 text-center">
            <p className="font-script text-3xl text-teal">All clear</p>
            <h2 className="mt-1 text-2xl font-extrabold text-navy">No bookings yet</h2>
            <p className="mt-2 text-muted-foreground">
              Find a verified professional and send your first booking request.
            </p>
            <Link
              to="/search"
              className="mt-6 inline-flex rounded-full bg-navy px-6 py-3 font-bold text-primary-foreground hover:opacity-90"
            >
              Browse workers
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {mine.map((b) => (
              <article key={b.id} className="rounded-3xl bg-card p-5 ring-1 ring-border sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-navy">{b.workerName}</h2>
                    <p className="text-sm font-semibold text-muted-foreground">
                      {b.workerSkill} · {b.mode}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[b.status]}`}
                  >
                    {b.status}
                  </span>
                </div>

                <div className="mt-4 grid gap-2 text-sm text-foreground/80 sm:grid-cols-2">
                  <span className="flex items-center gap-2">
                    <CalendarDays className="size-4 shrink-0 text-teal" /> {b.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="size-4 shrink-0 text-teal" /> {b.time}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="size-4 shrink-0 text-teal" /> {b.address}
                  </span>
                  <span className="flex items-center gap-2">
                    <Wallet className="size-4 shrink-0 text-teal" /> {b.rate}
                  </span>
                </div>

                {b.notes && (
                  <p className="mt-3 rounded-2xl bg-sky/60 p-3 text-sm text-muted-foreground">
                    {b.notes}
                  </p>
                )}

                {b.status === "Pending" && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setStatus(b.id, "Completed")}
                      className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-primary-foreground hover:opacity-90"
                    >
                      <Check className="size-4" /> Mark complete
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatus(b.id, "Cancelled")}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-destructive px-5 py-2.5 text-sm font-bold text-destructive hover:bg-destructive/10"
                    >
                      <X className="size-4" /> Cancel
                    </button>
                  </div>
                )}

                {b.status !== "Pending" && (
                  <div className="mt-5">
                    <Link
                      to="/workers/$workerId"
                      params={{ workerId: b.workerId }}
                      className="text-sm font-bold text-teal hover:underline"
                    >
                      Book {b.workerName.split(" ")[0]} again →
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}
