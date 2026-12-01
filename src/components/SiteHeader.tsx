import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Bell, CheckCheck, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { AccountNav } from "@/components/AccountNav";
import { useNotifications } from "@/lib/store";
import { categories, cities } from "@/lib/data";

type NavLink = { label: string; to: string; search?: Record<string, string> };

/**
 * Nav entries are data-driven, so `to` is a plain string rather than a literal
 * route union. This wrapper keeps the single cast in one place.
 */
const NavLinkEl = Link as unknown as ComponentType<{
  to: string;
  search?: Record<string, string>;
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
}>;

const servicesLinks: NavLink[] = categories.map((c) => ({
  label: c.name,
  to: "/search",
  search: { category: c.slug },
}));

const professionalsLinks: NavLink[] = [
  { label: "All professionals", to: "/search" },
  ...cities.slice(0, 6).map((city) => ({ label: city, to: "/search", search: { city } })),
];

const workerLinks: NavLink[] = [
  { label: "Register as a worker", to: "/auth", search: { mode: "register", role: "worker" } },
  { label: "How it works", to: "/info", search: { page: "how-it-works" } },
  { label: "Worker stories", to: "/info", search: { page: "workers" } },
];

const navGroups: { label: string; links: NavLink[] }[] = [
  { label: "Services", links: servicesLinks },
  { label: "Professionals", links: professionalsLinks },
  { label: "For Workers", links: workerLinks },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [bellOpen, setBellOpen] = useState(false);
  const { items, unread, markAllRead } = useNotifications();
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-nav-group]")) setOpenMenu(null);
      if (!target.closest("[data-bell]")) setBellOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function openWithHover(label: string) {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  }

  function closeWithDelay() {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 150);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" aria-label="Kaamop home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className="rounded-full px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-sky"
            activeProps={{
              className: "rounded-full bg-navy px-4 py-2 text-sm font-semibold text-primary-foreground",
            }}
          >
            Home
          </Link>

          {navGroups.map((group) => (
            <div
              key={group.label}
              data-nav-group
              className="relative"
              onMouseEnter={() => openWithHover(group.label)}
              onMouseLeave={closeWithDelay}
            >
              <button
                type="button"
                aria-expanded={openMenu === group.label}
                onClick={() => setOpenMenu(openMenu === group.label ? null : group.label)}
                className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-sky"
              >
                {group.label} <ChevronDown className="size-3.5" />
              </button>
              {openMenu === group.label && (
                <div className="absolute left-0 top-full z-40 max-h-96 w-60 overflow-y-auto rounded-2xl border border-border bg-card p-2 shadow-2xl">
                  {group.links.map((link) => (
                    <NavLinkEl
                      key={`${link.to}-${link.label}`}
                      to={link.to}
                      search={link.search}
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-xl px-3 py-2 text-sm font-semibold text-navy hover:bg-sky"
                    >
                      {link.label}
                    </NavLinkEl>
                  ))}
                </div>
              )}
            </div>
          ))}

          <NavLinkEl
            to="/info"
            search={{ page: "about" }}
            className="rounded-full px-4 py-2 text-sm font-semibold text-navy hover:bg-sky"
          >
            About
          </NavLinkEl>
          <NavLinkEl
            to="/info"
            search={{ page: "help" }}
            className="rounded-full px-4 py-2 text-sm font-semibold text-navy hover:bg-sky"
          >
            Support
          </NavLinkEl>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div data-bell className="relative">
            <button
              type="button"
              aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
              aria-expanded={bellOpen}
              onClick={() => setBellOpen((v) => !v)}
              className="relative grid size-10 place-items-center rounded-full text-navy hover:bg-sky"
            >
              <Bell className="size-5" />
              {unread > 0 && (
                <span className="absolute right-1.5 top-1.5 grid size-4 place-items-center rounded-full bg-destructive text-[10px] font-bold text-primary-foreground">
                  {unread}
                </span>
              )}
            </button>
            {bellOpen && (
              <div className="absolute right-0 top-full z-40 w-80 rounded-2xl border border-border bg-card p-3 shadow-2xl">
                <div className="flex items-center justify-between px-1 pb-2">
                  <span className="text-sm font-extrabold text-navy">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllRead}
                    disabled={unread === 0}
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal hover:underline disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline"
                  >
                    <CheckCheck className="size-3.5" /> Mark all read
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {items.length === 0 ? (
                    <p className="px-2 py-6 text-center text-sm text-muted-foreground">
                      You’re all caught up.
                    </p>
                  ) : (
                    items.map((n) => (
                      <div key={n.id} className={`rounded-xl px-3 py-2 ${n.read ? "" : "bg-sky/60"}`}>
                        <div className="flex items-start gap-2">
                          {!n.read && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-teal" />}
                          <div className={n.read ? "pl-4" : ""}>
                            <p className="text-sm font-bold text-navy">{n.title}</p>
                            <p className="text-xs text-muted-foreground">{n.body}</p>
                            <p className="mt-0.5 text-[11px] font-semibold text-muted-foreground">
                              {n.time}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <NavLinkEl
                  to="/bookings"
                  onClick={() => setBellOpen(false)}
                  className="mt-2 block rounded-xl bg-sky px-3 py-2 text-center text-sm font-bold text-navy hover:bg-sky/70"
                >
                  View my bookings
                </NavLinkEl>
              </div>
            )}
          </div>
          <AccountNav />
        </div>

        <button
          className="lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-6 text-navy" /> : <Menu className="size-6 text-navy" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[70vh] overflow-y-auto border-t border-border px-4 py-3 lg:hidden">
          <NavLinkEl
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-2 font-semibold text-navy hover:bg-sky"
          >
            Home
          </NavLinkEl>
          {navGroups.map((group) => (
            <div key={group.label} className="mt-1">
              <p className="px-3 pt-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {group.label}
              </p>
              {group.links.map((link) => (
                <NavLinkEl
                  key={`${link.to}-${link.label}`}
                  to={link.to}
                  search={link.search}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 font-semibold text-navy hover:bg-sky"
                >
                  {link.label}
                </NavLinkEl>
              ))}
            </div>
          ))}
          {[
            { label: "About", to: "/info", search: { page: "about" } },
            { label: "Support", to: "/info", search: { page: "help" } },
            { label: "My bookings", to: "/bookings", search: undefined },
          ].map((l) => (
            <NavLinkEl
              key={l.label}
              to={l.to}
              search={l.search}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 font-semibold text-navy hover:bg-sky"
            >
              {l.label}
            </NavLinkEl>
          ))}
          <div className="mt-2">
            <AccountNav mobile onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}
