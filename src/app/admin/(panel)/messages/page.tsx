import type { Metadata } from "next";
import { deleteMessage, toggleMessageRead } from "../../actions";
import Icon from "@/components/Icon";
import { Badge, Card, Empty, PageTitle, fmtDate } from "@/components/admin/parts";
import { ActionButton } from "@/components/admin/ui";
import { connectDB } from "@/lib/db";
import { Message } from "@/models";

export const metadata: Metadata = { title: "Messages" };

export default async function MessagesPage() {
  await connectDB();
  const messages = await Message.find().sort({ read: 1, createdAt: -1 }).limit(300).lean();

  return (
    <>
      <PageTitle title="Messages" text="Enquiries sent from the Contact page. Unread messages are listed first." />
      <Card>
        {messages.length === 0 ? (
          <Empty text="No messages yet." icon="mail" />
        ) : (
          <ul className="divide-y divide-slate-100">
            {messages.map((m) => {
              const id = String(m._id);
              return (
                <li key={id} className={`p-5 ${m.read ? "" : "bg-brand-50/40"}`}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-ink">{m.name}</p>
                        {!m.read && <Badge kind="unread">New</Badge>}
                        {m.interest && <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">{m.interest}</span>}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                        <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your enquiry")}`} className="flex items-center gap-1.5 hover:text-ink"><Icon name="mail" className="h-3.5 w-3.5" />{m.email}</a>
                        {m.phone && <a href={`tel:${m.phone}`} className="flex items-center gap-1.5 hover:text-ink"><Icon name="phone" className="h-3.5 w-3.5" />{m.phone}</a>}
                        <span className="text-xs text-slate-400">{fmtDate(m.createdAt, true)}</span>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your enquiry")}`} className="rounded-lg bg-brand-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-800">Reply</a>
                      <ActionButton action={toggleMessageRead} id={id} className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">
                        {m.read ? "Mark unread" : "Mark read"}
                      </ActionButton>
                      <ActionButton action={deleteMessage} id={id} confirm="Delete this message?" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-rose-600 hover:bg-rose-50">
                        Delete
                      </ActionButton>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">{m.message}</p>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </>
  );
}
