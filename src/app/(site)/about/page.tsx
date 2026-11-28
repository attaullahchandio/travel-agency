import type { Metadata } from "next";
import Image from "next/image";
import Icon from "@/components/Icon";
import { CtaBanner, PageHeader, SectionHeading } from "@/components/ui";
import { stats } from "@/lib/data";
import { img } from "@/lib/site";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about our travel agency, our team and our mission.",
};

const team = [
  { name: "Ahmed Raza", role: "Founder & CEO", image: "1507003211169-0a1dd7228f2d" },
  { name: "Sara Ahmed", role: "Tour Manager", image: "1438761681033-6461ffad8d80" },
  { name: "Hina Shah", role: "Customer Support", image: "1544005313-94ddf0286df2" },
];

const values = [
  { icon: "shield", title: "Trust", text: "Clear pricing and honest advice on every booking." },
  { icon: "headset", title: "Care", text: "We stay in touch with you through the whole trip." },
  { icon: "award", title: "Quality", text: "We work only with vetted hotels, guides and transport." },
];

export default async function AboutPage() {
  const site = await getSettings();
  return (
    <>
      <PageHeader title="About Us" text="A travel agency that has been planning trips for over 10 years." image="1570077188670-e3a8d69ac5ff" />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading center={false} eyebrow="Our Story" title={`Who we are`} />
          <p className="mt-5 leading-relaxed text-slate-600">
            {site.name} started in Islamabad with a small team that loved travelling. We began with tours of
            Northern Pakistan and now also arrange Umrah trips and international holidays to more than 40 destinations.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Our aim is simple: make travel easy, safe and affordable. We handle the visas, flights, hotels and
            itinerary, and you get a trip that goes to plan.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-extrabold text-brand-600">{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-[460px] overflow-hidden rounded-3xl bg-slate-200">
          <Image src={img("1469474968028-56623f02e42e", 1000)} alt="Travellers on a mountain road" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-brand-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Values" title="What we stand for" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-500 text-white"><Icon name={v.icon} className="h-7 w-7" /></span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Team" title="Meet the people behind your trips" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((t) => (
            <div key={t.name} className="overflow-hidden rounded-2xl bg-white text-center shadow-sm ring-1 ring-slate-100">
              <div className="relative h-64 bg-slate-200">
                <Image src={img(t.image, 500)} alt={t.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-ink">{t.name}</h3>
                <p className="text-sm text-brand-600">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
