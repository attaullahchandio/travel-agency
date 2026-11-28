import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

// Reuse compiled models across hot reloads.
function model<T extends Schema>(name: string, schema: T) {
  return (mongoose.models[name] as Model<InferSchemaType<T>>) ?? mongoose.model(name, schema);
}

const PackageSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    destination: { type: String, default: "", index: true }, // destination slug
    image: { type: String, required: true },
    days: { type: Number, required: true, min: 1 },
    nights: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, default: null },
    rating: { type: Number, default: 5, min: 0, max: 5 },
    reviews: { type: Number, default: 0, min: 0 },
    category: { type: String, enum: ["Domestic", "International", "Umrah", "Honeymoon"], required: true },
    groupSize: { type: String, default: "" },
    overview: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    included: { type: [String], default: [] },
    excluded: { type: [String], default: [] },
    itinerary: { type: [{ day: Number, title: String, detail: String, _id: false }], default: [] },
    featured: { type: Boolean, default: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const DestinationSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    region: { type: String, enum: ["Pakistan", "Asia", "Middle East", "Europe", "Other"], default: "Other" },
    image: { type: String, required: true },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const TestimonialSchema = new Schema(
  {
    name: { type: String, required: true },
    city: { type: String, default: "" },
    image: { type: String, default: "" },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    text: { type: String, required: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const BookingSchema = new Schema(
  {
    package: { type: Schema.Types.ObjectId, ref: "Package" },
    packageTitle: { type: String, required: true },
    pricePerPerson: { type: Number, default: 0 },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: "" },
    date: { type: Date, required: true },
    travellers: { type: Number, required: true, min: 1 },
    notes: { type: String, default: "" },
    status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending", index: true },
  },
  { timestamps: true },
);

const MessageSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    interest: { type: String, default: "" },
    message: { type: String, required: true },
    read: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
);

const SubscriberSchema = new Schema(
  { email: { type: String, required: true, unique: true, lowercase: true, trim: true } },
  { timestamps: true },
);

const SettingsSchema = new Schema(
  {
    key: { type: String, default: "site", unique: true },
    name: String,
    tagline: String,
    description: String,
    phone: String,
    whatsapp: String,
    email: String,
    address: String,
    hours: String,
    mapQuery: String,
    facebook: String,
    instagram: String,
    twitter: String,
    youtube: String,
  },
  { timestamps: true },
);

const AdminSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, default: "Admin" },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true },
);

// Uploaded images live in MongoDB so the site needs no extra storage service (works on Vercel).
const MediaSchema = new Schema(
  {
    filename: String,
    contentType: { type: String, required: true },
    size: Number,
    data: { type: Buffer, required: true },
  },
  { timestamps: true },
);

export const Package = model("Package", PackageSchema);
export const Destination = model("Destination", DestinationSchema);
export const Testimonial = model("Testimonial", TestimonialSchema);
export const Booking = model("Booking", BookingSchema);
export const Message = model("Message", MessageSchema);
export const Subscriber = model("Subscriber", SubscriberSchema);
export const Settings = model("Settings", SettingsSchema);
export const Admin = model("Admin", AdminSchema);
export const Media = model("Media", MediaSchema);
