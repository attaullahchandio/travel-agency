import { fail } from "@/lib/api";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Subscriber } from "@/models";

// CSV export of newsletter subscribers (admin only).
export async function GET() {
  if (!(await getSession())) return fail("Unauthorized", 401);
  await connectDB();
  const subs = await Subscriber.find().sort({ createdAt: -1 }).lean();
  const csv = ["email,subscribed_at", ...subs.map((s) => `"${s.email.replace(/"/g, '""')}",${new Date(s.createdAt).toISOString()}`)].join("\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="subscribers-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
