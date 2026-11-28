import type { Metadata } from "next";
import { deleteSubscriber } from "../../actions";
import { Card, Empty, PageTitle, fmtDate } from "@/components/admin/parts";
import { ActionButton } from "@/components/admin/ui";
import { connectDB } from "@/lib/db";
import { Subscriber } from "@/models";

export const metadata: Metadata = { title: "Subscribers" };

export default async function SubscribersPage() {
  await connectDB();
  const subs = await Subscriber.find().sort({ createdAt: -1 }).lean();

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <PageTitle title="Newsletter subscribers" text={`${subs.length} people signed up from the website footer.`} />
        {subs.length > 0 && (
          <a href="/api/admin/subscribers" className="mb-8 self-start rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink ring-1 ring-slate-200 hover:bg-slate-50">
            Download CSV
          </a>
        )}
      </div>
      <Card>
        {subs.length === 0 ? (
          <Empty text="No subscribers yet." icon="users" />
        ) : (
          <ul className="divide-y divide-slate-100">
            {subs.map((s) => (
              <li key={String(s._id)} className="flex items-center justify-between gap-4 px-5 py-3">
                <div>
                  <a href={`mailto:${s.email}`} className="font-medium text-ink hover:underline">{s.email}</a>
                  <p className="text-xs text-slate-400">Joined {fmtDate(s.createdAt)}</p>
                </div>
                <ActionButton action={deleteSubscriber} id={String(s._id)} confirm={`Remove ${s.email}?`} className="rounded-lg px-3 py-1.5 text-sm font-semibold text-rose-600 hover:bg-rose-50">
                  Remove
                </ActionButton>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
