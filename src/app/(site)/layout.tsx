import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getDestinations, getSettings } from "@/lib/queries";

// Content comes from MongoDB and can change from the admin panel at any time.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: `${s.name} | Tours, Umrah & Holiday Packages`, template: `%s | ${s.name}` },
    description: s.description,
    keywords: ["travel agency", "tour packages", "Umrah packages", "Hunza tour", "Dubai package", "Pakistan travel"],
    openGraph: { title: s.name, description: s.description, type: "website" },
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, destinations] = await Promise.all([getSettings(), getDestinations()]);
  return (
    <>
      <Navbar settings={settings} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} destinations={destinations.slice(0, 6)} />
      <WhatsAppButton whatsapp={settings.whatsapp} />
    </>
  );
}
