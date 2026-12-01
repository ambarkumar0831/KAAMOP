import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  CalendarDays,
  Check,
  Clock,
  Languages,
  MapPin,
  Star,
  Wallet,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getWorker, rateLabel, workers } from "@/lib/data";
import { useAuth } from "@/lib/auth";
import { useBookings } from "@/lib/store";

export const Route = createFileRoute("/workers/$workerId")({
  head: () => ({
    meta: [{ title: "Worker profile — Kaamop" }],
  }),
  component: WorkerPage,
});

const timeSlots = ["08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"];

function WorkerPage() {
  const { workerId } = Route.useParams();
  const worker = getWorker(workerId);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createBooking } = useBookings();

  const [date, setDate] = useState("");
  const [time, setTime] = useState(timeSlots[0]);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  if (!worker) {
    return (
      <div className="min-h-screen bg-background font-sans text-foreground">
        <SiteHeader />
        <div className="mx-auto grid max-w-7xl place-items-center px-4 py-24 text-center sm:px-6">
          <div>
            <p className="font-script text-4xl text-teal">Hmm, not here</p>
            <h1 className="mt-2 text-3xl font-extrabold text-navy">Worker not found</h1>
            <p className="mt-3 text-muted-foreground">
              This profile may have moved or is no longer available.
            </p>
            <Link
              to="/search"
              className="mt-6 inline-flex rounded-full bg-navy px-6 py-3 font-bold text-primary-foreground hover:opacity-90"
            >
              Browse all workers
            </Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const related = workers.filter((w) => w.category === worker.category && w.id !== worker.id).slice(0, 3);

  function handleBook(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!user) return;
    if (!date) {
      setError("Please choose a date.");
      return;
    }
    if (address.trim().length < 5) {
      setError("Please enter your full address.");
      return;
    }
    createBooking({
      workerId: worker!.id,
      workerName: worker!.name,
      workerSkill: worker!.skill,
      city: worker!.city,
      mode: worker!.unit,
      date,
      time,
      address: address.trim(),
      notes: notes.trim(),
      rate: rateLabel(worker!),
      userEmail: user.email,
    });
    setDone(true);
    setTimeout(() => navigate({ to: "/bookings" }), 900);
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <Link to="/search" className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-teal">
          <ArrowLeft className="size-4" /> Back to results
        </Link>
      </div>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Left: profile */}
        <div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-border">
            <div className="relative aspect-[16/10] sm:aspect-[16/8]">
              <img
                src={worker.photo}
                alt={`${worker.name}, ${worker.skill} in ${worker.city}`}
                className="size-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-4 text-primary-foreground">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-xs font-bold text-navy backdrop-blur">
                  <BadgeCheck className="size-4 text-teal" /> {worker.badge}
                </span>
                <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{worker.name}</h1>
                <p className="text-sm font-semibold text-primary-foreground/85">
                  {worker.skill} · {worker.city}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Star, label: "Rating", value: `${worker.rating} / 5` },
              { icon: Briefcase, label: "Jobs done", value: worker.jobs },
              { icon: Clock, label: "Experience", value: worker.experience },
              { icon: Wallet, label: "Rate", value: rateLabel(worker) },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-card p-4 ring-1 ring-border">
                <s.icon className="size-5 text-teal" />
                <div className="mt-2 text-sm font-extrabold text-navy">{s.value}</div>
                <div className="text-xs font-semibold text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-3xl bg-card p-6 ring-1 ring-border">
            <h2 className="text-xl font-extrabold text-navy">About {worker.name.split(" ")[0]}</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">{worker.about}</p>

            <h3 className="mt-6 font-bold text-navy">Skilled in</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {worker.skills.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 rounded-full bg-sky px-3 py-1.5 text-sm font-semibold text-navy">
                  <Check className="size-3.5 text-teal" /> {s}
                </span>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2 rounded-2xl bg-sky/60 p-4">
                <Languages className="mt-0.5 size-5 shrink-0 text-teal" />
                <div>
                  <div className="text-sm font-bold text-navy">Speaks</div>
                  <div className="text-sm text-muted-foreground">{worker.languages.join(", ")}</div>
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-2xl bg-sky/60 p-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-teal" />
                <div>
                  <div className="text-sm font-bold text-navy">Response time</div>
                  <div className="text-sm text-muted-foreground">{worker.responseTime}</div>
                </div>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-extrabold text-navy">Similar professionals</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    to="/workers/$workerId"
                    params={{ workerId: r.id }}
                    className="group overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={r.photo} alt={r.name} loading="lazy" className="size-full object-cover object-top transition-transform group-hover:scale-105" />
                    </div>
                    <div className="p-3">
                      <div className="font-bold text-navy">{r.name}</div>
                      <div className="text-xs font-semibold text-muted-foreground">{rateLabel(r)}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: booking panel */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl bg-card p-6 shadow-xl ring-1 ring-border">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-navy">{worker.rate}</span>
              <span className="text-sm font-semibold text-muted-foreground">per {worker.unit === "Hourly" ? "hour" : worker.unit.toLowerCase()}</span>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-teal">
              <MapPin className="size-3.5" /> {worker.city}
            </p>

            {!user ? (
              <div className="mt-5 rounded-2xl bg-sky p-5 text-center">
                <p className="font-bold text-navy">Sign in to book {worker.name.split(" ")[0]}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Create a free account or log in to confirm this booking.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    to="/auth"
                    search={{ mode: "login", role: "customer" }}
                    className="rounded-full bg-navy py-3 font-bold text-primary-foreground hover:opacity-90"
                  >
                    Login
                  </Link>
                  <Link
                    to="/auth"
                    search={{ mode: "register", role: "customer" }}
                    className="rounded-full border-2 border-navy py-3 font-bold text-navy hover:bg-sky"
                  >
                    Create account
                  </Link>
                </div>
              </div>
            ) : done ? (
              <div className="mt-5 rounded-2xl bg-teal/10 p-6 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-full bg-teal text-primary-foreground">
                  <Check className="size-6" />
                </div>
                <p className="mt-3 font-extrabold text-navy">Booking request sent!</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Taking you to your bookings…
                </p>
              </div>
            ) : (
              <form onSubmit={handleBook} className="mt-5 space-y-4">
                <label className="block">
                  <span className="text-sm font-bold text-navy">Date</span>
                  <div className="mt-1.5 flex items-center gap-2 rounded-full border border-border px-4">
                    <CalendarDays className="size-4 shrink-0 text-muted-foreground" />
                    <input
                      type="date"
                      value={date}
                      min={new Date().toISOString().slice(0, 10)}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-transparent py-3 text-sm outline-hidden"
                    />
                  </div>
                </label>

                <div>
                  <span className="text-sm font-bold text-navy">Time</span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {timeSlots.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTime(t)}
                        className={`rounded-xl border px-2 py-2 text-xs font-bold transition-colors ${
                          time === t
                            ? "border-teal bg-teal/10 text-teal"
                            : "border-border text-navy hover:bg-sky"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="text-sm font-bold text-navy">Address</span>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows={2}
                    placeholder="Flat, street, landmark"
                    className="input mt-1.5 resize-none rounded-2xl"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-navy">Notes (optional)</span>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    placeholder="Describe the job…"
                    className="input mt-1.5 resize-none rounded-2xl"
                  />
                </label>

                {error && <p className="text-sm font-semibold text-destructive">{error}</p>}

                <button
                  type="submit"
                  className="w-full rounded-full bg-saffron py-4 text-lg font-extrabold text-primary-foreground shadow-lg hover:opacity-90"
                >
                  Request booking
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  No payment now — you confirm and pay after the job.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
