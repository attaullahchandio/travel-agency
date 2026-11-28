import { z } from "zod";
import { isBot, ok, serverError, zodFail } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { Subscriber } from "@/models";

const schema = z.object({ email: z.string().trim().toLowerCase().email("Please enter a valid email") });

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (isBot(body)) return ok();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return zodFail(parsed.error);

    await connectDB();
    // Upsert so subscribing twice is not an error.
    await Subscriber.updateOne({ email: parsed.data.email }, { $setOnInsert: { email: parsed.data.email } }, { upsert: true });
    return ok({}, 201);
  } catch (e) {
    return serverError(e);
  }
}
