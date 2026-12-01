import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, type LucideIcon, BookOpen, Building2, Newspaper, Briefcase, LifeBuoy, ShieldCheck, ScrollText, Lock, Users } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

type PageKey =
  | "about"
  | "careers"
  | "press"
  | "blog"
  | "help"
  | "safety"
  | "terms"
  | "privacy"
  | "how-it-works"
  | "workers";

type PageContent = {
  label: string;
  title: string;
  script: string;
  intro: string;
  sections: { heading: string; body: string }[];
  icon: LucideIcon;
};

const pages: Record<PageKey, PageContent> = {
  about: {
    label: "About",
    title: "About Kaamop",
    script: "Skilled people. Stronger communities.",
    intro:
      "Kaamop connects verified workers — plumbers, electricians, cooks, drivers, guards and more — with people and businesses who need them, quickly and safely.",
    sections: [
      { heading: "Why we exist", body: "Millions of skilled workers in India find jobs through word of mouth, with no profile, no rating and no protection. At the same time, customers struggle to find someone trustworthy at short notice. Kaamop bridges that gap with verified profiles, transparent rates and secure payments." },
      { heading: "How we verify", body: "Every worker submits a government ID. Skilled trades are assessed on the job. Ratings can only be left by customers who actually completed a booking, so the numbers you see are real." },
      { heading: "Where we operate", body: "We are live in Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata and Ahmedabad, and we are expanding city by city." },
    ],
    icon: Building2,
  },
  careers: {
    label: "Careers",
    title: "Careers at Kaamop",
    script: "Build work that matters.",
    intro:
      "We are a small, fast-moving team on a mission to make honest work easier to find. If that excites you, we would love to hear from you.",
    sections: [
      { heading: "Open roles", body: "We are hiring across engineering, city operations, worker onboarding and customer support. Send your CV to careers@kaamop.app with the role in the subject line." },
      { heading: "Life at Kaamop", body: "We work in small pods, ship quickly and keep the worker at the centre of every decision. Expect real ownership from day one." },
      { heading: "Not seeing your role?", body: "We always keep an eye out for great people. Write to us anyway and tell us how you would help." },
    ],
    icon: Briefcase,
  },
  press: {
    label: "Press",
    title: "Press & media",
    script: "For the record.",
    intro:
      "Journalists, analysts and partners can find our brand assets and reach the communications team here.",
    sections: [
      { heading: "Media enquiries", body: "For interviews, data or comments, email press@kaamop.app and we will respond within one working day." },
      { heading: "Brand assets", body: "Our logo, colour palette and usage guidelines are available on request. Please do not alter the logo proportions or colours." },
      { heading: "In the news", body: "Kaamop has been featured in national coverage on the future of informal work and digital access to skilled trades." },
    ],
    icon: Newspaper,
  },
  blog: {
    label: "Blog",
    title: "The Kaamop blog",
    script: "Stories from the field.",
    intro:
      "Guides, worker stories and product updates — written for customers and workers alike.",
    sections: [
      { heading: "Hiring guides", body: "How much should a plumber charge? When should you hire monthly vs hourly? We break down rates and expectations by trade." },
      { heading: "Worker stories", body: "Meet the people behind the profiles — how they built their ratings, set their rates and grew a steady stream of work." },
      { heading: "Product updates", body: "New features, city launches and improvements to payments and safety, explained in plain language." },
    ],
    icon: BookOpen,
  },
  help: {
    label: "Help centre",
    title: "Help centre",
    script: "We're here to help.",
    intro: "Answers to the most common questions about bookings, payments and accounts.",
    sections: [
      { heading: "Booking a worker", body: "Search by skill and city, open a profile and request a booking with your date, time and address. The worker confirms and you are all set." },
      { heading: "Payments", body: "You pay after the job is done. Your money is held safely and released to the worker only once you confirm the work." },
      { heading: "Cancellations", body: "You can cancel any booking from My bookings before the job starts, free of charge. After that, message the worker directly." },
      { heading: "Still stuck?", body: "Email support@kaamop.app and our team will get back to you quickly." },
    ],
    icon: LifeBuoy,
  },
  safety: {
    label: "Safety",
    title: "Safety at Kaamop",
    script: "Trust, built in.",
    intro: "Your safety and the worker's safety come first. Here is how we protect every booking.",
    sections: [
      { heading: "Verified identities", body: "Government ID is checked before a worker goes live, and contact details are shared only when a booking is confirmed." },
      { heading: "Secure payments", body: "Payments run through our platform, so you never hand cash to a stranger and the worker is guaranteed payment for completed work." },
      { heading: "Ratings you can trust", body: "Only customers who finished a job can rate it. Repeated poor ratings lead to removal from Kaamop." },
      { heading: "Reporting a problem", body: "Report any safety concern from your booking or email safety@kaamop.app. We act on every report." },
    ],
    icon: ShieldCheck,
  },
  terms: {
    label: "Terms",
    title: "Terms of service",
    script: "The ground rules.",
    intro: "These terms explain the agreement between you and Kaamop when you use our platform.",
    sections: [
      { heading: "Using Kaamop", body: "You agree to provide accurate information, to use the platform lawfully and not to misuse worker or customer contact details." },
      { heading: "Bookings and payments", body: "Kaamop facilitates bookings between customers and independent workers. Payments are processed securely and released after job confirmation." },
      { heading: "Liability", body: "Workers are independent professionals. Kaamop verifies identity and skills but is not the employer of any worker." },
      { heading: "Changes", body: "We may update these terms as the platform evolves. Continued use means you accept the latest version." },
    ],
    icon: ScrollText,
  },
  privacy: {
    label: "Privacy",
    title: "Privacy policy",
    script: "Your data, respected.",
    intro: "We collect only what we need to run a safe, reliable marketplace — and we never sell your data.",
    sections: [
      { heading: "What we collect", body: "Account details, booking information and, for workers, identity documents used only for verification." },
      { heading: "How we use it", body: "To match customers with workers, process payments, prevent fraud and improve the product." },
      { heading: "Your choices", body: "You can edit or delete your account details at any time. Identity documents are stored securely and removed when no longer required." },
      { heading: "Contact", body: "Questions about privacy can be sent to privacy@kaamop.app." },
    ],
    icon: Lock,
  },
  "how-it-works": {
    label: "How it works",
    title: "How Kaamop works",
    script: "Simple steps. Big support.",
    intro: "Whether you need a one-time repair or a monthly hire, it takes just a few steps.",
    sections: [
      { heading: "1 · Search nearby", body: "Tell us the skill you need and your city. Browse verified profiles with real ratings, experience and rates." },
      { heading: "2 · Book or hire", body: "Pick the best match and request a booking. Choose a single visit, or hire hourly, daily or monthly." },
      { heading: "3 · Get it done", body: "Track the job, confirm when it is finished and pay securely. Leave a rating to help the next customer." },
    ],
    icon: ScrollText,
  },
  workers: {
    label: "Worker stories",
    title: "Worker stories",
    script: "Real people, real work.",
    intro: "Meet a few of the professionals building steady work on Kaamop.",
    sections: [
      { heading: "Ravi, plumber in Bengaluru", body: "\u201cI set my own rate and get calls within 3 km of home. My ratings bring me new customers every week.\u201d — 412 jobs, 4.9 rating." },
      { heading: "Anita, electrician in Pune", body: "\u201cKaamop gave me a profile and a reputation that travels with me. I no longer depend on one contractor.\u201d — 286 jobs, 4.8 rating." },
      { heading: "Lakshmi, cleaner in Chennai", body: "\u201cCustomers pay through the app, so there is no chasing money. I just focus on doing a great job.\u201d — 534 jobs, 4.9 rating." },
      { heading: "Join them", body: "Create a worker account, complete your verification and start receiving booking requests near you." },
    ],
    icon: Users,
  },
};

const order: PageKey[] = [
  "about",
  "how-it-works",
  "workers",
  "help",
  "safety",
  "careers",
  "press",
  "blog",
  "terms",
  "privacy",
];

export const Route = createFileRoute("/info")({
  validateSearch: (search: Record<string, unknown>): { page: PageKey } => {
    const page = typeof search.page === "string" ? search.page : "";
    return { page: (order as string[]).includes(page) ? (page as PageKey) : "about" };
  },
  head: () => ({
    meta: [{ title: "Kaamop — Information" }],
  }),
  component: InfoPage,
});

function InfoPage() {
  const { page } = Route.useSearch();
  const content = pages[page];
  const Icon = content.icon;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="px-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Kaamop
          </p>
          <nav className="mt-2 flex flex-wrap gap-1 lg:flex-col">
            {order.map((key) => (
              <Link
                key={key}
                to="/info"
                search={{ page: key }}
                className={`rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                  key === page ? "bg-navy text-primary-foreground" : "text-navy hover:bg-sky"
                }`}
              >
                {pages[key].label}
              </Link>
            ))}
          </nav>
        </aside>

        <article>
          <span className="inline-flex items-center gap-2 rounded-full bg-sky px-3 py-1 text-xs font-bold text-teal">
            <Icon className="size-4" /> {content.label}
          </span>
          <p className="mt-4 font-script text-3xl text-teal">{content.script}</p>
          <h1 className="mt-1 text-3xl font-extrabold text-navy sm:text-4xl">{content.title}</h1>
          <p className="mt-4 text-lg text-foreground/80">{content.intro}</p>

          <div className="mt-8 space-y-5">
            {content.sections.map((s) => (
              <section key={s.heading} className="rounded-3xl bg-card p-6 ring-1 ring-border">
                <h2 className="text-lg font-extrabold text-navy">{s.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{s.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 rounded-3xl bg-navy p-6 text-primary-foreground">
            <div className="flex-1">
              <h2 className="text-xl font-extrabold">Ready to get started?</h2>
              <p className="mt-1 text-sm text-primary-foreground/80">
                Find a verified worker near you in minutes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/search"
                className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 font-bold text-navy transition-all hover:gap-3"
              >
                Browse workers <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/auth"
                search={{ mode: "register", role: "worker" }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-primary-foreground/40 px-5 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Join as a worker
              </Link>
            </div>
          </div>
        </article>
      </div>

      <SiteFooter />
    </div>
  );
}
