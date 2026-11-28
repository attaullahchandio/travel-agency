// Agency details: change these in one place and they update across the whole site.
export const site = {
  name: "SkyRoute Travels",
  tagline: "Your journey, our passion",
  description:
    "SkyRoute Travels plans tours, holiday packages, Umrah trips, visas, flights and hotel bookings for travellers in Pakistan and abroad.",
  phone: "+92 300 1234567",
  whatsapp: "923001234567", // international format, no + or spaces
  email: "info@skyroutetravels.com",
  address: "Office 12, Blue Area, Islamabad, Pakistan",
  hours: "Mon - Sat: 9:00 AM - 7:00 PM",
  social: {
    facebook: "#",
    instagram: "#",
    twitter: "#",
    youtube: "#",
  },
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

// Photos (from Unsplash) are stored locally in /public/images/<id>.jpg.
// next/image resizes them per screen size, so `_w` is kept only for readability at call sites.
export function img(id: string, _w = 1200) {
  void _w;
  return `/images/${id}.jpg`;
}
