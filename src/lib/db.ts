import dns from "node:dns";
import mongoose from "mongoose";

// Cache the connection across hot reloads (dev) and warm serverless invocations (Vercel).
type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null; seeded?: Promise<void> };
const g = globalThis as unknown as { _mongoose?: Cache };
const cache: Cache = g._mongoose ?? (g._mongoose = { conn: null, promise: null });

// Used when the connection string doesn't name a database (e.g. ".../?retryWrites=true").
const DEFAULT_DB = "travel-agency";

function isSrvDnsError(e: unknown) {
  const msg = e instanceof Error ? e.message : String(e);
  return /querySrv|querytxt|ECONNREFUSED.*_mongodb|ENOTFOUND _mongodb|ETIMEOUT.*_mongodb/i.test(msg);
}

async function open(uri: string) {
  const opts = { bufferCommands: false, serverSelectionTimeoutMS: 15000, dbName: DEFAULT_DB };
  // If the URI already contains a database name, let it win.
  if (/mongodb(\+srv)?:\/\/[^/]+\/[^/?]+/.test(uri)) delete (opts as Partial<typeof opts>).dbName;

  try {
    return await mongoose.connect(uri, opts);
  } catch (e) {
    // "mongodb+srv://" needs a DNS SRV lookup. Some local DNS setups (VPNs, DNS filters, some routers)
    // refuse SRV queries from Node, so retry once with public DNS resolvers.
    if (uri.startsWith("mongodb+srv://") && isSrvDnsError(e)) {
      console.warn("[db] SRV DNS lookup failed with the system resolver, retrying with public DNS (1.1.1.1 / 8.8.8.8).");
      dns.setServers(["1.1.1.1", "8.8.8.8", ...dns.getServers()]);
      return await mongoose.connect(uri, opts);
    }
    throw e;
  }
}

export async function connectDB() {
  if (cache.conn) return cache.conn;

  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("MONGODB_URI is not set. Add it to .env.local (locally) or the Vercel project's Environment Variables.");
  }
  if (uri.includes("<db_password>")) {
    throw new Error("MONGODB_URI still contains <db_password>. Replace it with your real MongoDB password in .env.local.");
  }

  if (!cache.promise) cache.promise = open(uri);
  try {
    cache.conn = await cache.promise;
  } catch (e) {
    cache.promise = null;
    throw e;
  }

  // First run on an empty database: create the admin account and sample content.
  if (!cache.seeded) {
    cache.seeded = import("./seed").then((m) => m.ensureSeeded()).catch((e) => {
      cache.seeded = undefined;
      throw e;
    });
  }
  await cache.seeded;

  return cache.conn;
}
