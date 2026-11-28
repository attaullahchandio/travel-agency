import Link from "next/link";
import Icon from "@/components/Icon";
import { Badge, Card, Empty, fmtDate } from "@/components/admin/parts";
import { connectDB } from "@/lib/db";
import { formatPrice } from "@/lib/site";
import { Booking, Message, Package, Subscriber } from "@/models";

export default async function Dashboard() {
  await connectDB();
  const [pending, confirmedAgg, packages, unread, subscribers, recentBookings, recentMessages] = await Promise.all([
    Booking.countDocuments({ status: "pending" }),
    Booking.aggregate([
      { $match: { status: "confirmed" } },
      { $group: { _id: null, count: { $sum: 1 }, revenue: { $sum: { $multiply: ["$pricePerPerson", "$travellers"] } } } },
    ]),
    Package.countDocuments({ published: true }),
    Message.countDocuments({ read: false }),
    Subscriber.countDocuments(),
    Booking.find().sort({ createdAt: -1 }).limit(6).lean(),
    Message.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);
  const confirmed = confirmedAgg[0] ?? { count: 0, revenue: 0 };

  const cards = [
    { label: "Pending bookings", value: pending, icon: "calendar", href: "/admin/bookings?status=pending", tone: "bg-amber-50 text-amber-600" },
    { label: "Confirmed bookings", value: confirmed.count, icon: "check", href: "/admin/bookings?status=confirmed", tone: "bg-emerald-50 text-emerald-600" },
    { label: "Confirmed value", value: formatPrice(confirmed.revenue), icon: "wallet", href: "/admin/bookings?status=confirmed", tone: "bg-brand-50 text-brand-700" },
    { label: "Unread messages", value: unread, icon: "mail", href: "/admin/messages", tone: "bg-rose-50 text-rose-600" },
    { label: "Live packages", value: packages, icon: "plane", href: "/admin/packages", tone: "bg-sky-50 text-sky-600" },
    { label: "Subscribers", value: subscribers, icon: "users", href: "/admin/subscribers", tone: "bg-violet-50 text-violet-600" },
  ];

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">An overview of bookings, enquiries and content.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} href={c.href}>
            <Card className="flex items-center gap-4 p-5 transition hover:shadow-md">
              <span className={`grid h-12 w-12 place-items-center rounded-xl ${c.tone}`}>
                <Icon name={c.icon} className="h-6 w-6" />
              </span>
              <div>
                <p className="text-2xl font-bold text-ink">{c.value}</p>
                <p className="text-sm text-slate-500">{c.label}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-ink">Latest bookings</h2>
            <Link href="/admin/bookings" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>
          </div>
          {recentBookings.length === 0 ? (
            <Empty text="No bookings yet. They appear here when customers book a package." icon="calendar" />
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentBookings.map((b) => (
                <li key={String(b._id)} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{b.name} <span className="font-normal text-slate-400">· {b.travellers} pax</span></p>
                    <p className="truncate text-sm text-slate-500">{b.packageTitle} · {fmtDate(b.date)}</p>
                  </div>
                  <Badge kind={b.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-ink">Latest messages</h2>
            <Link href="/admin/messages" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>
          </div>
          {recentMessages.length === 0 ? (
            <Empty text="No messages yet." icon="mail" />
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentMessages.map((m) => (
                <li key={String(m._id)} className="px-5 py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-medium text-ink">{m.name}</p>
                    {!m.read && <Badge kind="unread">New</Badge>}
                  </div>
                  <p className="line-clamp-1 text-sm text-slate-500">{m.message}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
