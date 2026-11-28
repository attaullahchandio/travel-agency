import { z } from "zod";
import { isBot, ok, serverError, zodFail } from "@/lib/api";
import { connectDB } from "@/lib/db";
import { Message } from "@/models";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().max(25).optional(),
  interest: z.string().trim().max(150).optional(),
  message: z.string().trim().min(5, "Message is too short").max(3000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (isBot(body)) return ok();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return zodFail(parsed.error);

    await connectDB();
    await Message.create(parsed.data);
    return ok({}, 201);
  } catch (e) {
    return serverError(e);
  }
}
