import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { BadgeCheck, MapPin, Search as SearchIcon, SlidersHorizontal, Star } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { categories, cities, getCategory, rateLabel, workers } from "@/lib/data";

type SearchParams = { q?: string; city?: string; category?: string };

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    q: typeof search.q === "string" && search.q.trim() ? search.q.trim() : undefined,
    city: typeof search.city === "string" && search.city ? search.city : undefined,
    category: typeof search.category === "string" && search.category ? search.category : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Kaamop — Browse verified workers" },
      {
        name: "description",
        content:
          "Search verified plumbers, electricians, cooks, drivers and more. Filter by city, category or skill.",
      },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q, city, category } = Route.useSearch();
  const navigate = useNavigate();
  const [term, setTerm] = useState(q ?? "");
  const [place, setPlace] = useState(city ?? "");

  const results = useMemo(() => {
    const needle = (q ?? "").toLowerCase();
    return workers.filter((w) => {
      if (category && w.category !== category) return false;
      if (city && w.city !== city) return false;
      if (needle) {
        const hay = `${w.name} ${w.skill} ${w.category} ${w.city}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [q, city, category]);

  const activeCategory = category ? getCategory(category) : undefined;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    navigate({
      to: "/search",
      search: { q: term.trim() || undefined, city: place || undefined, category },
    });
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      <section className="border-b border-border bg-sky">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="font-script text-3xl text-teal">Verified & nearby</p>
          <h1 className="mt-1 text-3xl font-extrabold text-navy sm:text-4xl">
            {activeCategory ? activeCategory.name : "Browse workers"}
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            {activeCategory
              ? activeCategory.blurb
              : "Search by skill, pick your city and hire the right professional in minutes."}
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-2 rounded-2xl bg-card p-2 shadow-lg sm:flex-row sm:items-center"
          >
            <label className="flex items-center gap-3 px-3 py-2 sm:w-52 sm:border-r sm:border-border">
              <MapPin className="size-5 shrink-0 text-navy" />
              <select
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-sm font-semibold text-navy outline-hidden"
                aria-label="City"
              >
                <option value="">All cities</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-1 items-center gap-3 rounded-xl bg-sky px-4 py-3">
              <SearchIcon className="size-5 shrink-0 text-muted-foreground" />
              <input
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Search plumber, electrician, cook…"
                className="w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
              />
            </label>
            <button
              type="submit"
              className="rounded-xl bg-saffron px-7 py-3 font-bold text-primary-foreground shadow-md hover:opacity-90"
            >
              Search
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/search"
              search={{ q, city }}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                !category ? "bg-navy text-primary-foreground" : "bg-card text-navy hover:bg-card/70"
              }`}
            >
              All
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/search"
                search={{ category: c.slug, q, city }}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  category === c.slug
                    ? "bg-navy text-primary-foreground"
                    : "bg-card text-navy hover:bg-card/70"
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-bold text-navy">
            <SlidersHorizontal className="size-4 text-teal" />
            {results.length} {results.length === 1 ? "worker" : "workers"} found
            {city ? ` in ${city}` : ""}
          </p>
          {(q || city || category) && (
            <button
              type="button"
              onClick={() => {
                setTerm("");
                setPlace("");
                navigate({ to: "/search", search: {} });
              }}
              className="text-sm font-bold text-teal hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-border p-12 text-center">
            <p className="font-script text-3xl text-teal">Nothing matched</p>
            <h2 className="mt-1 text-2xl font-extrabold text-navy">No workers found</h2>
            <p className="mt-2 text-muted-foreground">
              Try a different skill or city — or browse every professional.
            </p>
            <button
              type="button"
              onClick={() => {
                setTerm("");
                setPlace("");
                navigate({ to: "/search", search: {} });
              }}
              className="mt-6 rounded-full bg-navy px-6 py-3 font-bold text-primary-foreground hover:opacity-90"
            >
              Show all workers
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((w) => (
              <article
                key={w.id}
                className="group overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border transition-all hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <Link to="/workers/$workerId" params={{ workerId: w.id }} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={w.photo}
                      alt={`${w.name}, ${w.skill} in ${w.city}`}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/10 to-transparent" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-bold text-navy shadow-sm backdrop-blur">
                      <BadgeCheck className="size-3.5 text-teal" /> Verified
                    </span>
                    <div className="absolute inset-x-4 bottom-3 text-primary-foreground">
                      <h3 className="text-lg font-extrabold leading-tight">{w.name}</h3>
                      <p className="text-sm font-semibold text-primary-foreground/85">
                        {w.skill} · {w.city}
                      </p>
                    </div>
                  </div>
                </Link>
                <div className="p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 font-bold text-navy">
                      <Star className="size-4 fill-saffron text-saffron" /> {w.rating}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {w.jobs} jobs done
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-teal">{w.badge}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-base font-extrabold text-navy">{rateLabel(w)}</span>
                    <Link
                      to="/workers/$workerId"
                      params={{ workerId: w.id }}
                      className="rounded-full bg-navy px-4 py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-teal"
                    >
                      Book now
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <SiteFooter />
    </div>
  );
}
