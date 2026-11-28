import type { Metadata } from "next";
import Link from "next/link";
import { deleteBooking, setBookingStatus } from "../../actions";
import Icon from "@/components/Icon";
import { Badge, Card, Empty, PageTitle, fmtDate } from "@/components/admin/parts";
import { ActionButton } from "@/components/admin/ui";
import { connectDB } from "@/lib/db";
import { formatPrice } from "@/lib/site";
import { BOOKING_STATUSES } from "@/lib/types";
import { Booking } from "@/models";

export const metadata: Metadata = { title: "Bookings" };

const tabs = ["all", ...BOOKING_STATUSES] as const;

export default async function BookingsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status = "all" } = await searchParams;
  await connectDB();
  const filter = status !== "all" && (BOOKING_STATUSES as readonly string[]).includes(status) ? { status } : {};
  const [bookings, counts] = await Promise.all([
    Booking.find(filter).sort({ createdAt: -1 }).limit(200).lean(),
    Booking.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }]),
  ]);
  const countOf = (s: string) => (s === "all" ? counts.reduce((a, c) => a + c.n, 0) : counts.find((c) => c._id === s)?.n ?? 0);

  return (
    <>
      <PageTitle title="Bookings" text="Booking requests from the package pages. Confirm or cancel them after you contact the customer." />

      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t}
            href={t === "all" ? "/admin/bookings" : `/admin/bookings?status=${t}`}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ring-1 transition ${
              status === t ? "bg-ink text-white ring-ink" : "bg-white text-slate-600 ring-slate-200 hover:ring-slate-300"
            }`}
          >
            {t} <span className="opacity-60">({countOf(t)})</span>
          </Link>
        ))}
      </div>

      <Card>
        {bookings.length === 0 ? (
          <Empty text="No bookings here yet." icon="calendar" />
        ) : (
          <ul className="divide-y divide-slate-100">
            {bookings.map((b) => {
              const id = String(b._id);
              const wa = b.phone.replace(/\D/g, "").replace(/^0/, "92");
              return (
                <li key={id} className="grid gap-4 p-5 lg:grid-cols-[1.4fr_1fr_auto] lg:items-center">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-ink">{b.name}</p>
                      <Badge kind={b.status} />
                      <span className="text-xs text-slate-400">#{id.slice(-6).toUpperCase()}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-brand-700">{b.packageTitle}</p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                      <a href={`tel:${b.phone}`} className="flex items-center gap-1.5 hover:text-ink"><Icon name="phone" className="h-3.5 w-3.5" />{b.phone}</a>
                      {b.email && <a href={`mailto:${b.email}`} className="flex items-center gap-1.5 hover:text-ink"><Icon name="mail" className="h-3.5 w-3.5" />{b.email}</a>}
                      <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-600 hover:underline">WhatsApp</a>
                    </div>
                    {b.notes && <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">“{b.notes}”</p>}
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-sm lg:grid-cols-1 lg:gap-1">
                    <p><span className="text-slate-400">Travel:</span> <b className="text-ink">{fmtDate(b.date)}</b></p>
                    <p><span className="text-slate-400">Guests:</span> <b className="text-ink">{b.travellers}</b></p>
                    <p><span className="text-slate-400">Total:</span> <b className="text-ink">{formatPrice((b.pricePerPerson ?? 0) * b.travellers)}</b></p>
                    <p className="col-span-3 text-xs text-slate-400 lg:col-span-1">Received {fmtDate(b.createdAt, true)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 lg:flex-col">
                    {b.status !== "confirmed" && (
                      <ActionButton action={setBookingStatus} id={id} extra={{ status: "confirmed" }} className="w-full rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-700">
                        Confirm
                      </ActionButton>
                    )}
                    {b.status !== "cancelled" && (
                      <ActionButton action={setBookingStatus} id={id} extra={{ status: "cancelled" }} className="w-full rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">
                        Cancel
                      </ActionButton>
                    )}
                    {b.status !== "pending" && (
                      <ActionButton action={setBookingStatus} id={id} extra={{ status: "pending" }} className="w-full rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-amber-600 ring-1 ring-amber-200 hover:bg-amber-50">
                        Mark pending
                      </ActionButton>
                    )}
                    <ActionButton action={deleteBooking} id={id} confirm="Delete this booking permanently?" className="w-full rounded-lg px-3 py-1.5 text-sm font-semibold text-rose-600 hover:bg-rose-50">
                      Delete
                    </ActionButton>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </>
  );
}
