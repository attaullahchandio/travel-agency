import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { CtaBanner, PageHeader, SectionHeading } from "@/components/ui";
import { faqs, services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Flights, hotels, visas, Umrah, car rental and travel insurance.",
};

const steps = [
  { n: "01", title: "Tell us your plan", text: "Share your destination, dates and budget by call, WhatsApp or our form." },
  { n: "02", title: "Get a custom quote", text: "We send you an itinerary with full pricing within 24 hours." },
  { n: "03", title: "Confirm & pay", text: "Confirm your booking with an advance payment through bank transfer or card." },
  { n: "04", title: "Enjoy your trip", text: "Travel with all documents ready and our team available 24/7." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our Services" text="Everything you need for a trip, booked in one place." image="1500530855697-b586d89ba3ee" />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-600">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold text-ink">{s.title}</h2>
              <p className="mt-2 text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="How It Works" title="Booking in 4 steps" />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent-500 text-xl font-bold text-white">{s.n}</span>
                <h3 className="mt-4 font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-xl bg-white p-5 ring-1 ring-slate-100">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-900">
                {f.q}
                <span className="text-brand-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
