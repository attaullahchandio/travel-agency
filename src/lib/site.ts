import type { SiteSettings } from "./types";

// Default agency details. They are copied into the database on first run;
// after that, edit them from Admin → Settings.
export const defaultSettings: SiteSettings = {
  name: "SkyRoute Travels",
  tagline: "Your journey, our passion",
  description:
    "SkyRoute Travels plans tours, holiday packages, Umrah trips, visas, flights and hotel bookings for travellers in Pakistan and abroad.",
  phone: "+92 300 1234567",
  whatsapp: "923001234567", // international format, no + or spaces
  email: "info@skyroutetravels.com",
  address: "Office 12, Blue Area, Islamabad, Pakistan",
  hours: "Mon - Sat: 9:00 AM - 7:00 PM",
  mapQuery: "Blue Area Islamabad",
  facebook: "#",
  instagram: "#",
  twitter: "#",
  youtube: "#",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function formatPrice(pkr: number) {
  return "PKR " + pkr.toLocaleString("en-PK");
}

/**
 * Resolves an image reference to a URL. Accepts a full URL or path ("/images/x.jpg",
 * "/api/media/<id>", "https://...") or a bare Unsplash photo id stored in /public/images.
 */
export function img(ref: string, _w = 1200) {
  void _w;
  if (!ref) return "/images/1488646953014-85cb44e25828.jpg";
  if (ref.startsWith("/") || ref.startsWith("http")) return ref;
  return `/images/${ref}.jpg`;
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
