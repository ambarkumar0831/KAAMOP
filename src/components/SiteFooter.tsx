import { Link } from "@tanstack/react-router";
import { Handshake, Lock, ShieldCheck, Zap } from "lucide-react";
import { Logo } from "@/components/Logo";

const footerColumns: { h: string; items: { label: string; to: string; search?: Record<string, string> }[] }[] = [
  {
    h: "Services",
    items: [
      { label: "Plumbing", to: "/search", search: { category: "plumbers" } },
      { label: "Electrical", to: "/search", search: { category: "electricians" } },
      { label: "Carpentry", to: "/search", search: { category: "carpenters" } },
      { label: "Cleaning", to: "/search", search: { category: "cleaners" } },
      { label: "Cooking", to: "/search", search: { category: "cooks" } },
    ],
  },
  {
    h: "Company",
    items: [
      { label: "About", to: "/info", search: { page: "about" } },
      { label: "Careers", to: "/info", search: { page: "careers" } },
      { label: "Press", to: "/info", search: { page: "press" } },
      { label: "Blog", to: "/info", search: { page: "blog" } },
    ],
  },
  {
    h: "Support",
    items: [
      { label: "Help centre", to: "/info", search: { page: "help" } },
      { label: "Safety", to: "/info", search: { page: "safety" } },
      { label: "Terms", to: "/info", search: { page: "terms" } },
      { label: "Privacy", to: "/info", search: { page: "privacy" } },
    ],
  },
];

const badges = [
  { icon: ShieldCheck, t: "Verified professionals" },
  { icon: Handshake, t: "Trusted by 1M+ users" },
  { icon: Zap, t: "Fast & reliable" },
  { icon: Lock, t: "Secure payments" },
];

export function SiteFooter() {
  return (
    <footer id="footer" className="bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
            Verified workers, transparent rates and secure payments — for every job, big or small.
          </p>
        </div>
        {footerColumns.map((col) => (
          <div key={col.h}>
            <h3 className="font-bold">{col.h}</h3>
            <ul className="mt-3 space-y-2 text-sm text-primary-foreground/70">
              {col.items.map((i) => (
                <li key={i.label}>
                  <Link
                    to={i.to as "/search" | "/info"}
                    search={i.search as never}
                    className="transition-colors hover:text-primary-foreground"
                  >
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {badges.map((f) => (
              <span key={f.t} className="flex items-center gap-1.5">
                <f.icon className="size-4 shrink-0 text-saffron" />
                {f.t}
              </span>
            ))}
          </div>
          <p>© 2026 Kaamop · Made in India</p>
        </div>
      </div>
    </footer>
  );
}
