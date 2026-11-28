import bcrypt from "bcryptjs";
import { Admin, Destination, Package, Settings, Testimonial } from "@/models";
import { seedDestinations, seedPackages, seedTestimonials } from "./data";
import { defaultSettings } from "./site";

// Which destination each sample package belongs to.
const packageDestination: Record<string, string> = {
  "hunza-naltar-5-days": "hunza",
  "skardu-shangrila-6-days": "skardu",
  "dubai-city-5-days": "dubai",
  "turkey-explorer-7-days": "istanbul",
  "maldives-honeymoon-5-days": "maldives",
};

const imagePath = (id: string) => `/images/${id}.jpg`;

/**
 * Runs once per server start. The settings document doubles as a "database initialised" marker,
 * so content you delete from the admin panel is never re-created.
 */
export async function ensureSeeded() {
  if (!(await Admin.exists({}))) {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    if (email && password) {
      await Admin.create({ email, name: "Admin", passwordHash: await bcrypt.hash(password, 10) });
      console.log(`[seed] Created admin account ${email}`);
    } else {
      console.warn("[seed] No admin exists and ADMIN_EMAIL / ADMIN_PASSWORD are not set.");
    }
  }

  if (await Settings.exists({ key: "site" })) return;

  await Settings.create({ key: "site", ...defaultSettings });

  if (!(await Destination.exists({}))) {
    await Destination.insertMany(
      seedDestinations.map((d, i) => ({
        slug: d.slug,
        name: d.name,
        country: d.country,
        region: d.region,
        image: imagePath(d.image),
        order: i,
      })),
    );
  }

  if (!(await Package.exists({}))) {
    await Package.insertMany(
      seedPackages.map((p) => ({
        ...p,
        image: imagePath(p.image),
        oldPrice: p.oldPrice ?? null,
        destination: packageDestination[p.slug] ?? "",
      })),
    );
  }

  if (!(await Testimonial.exists({}))) {
    await Testimonial.insertMany(seedTestimonials.map((t) => ({ ...t, image: imagePath(t.image) })));
  }

  console.log("[seed] Inserted sample destinations, packages and testimonials.");
}
