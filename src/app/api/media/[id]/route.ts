import { connectDB } from "@/lib/db";
import { Media } from "@/models";

// Serves images uploaded from the admin panel. Uploaded files never change, so they cache forever.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9]{24}$/.test(id)) return new Response("Not found", { status: 404 });

  await connectDB();
  const m = await Media.findById(id).lean();
  if (!m) return new Response("Not found", { status: 404 });

  const buf = m.data as unknown as { buffer: ArrayBuffer } | Buffer;
  const bytes = Buffer.isBuffer(buf) ? buf : Buffer.from((buf as { buffer: ArrayBuffer }).buffer);
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": m.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
