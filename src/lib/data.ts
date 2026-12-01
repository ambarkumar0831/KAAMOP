import plumberPhoto from "@/assets/worker-plumber.jpg.asset.json";
import electricianPhoto from "@/assets/worker-electrician.jpg.asset.json";
import cookPhoto from "@/assets/worker-cook.jpg.asset.json";
import cleanerPhoto from "@/assets/worker-cleaner.jpg.asset.json";
import carpenterPhoto from "@/assets/worker-carpenter.jpg.asset.json";
import painterPhoto from "@/assets/worker-painter.jpg.asset.json";
import driverPhoto from "@/assets/worker-driver.jpg.asset.json";
import guardPhoto from "@/assets/worker-guard.jpg.asset.json";
import constructionPhoto from "@/assets/worker-construction.jpg.asset.json";
import helperPhoto from "@/assets/worker-helper.jpg.asset.json";

export type Category = {
  name: string;
  slug: string;
  count: string;
  blurb: string;
};

export const categories: Category[] = [
  { name: "Plumbers", slug: "plumbers", count: "2.4k", blurb: "Leaks, fittings, pipes and water tanks" },
  { name: "Electricians", slug: "electricians", count: "3.1k", blurb: "Wiring, fans, switches and appliances" },
  { name: "Carpenters", slug: "carpenters", count: "1.8k", blurb: "Furniture, doors, frames and repairs" },
  { name: "Cooks", slug: "cooks", count: "2.9k", blurb: "Daily meals, parties and tiffin service" },
  { name: "Cleaners", slug: "cleaners", count: "4.2k", blurb: "Home, office and deep cleaning" },
  { name: "Security Guards", slug: "security-guards", count: "1.5k", blurb: "Society, shop and event security" },
  { name: "Construction", slug: "construction", count: "5.6k", blurb: "Masonry, plastering and site labour" },
  { name: "Drivers", slug: "drivers", count: "3.7k", blurb: "Daily commute, trips and deliveries" },
  { name: "Painters", slug: "painters", count: "1.2k", blurb: "Interior, exterior and texture painting" },
  { name: "Helpers", slug: "helpers", count: "6.0k", blurb: "Loading, shifting and general assistance" },
];

export const cities = [
  "Bengaluru",
  "Mumbai",
  "Delhi NCR",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
  "Ahmedabad",
];

export type HireMode = "Hourly" | "Daily" | "Monthly";

export type Worker = {
  id: string;
  name: string;
  skill: string;
  category: string;
  city: string;
  rating: string;
  jobs: string;
  rate: string;
  unit: HireMode;
  photo: string;
  badge: string;
  about: string;
  skills: string[];
  languages: string[];
  experience: string;
  responseTime: string;
};

export const workers: Worker[] = [
  {
    id: "ravi-kumar",
    name: "Ravi Kumar",
    skill: "Plumber",
    category: "plumbers",
    city: "Bengaluru",
    rating: "4.9",
    jobs: "412",
    rate: "₹350",
    unit: "Hourly",
    photo: plumberPhoto.url,
    badge: "ID + skills checked",
    about:
      "Licensed plumber with 9 years of experience in homes and apartment complexes. Handles leaks, tap and fitting replacement, blocked drains and water tank cleaning.",
    skills: ["Leak repair", "Tap & fitting replacement", "Drain unclogging", "Water tank cleaning", "Bathroom fitting"],
    languages: ["Hindi", "English", "Kannada"],
    experience: "9 years",
    responseTime: "Usually replies in 10 min",
  },
  {
    id: "anita-sharma",
    name: "Anita Sharma",
    skill: "Electrician",
    category: "electricians",
    city: "Pune",
    rating: "4.8",
    jobs: "286",
    rate: "₹300",
    unit: "Hourly",
    photo: electricianPhoto.url,
    badge: "ID + skills checked",
    about:
      "Certified electrician specialising in home wiring, fan and light installation, MCB and inverter setup. Safety-first work with a written warranty on every job.",
    skills: ["Home wiring", "Fan & light fitting", "MCB & fuse", "Inverter setup", "Appliance repair"],
    languages: ["Hindi", "English", "Marathi"],
    experience: "7 years",
    responseTime: "Usually replies in 15 min",
  },
  {
    id: "suresh-yadav",
    name: "Suresh Yadav",
    skill: "Home Cook",
    category: "cooks",
    city: "Hyderabad",
    rating: "5.0",
    jobs: "198",
    rate: "₹450",
    unit: "Daily",
    photo: cookPhoto.url,
    badge: "ID + hygiene checked",
    about:
      "North Indian and Hyderabadi home cook available for daily meals, small parties and monthly tiffin. Menu planned with you every week.",
    skills: ["North Indian", "Hyderabadi", "Tiffin service", "Party cooking", "Vegetarian & non-veg"],
    languages: ["Hindi", "Telugu", "English"],
    experience: "12 years",
    responseTime: "Usually replies in 20 min",
  },
  {
    id: "lakshmi-naidu",
    name: "Lakshmi Naidu",
    skill: "Home Cleaner",
    category: "cleaners",
    city: "Chennai",
    rating: "4.9",
    jobs: "534",
    rate: "₹280",
    unit: "Hourly",
    photo: cleanerPhoto.url,
    badge: "ID + background checked",
    about:
      "Deep-cleaning specialist for homes and small offices. Brings her own supplies, works to a checklist and shares before/after photos.",
    skills: ["Deep cleaning", "Kitchen & bathroom", "Sofa shampooing", "Floor polishing", "Office cleaning"],
    languages: ["Tamil", "English", "Hindi"],
    experience: "6 years",
    responseTime: "Usually replies in 5 min",
  },
  {
    id: "imran-sheikh",
    name: "Imran Sheikh",
    skill: "Carpenter",
    category: "carpenters",
    city: "Mumbai",
    rating: "4.7",
    jobs: "164",
    rate: "₹400",
    unit: "Daily",
    photo: carpenterPhoto.url,
    badge: "ID + skills checked",
    about:
      "Furniture maker and fitter working on modular wardrobes, kitchen units, door frames and repairs. Precise measurements and a clean finish.",
    skills: ["Modular furniture", "Wardrobe & kitchen", "Door & window repair", "Wood polishing", "Custom shelves"],
    languages: ["Hindi", "English", "Urdu"],
    experience: "11 years",
    responseTime: "Usually replies in 30 min",
  },
  {
    id: "deepak-verma",
    name: "Deepak Verma",
    skill: "Painter",
    category: "painters",
    city: "Delhi NCR",
    rating: "4.6",
    jobs: "221",
    rate: "₹320",
    unit: "Daily",
    photo: painterPhoto.url,
    badge: "ID + skills checked",
    about:
      "Interior and exterior painter for flats, shops and staircases. Helps pick shades, covers furniture properly and leaves the site tidy.",
    skills: ["Interior painting", "Exterior painting", "Texture finish", "Putty & primer", "Shade consulting"],
    languages: ["Hindi", "English"],
    experience: "8 years",
    responseTime: "Usually replies in 25 min",
  },
  {
    id: "kavita-joshi",
    name: "Kavita Joshi",
    skill: "Security Guard",
    category: "security-guards",
    city: "Pune",
    rating: "4.8",
    jobs: "143",
    rate: "₹350",
    unit: "Daily",
    photo: guardPhoto.url,
    badge: "ID + background checked",
    about:
      "Trained security guard for societies, shops and events. Handles visitor logs, gate checks, CCTV monitoring and emergency response.",
    skills: ["Gate security", "Visitor management", "CCTV monitoring", "Event security", "Night shift"],
    languages: ["Hindi", "Marathi", "English"],
    experience: "5 years",
    responseTime: "Usually replies in 15 min",
  },
  {
    id: "rakesh-meena",
    name: "Rakesh Meena",
    skill: "Construction Worker",
    category: "construction",
    city: "Delhi NCR",
    rating: "4.7",
    jobs: "389",
    rate: "₹500",
    unit: "Daily",
    photo: constructionPhoto.url,
    badge: "ID + skills checked",
    about:
      "Experienced site worker for masonry, plastering, tiling support and general construction labour. Works with your contractor or independently.",
    skills: ["Masonry", "Plastering", "Tile support", "Concrete work", "Site labour"],
    languages: ["Hindi"],
    experience: "14 years",
    responseTime: "Usually replies in 40 min",
  },
  {
    id: "arjun-nair",
    name: "Arjun Nair",
    skill: "Driver",
    category: "drivers",
    city: "Bengaluru",
    rating: "4.9",
    jobs: "305",
    rate: "₹300",
    unit: "Daily",
    photo: driverPhoto.url,
    badge: "ID + licence checked",
    about:
      "Professional driver with a valid commercial licence and a clean record. Available for daily commute, outstation trips and family errands.",
    skills: ["Daily commute", "Outstation trips", "Airport drops", "Manual & automatic", "Night driving"],
    languages: ["Malayalam", "English", "Kannada", "Hindi"],
    experience: "10 years",
    responseTime: "Usually replies in 10 min",
  },
  {
    id: "sunita-devi",
    name: "Sunita Devi",
    skill: "Helper",
    category: "helpers",
    city: "Kolkata",
    rating: "4.8",
    jobs: "512",
    rate: "₹250",
    unit: "Daily",
    photo: helperPhoto.url,
    badge: "ID + background checked",
    about:
      "Reliable helper for shifting, packing, loading and general household assistance. Punctual, careful with belongings and comfortable with heavy lifting.",
    skills: ["Home shifting", "Packing", "Loading & unloading", "Household help", "Event setup"],
    languages: ["Hindi", "Bengali"],
    experience: "4 years",
    responseTime: "Usually replies in 8 min",
  },
  {
    id: "mohan-reddy",
    name: "Mohan Reddy",
    skill: "Plumber",
    category: "plumbers",
    city: "Hyderabad",
    rating: "4.7",
    jobs: "233",
    rate: "₹330",
    unit: "Hourly",
    photo: plumberPhoto.url,
    badge: "ID + skills checked",
    about:
      "Plumber handling residential fittings, motor and pump repair, and overhead tank plumbing. Available for emergency night calls.",
    skills: ["Pipe fitting", "Motor & pump repair", "Overhead tank", "Bathroom fitting", "Emergency calls"],
    languages: ["Telugu", "Hindi", "English"],
    experience: "8 years",
    responseTime: "Usually replies in 12 min",
  },
  {
    id: "priya-menon",
    name: "Priya Menon",
    skill: "Home Cook",
    category: "cooks",
    city: "Chennai",
    rating: "4.9",
    jobs: "176",
    rate: "₹420",
    unit: "Daily",
    photo: cookPhoto.url,
    badge: "ID + hygiene checked",
    about:
      "South Indian home cook known for breakfast specials, sambar and healthy weekday meals. Also takes monthly tiffin contracts.",
    skills: ["South Indian", "Breakfast specials", "Tiffin service", "Diet meals", "Party cooking"],
    languages: ["Malayalam", "Tamil", "English"],
    experience: "6 years",
    responseTime: "Usually replies in 18 min",
  },
];

export function getWorker(id: string): Worker | undefined {
  return workers.find((w) => w.id === id);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function rateLabel(worker: Worker): string {
  const suffix = worker.unit === "Hourly" ? "hr" : worker.unit.toLowerCase();
  return `${worker.rate} / ${suffix}`;
}
