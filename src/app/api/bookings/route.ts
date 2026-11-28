import { z } from "zod";
import { fail, isBot, ok, serverError, zodFail } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { Booking, Package } from "@/models";

const schema = z.object({
  packageId: z.string().regex(/^[a-f0-9]{24}$/, "Invalid package"),
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(25),
  email: z.union([z.literal(""), z.string().trim().email("Invalid email")]).optional(),
  date: z.coerce.date(),
  travellers: z.coerce.number().int().min(1).max(50),
  notes: z.string().trim().max(1000).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (isBot(body)) return ok(); // silently ignore spam
    const parsed = schema.safeParse(body);
    if (!parsed.success) return zodFail(parsed.error);
    const d = parsed.data;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (d.date < today) return fail("Travel date can't be in the past.");

    await connectDB();
    const pkg = await Package.findOne({ _id: d.packageId, published: true }).lean();
    if (!pkg) return fail("This package is no longer available.", 404);

    const booking = await Booking.create({
      package: pkg._id,
      packageTitle: pkg.title,
      pricePerPerson: pkg.price,
      name: d.name,
      phone: d.phone,
      email: d.email ?? "",
      date: d.date,
      travellers: d.travellers,
      notes: d.notes ?? "",
    });

    return ok({ id: String(booking._id), reference: String(booking._id).slice(-6).toUpperCase() }, 201);
  } catch (e) {
    return serverError(e);
  }
}
