import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { PageHeader } from "@/components/ui";
import { getPackages, getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch for tour bookings, custom trips and visa help.",
};

export default async function ContactPage() {
  const [site, packages] = await Promise.all([getSettings(), getPackages()]);
  const info = [
    { icon: "pin", title: "Visit Us", text: site.address },
    { icon: "phone", title: "Call Us", text: site.phone },
    { icon: "mail", title: "Email Us", text: site.email },
    { icon: "clock", title: "Office Hours", text: site.hours },
  ];

  return (
    <>
      <PageHeader title="Contact Us" text="Have a question or want a custom trip? We're happy to help." image="1528181304800-259b08848526" />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="font-display text-3xl font-semibold text-ink">Get in touch</h2>
          <p className="text-slate-600">Fill in the form, or reach us directly using the details below. We usually reply within a few hours.</p>
          {info.map((i) => (
            <div key={i.title} className="flex gap-4 rounded-3xl bg-white p-5 shadow-[0_10px_40px_-15px_rgba(10,22,48,0.12)] ring-1 ring-slate-100">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-600"><Icon name={i.icon} className="h-6 w-6" /></span>
              <div>
                <h3 className="font-semibold text-slate-900">{i.title}</h3>
                <p className="text-sm text-slate-600">{i.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8 lg:col-span-3">
          <ContactForm packageTitles={packages.map((p) => p.title)} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="h-80 overflow-hidden rounded-2xl ring-1 ring-slate-100">
          <iframe
            title="Office location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery || site.address)}&output=embed`}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
