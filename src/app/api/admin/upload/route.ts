import { fail, ok, serverError } from "@/lib/api";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Media } from "@/models";

const MAX_BYTES = 3 * 1024 * 1024; // the admin UI resizes images before upload, so real files are much smaller
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export async function POST(req: Request) {
  try {
    if (!(await getSession())) return fail("Unauthorized", 401);

    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return fail("No file uploaded.");
    if (!TYPES.includes(file.type)) return fail("Only JPG, PNG, WEBP or GIF images are allowed.");
    if (file.size > MAX_BYTES) return fail("Image is too large (max 3 MB).");

    await connectDB();
    const m = await Media.create({
      filename: file.name,
      contentType: file.type,
      size: file.size,
      data: Buffer.from(await file.arrayBuffer()),
    });
    return ok({ url: `/api/media/${m._id}` }, 201);
  } catch (e) {
    return serverError(e);
  }
}
