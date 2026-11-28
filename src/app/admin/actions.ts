"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { endSession, requireAdmin, startSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { slugify } from "@/lib/site";
import { BOOKING_STATUSES, CATEGORIES, REGIONS } from "@/lib/types";
import { Admin, Booking, Destination, Message, Package, Settings, Subscriber, Testimonial } from "@/models";

export type FormState = { error?: string; success?: string } | undefined;

const lines = (v: FormDataEntryValue | null) =>
  String(v ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

const bool = (v: FormDataEntryValue | null) => v === "on" || v === "true";
const firstIssue = (e: z.ZodError) => {
  const i = e.issues[0];
  return i ? `${i.path.join(".") || "Field"}: ${i.message}` : "Invalid input";
};
const isObjectId = (id: string) => /^[a-f0-9]{24}$/.test(id);
const duplicateKey = (e: unknown) => typeof e === "object" && e !== null && (e as { code?: number }).code === 11000;

/* ───────────────────────── Auth ───────────────────────── */

let dummy: Promise<string> | undefined;
const dummyHash = () => (dummy ??= bcrypt.hash("not-a-real-password", 10));

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "Please enter your email and password." };

  try {
    await connectDB();
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not connect to the database." };
  }
  const admin = await Admin.findOne({ email });
  // Compare against a dummy hash when the user doesn't exist, so timing doesn't reveal valid emails.
  const ok = await bcrypt.compare(password, admin?.passwordHash ?? (await dummyHash()));
  if (!admin || !ok) return { error: "Incorrect email or password." };

  await startSession({ sub: String(admin._id), email: admin.email, name: admin.name ?? "Admin" });
  const next = String(form.get("next") ?? "");
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function changePassword(_: FormState, form: FormData): Promise<FormState> {
  const session = await requireAdmin();
  const current = String(form.get("current") ?? "");
  const next = String(form.get("next") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  if (next.length < 8) return { error: "New password must be at least 8 characters." };
  if (next !== confirm) return { error: "New passwords don't match." };

  await connectDB();
  const admin = await Admin.findById(session.sub);
  if (!admin || !(await bcrypt.compare(current, admin.passwordHash))) return { error: "Current password is incorrect." };
  admin.passwordHash = await bcrypt.hash(next, 10);
  await admin.save();
  return { success: "Password updated." };
}

/* ───────────────────────── Packages ───────────────────────── */

const packageSchema = z.object({
  title: z.string().trim().min(3, "Title is required"),
  slug: z.string().trim(),
  location: z.string().trim().min(2, "Location is required"),
  destination: z.string().trim(),
  image: z.string().trim().min(1, "Please add a cover image"),
  category: z.enum(CATEGORIES),
  days: z.coerce.number().int().min(1, "Days must be at least 1"),
  nights: z.coerce.number().int().min(0),
  price: z.coerce.number().min(0, "Price is required"),
  oldPrice: z.preprocess((v) => (v === "" || v === null ? null : v), z.coerce.number().min(0).nullable()),
  rating: z.coerce.number().min(0).max(5),
  reviews: z.coerce.number().int().min(0),
  groupSize: z.string().trim(),
  overview: z.string().trim(),
});

export async function savePackage(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = packageSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const d = parsed.data;
  if (d.oldPrice !== null && d.oldPrice <= d.price) d.oldPrice = null; // an "old price" lower than the price makes no sense

  let itinerary: { day: number; title: string; detail: string }[] = [];
  try {
    itinerary = (JSON.parse(String(form.get("itinerary") || "[]")) as { title: string; detail: string }[])
      .filter((r) => r.title?.trim())
      .map((r, i) => ({ day: i + 1, title: r.title.trim(), detail: (r.detail ?? "").trim() }));
  } catch {
    return { error: "Itinerary data is invalid." };
  }

  const doc = {
    ...d,
    slug: slugify(d.slug || d.title),
    highlights: lines(form.get("highlights")),
    included: lines(form.get("included")),
    excluded: lines(form.get("excluded")),
    itinerary,
    featured: bool(form.get("featured")),
    published: bool(form.get("published")),
  };
  if (!doc.slug) return { error: "Please enter a valid title or URL slug." };

  const id = String(form.get("id") ?? "");
  await connectDB();
  try {
    if (id) {
      if (!isObjectId(id)) return { error: "Invalid package." };
      await Package.updateOne({ _id: id }, doc, { runValidators: true });
    } else {
      await Package.create(doc);
    }
  } catch (e) {
    if (duplicateKey(e)) return { error: `Another package already uses the URL "${doc.slug}". Change the slug.` };
    throw e;
  }
  revalidatePath("/admin/packages");
  redirect("/admin/packages?saved=1");
}

export async function deletePackage(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  if (!isObjectId(id)) return;
  await connectDB();
  await Package.deleteOne({ _id: id });
  revalidatePath("/admin/packages");
}

export async function togglePackage(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  const field = String(form.get("field"));
  if (!isObjectId(id) || !["published", "featured"].includes(field)) return;
  await connectDB();
  const p = await Package.findById(id);
  if (!p) return;
  p.set(field, !p.get(field));
  await p.save();
  revalidatePath("/admin/packages");
}

/* ───────────────────────── Destinations ───────────────────────── */

const destinationSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  slug: z.string().trim(),
  country: z.string().trim().min(2, "Country is required"),
  region: z.enum(REGIONS),
  image: z.string().trim().min(1, "Please add an image"),
  order: z.coerce.number().int().default(0),
});

export async function saveDestination(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = destinationSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const doc = { ...parsed.data, slug: slugify(parsed.data.slug || parsed.data.name), published: bool(form.get("published")) };
  if (!doc.slug) return { error: "Please enter a valid name or slug." };

  const id = String(form.get("id") ?? "");
  await connectDB();
  try {
    if (id) {
      if (!isObjectId(id)) return { error: "Invalid destination." };
      const before = await Destination.findById(id).lean();
      await Destination.updateOne({ _id: id }, doc, { runValidators: true });
      // Keep packages linked if the slug changed.
      if (before && before.slug !== doc.slug) await Package.updateMany({ destination: before.slug }, { destination: doc.slug });
    } else {
      await Destination.create(doc);
    }
  } catch (e) {
    if (duplicateKey(e)) return { error: `Another destination already uses the slug "${doc.slug}".` };
    throw e;
  }
  revalidatePath("/admin/destinations");
  redirect("/admin/destinations?saved=1");
}

export async function deleteDestination(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  if (!isObjectId(id)) return;
  await connectDB();
  const d = await Destination.findByIdAndDelete(id).lean();
  if (d) await Package.updateMany({ destination: d.slug }, { destination: "" });
  revalidatePath("/admin/destinations");
}

/* ───────────────────────── Testimonials ───────────────────────── */

const testimonialSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  city: z.string().trim(),
  image: z.string().trim(),
  rating: z.coerce.number().int().min(1).max(5),
  text: z.string().trim().min(5, "Review text is required"),
});

export async function saveTestimonial(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = testimonialSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const doc = { ...parsed.data, published: bool(form.get("published")) };
  const id = String(form.get("id") ?? "");
  await connectDB();
  if (id) {
    if (!isObjectId(id)) return { error: "Invalid testimonial." };
    await Testimonial.updateOne({ _id: id }, doc, { runValidators: true });
  } else {
    await Testimonial.create(doc);
  }
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=1");
}

export async function deleteTestimonial(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  if (!isObjectId(id)) return;
  await connectDB();
  await Testimonial.deleteOne({ _id: id });
  revalidatePath("/admin/testimonials");
}

/* ───────────────────────── Bookings ───────────────────────── */

export async function setBookingStatus(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  const status = String(form.get("status"));
  if (!isObjectId(id) || !(BOOKING_STATUSES as readonly string[]).includes(status)) return;
  await connectDB();
  await Booking.updateOne({ _id: id }, { status });
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function deleteBooking(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  if (!isObjectId(id)) return;
  await connectDB();
  await Booking.deleteOne({ _id: id });
  revalidatePath("/admin/bookings");
}

/* ───────────────────────── Messages ───────────────────────── */

export async function toggleMessageRead(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  if (!isObjectId(id)) return;
  await connectDB();
  const m = await Message.findById(id);
  if (!m) return;
  m.read = !m.read;
  await m.save();
  revalidatePath("/admin/messages");
}

export async function deleteMessage(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  if (!isObjectId(id)) return;
  await connectDB();
  await Message.deleteOne({ _id: id });
  revalidatePath("/admin/messages");
}

/* ───────────────────────── Subscribers ───────────────────────── */

export async function deleteSubscriber(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  if (!isObjectId(id)) return;
  await connectDB();
  await Subscriber.deleteOne({ _id: id });
  revalidatePath("/admin/subscribers");
}

/* ───────────────────────── Settings ───────────────────────── */

const settingsSchema = z.object({
  name: z.string().trim().min(2, "Agency name is required"),
  tagline: z.string().trim(),
  description: z.string().trim(),
  phone: z.string().trim(),
  whatsapp: z.string().trim().transform((v) => v.replace(/\D/g, "")),
  email: z.union([z.literal(""), z.string().trim().email("Invalid email")]),
  address: z.string().trim(),
  hours: z.string().trim(),
  mapQuery: z.string().trim(),
  facebook: z.string().trim(),
  instagram: z.string().trim(),
  twitter: z.string().trim(),
  youtube: z.string().trim(),
});

export async function saveSettings(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = settingsSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  await connectDB();
  await Settings.updateOne({ key: "site" }, { $set: parsed.data }, { upsert: true });
  revalidatePath("/", "layout");
  return { success: "Settings saved. The website now shows the new details." };
}
