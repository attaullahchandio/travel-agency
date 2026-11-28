import type { Metadata } from "next";
import Link from "next/link";
import { deleteTestimonial } from "../../actions";
import { Stars } from "@/components/Icon";
import { Badge, Card, Empty, PageTitle, Saved } from "@/components/admin/parts";
import { ActionButton } from "@/components/admin/ui";
import { connectDB } from "@/lib/db";
import { toTestimonial } from "@/lib/queries";
import { img } from "@/lib/site";
import { Testimonial } from "@/models";

export const metadata: Metadata = { title: "Testimonials" };

export default async function AdminTestimonials({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  await connectDB();
  const items = (await Testimonial.find().sort({ createdAt: -1 }).lean()).map(toTestimonial);

  return (
    <>
      <PageTitle title="Testimonials" text="Customer reviews shown on the home page." action={{ href: "/admin/testimonials/new", label: "Add testimonial" }} />
      <Saved show={!!saved} text="Testimonial saved." />
      <Card>
        {items.length === 0 ? (
          <Empty text="No testimonials yet." icon="quote" />
        ) : (
          <ul className="divide-y divide-slate-100">
            {items.map((t) => (
              <li key={t.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
                {t.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img(t.image)} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" />
                ) : (
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-100 font-bold text-brand-800">{t.name.charAt(0)}</span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-ink">{t.name}</p>
                    {t.city && <span className="text-sm text-slate-400">{t.city}</span>}
                    <Stars rating={t.rating} className="h-3.5 w-3.5" />
                    {!t.published && <Badge kind="draft">Hidden</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{t.text}</p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/admin/testimonials/${t.id}`} className="rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-100">Edit</Link>
                  <ActionButton action={deleteTestimonial} id={t.id} confirm="Delete this testimonial?" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-rose-600 hover:bg-rose-50">
                    Delete
                  </ActionButton>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
