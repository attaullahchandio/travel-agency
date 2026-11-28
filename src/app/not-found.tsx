import Image from "next/image";
import Link from "next/link";
import { img } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-ink px-4 pt-24 text-center text-white">
      <Image src={img("1488646953014-85cb44e25828", 1600)} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
      <p className="font-display text-9xl font-semibold text-accent-400">404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold">Looks like you&apos;re lost</h1>
      <p className="mt-3 text-white/70">We couldn&apos;t find the page you were looking for.</p>
      <Link href="/" className="mt-8 rounded-full bg-accent-500 px-8 py-4 font-semibold hover:bg-accent-600">Back to Home</Link>
    </section>
  );
}
