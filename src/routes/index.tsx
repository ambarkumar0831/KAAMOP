import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Wrench, Users, MapPin, Search, Droplets, Zap, Hammer, ChefHat, Sparkles,
  ShieldCheck, HardHat, CarFront, PaintRoller, HandHelping, ArrowRight,
  CalendarCheck, CircleCheck, Star, Quote, BadgeCheck, Lock, Handshake, type LucideIcon,
} from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { categories, cities, rateLabel, workers } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kaamop — Find the Right Worker. Get Every Job Done." },
      { name: "description", content: "Book verified plumbers, electricians, cooks, drivers and more, or hire workers hourly, daily or monthly near you." },
      { property: "og:title", content: "Kaamop — Find the Right Worker" },
      { property: "og:description", content: "Book a service or hire a worker — verified, trusted, near you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categoryIcons: Record<string, LucideIcon> = {
  plumbers: Droplets,
  electricians: Zap,
  carpenters: Hammer,
  cooks: ChefHat,
  cleaners: Sparkles,
  "security-guards": ShieldCheck,
  construction: HardHat,
  drivers: CarFront,
  painters: PaintRoller,
  helpers: HandHelping,
};

const categoryTints: Record<string, string> = {
  plumbers: "bg-sky text-navy",
  electricians: "bg-saffron/15 text-saffron",
  carpenters: "bg-teal/15 text-teal",
  cooks: "bg-navy/10 text-navy",
  cleaners: "bg-saffron/15 text-saffron",
  "security-guards": "bg-sky text-navy",
  construction: "bg-saffron/15 text-saffron",
  drivers: "bg-teal/15 text-teal",
  painters: "bg-navy/10 text-navy",
  helpers: "bg-teal/15 text-teal",
};

const steps = [
  { icon: MapPin, title: "Search nearby", text: "Find trusted professionals in your area by skill and location." },
  { icon: CalendarCheck, title: "Book or hire", text: "Pick the best match — one task, or hourly, daily, monthly." },
  { icon: CircleCheck, title: "Get it done", text: "Track progress, pay securely and leave a review." },
];

const featuredIds = ["ravi-kumar", "anita-sharma", "suresh-yadav", "lakshmi-naidu"];
const featured = featuredIds
  .map((id) => workers.find((w) => w.id === id))
  .filter((w): w is (typeof workers)[number] => Boolean(w));

const trust = [
  { icon: ShieldCheck, title: "ID & skills checked", text: "Workers submit ID, and skilled trades are tested before they go live." },
  { icon: Lock, title: "Payment held safely", text: "Your money stays with us until you confirm the job is done." },
  { icon: Handshake, title: "Free re-service", text: "Something missed? The same worker comes back within 48 hours." },
  { icon: CircleCheck, title: "Real ratings only", text: "Only customers who finished a job can leave a review." },
];

const voices = [
  { name: "Meera Iyer", role: "Customer · Bengaluru", initials: "MI", tint: "bg-sky text-navy", text: "Booked a plumber at 9 pm for a burst pipe. He arrived in 25 minutes and fixed it the same night." },
  { name: "Ramesh Patel", role: "Painter · Ahmedabad", initials: "RP", tint: "bg-teal/15 text-teal", text: "I set my own rate and get steady work within 3 km of home. Real ratings bring me new jobs every week." },
  { name: "Fatima Khan", role: "Customer · Hyderabad", initials: "FK", tint: "bg-saffron/15 text-saffron", text: "Hired a cook for a month through Kaamop. One contract, one payment — no chasing anyone." },
];

const stats = [
  { n: "50k+", l: "verified workers" },
  { n: "1M+", l: "jobs completed" },
  { n: "4.8", l: "average rating" },
];

function Index() {
  const [location, setLocation] = useState("");
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    navigate({
      to: "/search",
      search: {
        q: query.trim() || undefined,
        city: location.trim() || undefined,
      },
    });
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={hero.url} alt="Kaamop workers: plumber, builder, cleaner, chef, driver and guard" width={1536} height={1024}
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]" fetchPriority="high" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/92 to-background/10 lg:via-background/80" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-32 pt-16 sm:px-6 lg:pb-40 lg:pt-24">
          <div className="max-w-2xl">
            <Link to="/search" className="inline-flex items-center gap-2 rounded-full bg-card/80 px-3 py-1 text-xs font-bold text-teal shadow-sm backdrop-blur hover:bg-card">
              <BadgeCheck className="size-4" /> 50,000+ verified workers across India
            </Link>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl">
              Find the Right Worker.
              <span className="mt-1 block text-teal">Get Every Job Done.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg font-medium text-foreground/80">
              From home repairs to professional staffing — connect with verified and trusted workers near you.
            </p>

            {/* Two entry cards — functional links */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link
                to="/search"
                className="flex items-center gap-4 rounded-2xl bg-navy px-5 py-4 text-left text-primary-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                <Wrench className="size-7 shrink-0" />
                <span className="min-w-0 border-l border-primary-foreground/30 pl-4">
                  <span className="block text-lg font-bold">Book a Service</span>
                  <span className="block text-xs opacity-80">Fix • Repair • Clean</span>
                </span>
              </Link>
              <Link
                to="/search"
                className="flex items-center gap-4 rounded-2xl bg-card px-5 py-4 text-left text-navy shadow-lg ring-1 ring-border transition-all hover:-translate-y-0.5 hover:bg-sky"
              >
                <Users className="size-7 shrink-0" />
                <span className="min-w-0 border-l border-current/30 pl-4">
                  <span className="block text-lg font-bold">Hire a Worker</span>
                  <span className="block text-xs opacity-80">Hourly • Daily • Monthly</span>
                </span>
              </Link>
            </div>

            <form onSubmit={handleSearch} className="mt-4 flex flex-col gap-2 rounded-2xl bg-card p-2 shadow-xl sm:flex-row sm:items-center">
              <label className="flex items-center gap-3 px-3 py-2 sm:w-48 sm:border-r sm:border-border">
                <MapPin className="size-5 shrink-0 text-navy" />
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-navy">Your location</span>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Bengaluru"
                    className="w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
                  />
                </span>
              </label>
              <label className="flex flex-1 items-center gap-3 rounded-xl bg-sky px-4 py-3">
                <Search className="size-5 shrink-0 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search plumber, electrician, cook…"
                  className="w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
                />
              </label>
              <button type="submit" className="rounded-xl bg-saffron px-7 py-3 font-bold text-primary-foreground shadow-md hover:opacity-90">Search</button>
            </form>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl bg-card p-6 shadow-xl ring-1 ring-border sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-navy">Popular categories</h2>
              <p className="mt-1 text-sm text-muted-foreground">Explore a wide range of services and workers.</p>
            </div>
            <Link to="/search" className="flex items-center gap-1 text-sm font-bold text-teal hover:gap-2 transition-all">
              View all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {categories.map((c) => {
              const Icon = categoryIcons[c.slug] ?? Wrench;
              return (
                <Link
                  key={c.slug}
                  to="/search"
                  search={{ category: c.slug }}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-border p-5 text-center transition-all hover:-translate-y-1 hover:border-teal hover:shadow-lg"
                >
                  <span className={`grid size-16 place-items-center rounded-2xl ${categoryTints[c.slug]} transition-transform group-hover:scale-110`}>
                    <Icon className="size-8" />
                  </span>
                  <span className="font-bold text-navy">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{c.count} available</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured professionals */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-script text-3xl text-teal">Real people, real work</p>
            <h2 className="mt-1 text-3xl font-extrabold text-navy">Featured professionals</h2>
          </div>
          <Link to="/search" className="flex items-center gap-1 text-sm font-bold text-teal transition-all hover:gap-2">
            Browse all <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <article key={p.id} className="group overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border transition-all hover:-translate-y-1.5 hover:shadow-2xl">
              <Link to="/workers/$workerId" params={{ workerId: p.id }} className="block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={p.photo} alt={`${p.name}, ${p.skill} in ${p.city}`} loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/10 to-transparent" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-bold text-navy shadow-sm backdrop-blur">
                    <BadgeCheck className="size-3.5 text-teal" /> Verified
                  </span>
                  <div className="absolute inset-x-4 bottom-3 text-primary-foreground">
                    <h3 className="text-lg font-extrabold leading-tight">{p.name}</h3>
                    <p className="text-sm font-semibold text-primary-foreground/85">{p.skill} · {p.city}</p>
                  </div>
                </div>
              </Link>
              <div className="p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1 font-bold text-navy">
                    <Star className="size-4 fill-saffron text-saffron" /> {p.rating}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">{p.jobs} jobs</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-base font-extrabold text-navy">{rateLabel(p)}</span>
                  <Link to="/workers/$workerId" params={{ workerId: p.id }}
                    className="rounded-full bg-navy px-4 py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-teal">
                    Book now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-sky">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-extrabold text-navy">How it works</h2>
          <p className="mt-1 font-script text-2xl text-teal">Simple steps. Big support.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-3xl bg-card p-6 shadow-sm ring-1 ring-border">
                <div className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-full bg-navy text-sm font-bold text-primary-foreground">{i + 1}</span>
                  <s.icon className="size-7 text-teal" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust + worker CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {trust.map((t) => (
              <div key={t.title} className="rounded-3xl border border-border bg-card p-5">
                <t.icon className="size-6 text-teal" />
                <h3 className="mt-3 font-bold text-navy">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-center rounded-3xl bg-navy p-8 text-primary-foreground">
            <HardHat className="size-10 text-saffron" />
            <h2 className="mt-4 text-2xl font-extrabold">Become a worker</h2>
            <p className="mt-2 text-sm text-primary-foreground/80">
              Find flexible work near you, set your own rates and grow your career.
            </p>
            <Link to="/auth" search={{ mode: "register", role: "worker" }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 font-bold text-navy hover:gap-3 transition-all">
              Register now <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-6 rounded-3xl bg-navy p-8 text-primary-foreground sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <div className="text-4xl font-extrabold sm:text-5xl">{s.n}</div>
              <div className="mt-1 text-sm font-semibold text-primary-foreground/70">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <h2 className="text-2xl font-extrabold text-navy">Trusted by customers and workers</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {voices.map((v) => (
            <figure key={v.name} className="flex flex-col rounded-3xl bg-card p-6 shadow-sm ring-1 ring-border">
              <Quote className="size-7 text-teal" />
              <blockquote className="mt-4 flex-1 text-sm font-medium text-foreground/80">{v.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-full font-bold ${v.tint}`}>{v.initials}</span>
                <span>
                  <span className="block font-bold text-navy">{v.name}</span>
                  <span className="block text-xs text-muted-foreground">{v.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Cities */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-3xl border border-border p-6 sm:p-8">
          <span className="flex items-center gap-2 font-bold text-navy"><MapPin className="size-5 text-teal" /> Available in</span>
          <div className="flex flex-wrap gap-2">
            {cities.map((c) => (
              <Link key={c} to="/search" search={{ city: c }}
                className="rounded-full bg-sky px-4 py-1.5 text-sm font-semibold text-navy transition-colors hover:bg-teal hover:text-primary-foreground">
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
