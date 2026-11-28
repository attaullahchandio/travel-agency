import "server-only";
import { cache } from "react";
import { connectDB } from "./db";
import { defaultSettings } from "./site";
import type { Destination, SiteSettings, Testimonial, TourPackage } from "./types";
import { Destination as DestinationModel, Package, Settings, Testimonial as TestimonialModel } from "@/models";

/* eslint-disable @typescript-eslint/no-explicit-any */
// Convert lean Mongo documents into plain, serialisable objects.

export function toPackage(d: any): TourPackage {
  return {
    id: String(d._id),
    slug: d.slug,
    title: d.title,
    location: d.location,
    destination: d.destination ?? "",
    image: d.image,
    days: d.days,
    nights: d.nights,
    price: d.price,
    oldPrice: d.oldPrice ?? null,
    rating: d.rating ?? 0,
    reviews: d.reviews ?? 0,
    category: d.category,
    groupSize: d.groupSize ?? "",
    overview: d.overview ?? "",
    highlights: d.highlights ?? [],
    included: d.included ?? [],
    excluded: d.excluded ?? [],
    itinerary: (d.itinerary ?? []).map((i: any) => ({ day: i.day, title: i.title, detail: i.detail })),
    featured: !!d.featured,
    published: d.published !== false,
  };
}

export function toTestimonial(d: any): Testimonial {
  return { id: String(d._id), name: d.name, city: d.city ?? "", image: d.image ?? "", rating: d.rating, text: d.text, published: d.published !== false };
}

export const getSettings = cache(async (): Promise<SiteSettings> => {
  await connectDB();
  const s: any = await Settings.findOne({ key: "site" }).lean();
  const out = { ...defaultSettings };
  if (s) for (const k of Object.keys(out) as (keyof SiteSettings)[]) if (typeof s[k] === "string") out[k] = s[k];
  return out;
});

export async function getPackages(opts: { q?: string; category?: string; destination?: string; featured?: boolean; limit?: number } = {}) {
  await connectDB();
  const filter: Record<string, unknown> = { published: true };
  if (opts.category) filter.category = opts.category;
  if (opts.destination) filter.destination = opts.destination;
  if (opts.featured) filter.featured = true;
  let docs = (await Package.find(filter).sort({ featured: -1, createdAt: 1 }).lean()).map(toPackage);
  const words = (opts.q ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length) {
    docs = docs.filter((p) => {
      const hay = `${p.title} ${p.location} ${p.category} ${p.destination}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }
  return opts.limit ? docs.slice(0, opts.limit) : docs;
}

export async function getPackageBySlug(slug: string) {
  await connectDB();
  const d = await Package.findOne({ slug, published: true }).lean();
  return d ? toPackage(d) : null;
}

export const getDestinations = cache(async (): Promise<Destination[]> => {
  await connectDB();
  const [dests, stats] = await Promise.all([
    DestinationModel.find({ published: true }).sort({ order: 1, createdAt: 1 }).lean(),
    Package.aggregate([
      { $match: { published: true, destination: { $ne: "" } } },
      { $group: { _id: "$destination", tours: { $sum: 1 }, startingFrom: { $min: "$price" } } },
    ]),
  ]);
  const byDest = new Map(stats.map((s: any) => [s._id, s]));
  return dests.map((d: any) => ({
    id: String(d._id),
    slug: d.slug,
    name: d.name,
    country: d.country,
    region: d.region,
    image: d.image,
    order: d.order ?? 0,
    published: d.published !== false,
    tours: byDest.get(d.slug)?.tours ?? 0,
    startingFrom: byDest.get(d.slug)?.startingFrom ?? null,
  }));
});

export async function getTestimonials() {
  await connectDB();
  return (await TestimonialModel.find({ published: true }).sort({ createdAt: -1 }).lean()).map(toTestimonial);
}
