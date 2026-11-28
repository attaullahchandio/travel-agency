// Plain (serialisable) shapes passed from the database layer to pages and components.

export const CATEGORIES = ["Domestic", "International", "Umrah", "Honeymoon"] as const;
export type Category = (typeof CATEGORIES)[number];

export const REGIONS = ["Pakistan", "Middle East", "Asia", "Europe", "Other"] as const;
export type Region = (typeof REGIONS)[number];

export const BOOKING_STATUSES = ["pending", "confirmed", "cancelled"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export type ItineraryDay = { day: number; title: string; detail: string };

export type TourPackage = {
  id: string;
  slug: string;
  title: string;
  location: string;
  destination: string;
  image: string;
  days: number;
  nights: number;
  price: number;
  oldPrice: number | null;
  rating: number;
  reviews: number;
  category: Category;
  groupSize: string;
  overview: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: ItineraryDay[];
  featured: boolean;
  published: boolean;
};

export type Destination = {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: Region;
  image: string;
  order: number;
  published: boolean;
  tours: number; // computed: published packages linked to this destination
  startingFrom: number | null; // computed: cheapest linked package
};

export type Testimonial = {
  id: string;
  name: string;
  city: string;
  image: string;
  rating: number;
  text: string;
  published: boolean;
};

export type SiteSettings = {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  mapQuery: string;
  facebook: string;
  instagram: string;
  twitter: string;
  youtube: string;
};
