import Sidebar from "@/components/admin/Sidebar";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Booking, Message } from "@/models";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  await connectDB();
  const [bookings, messages] = await Promise.all([Booking.countDocuments({ status: "pending" }), Message.countDocuments({ read: false })]);

  return (
    <>
      <Sidebar name={session.name} email={session.email} counts={{ bookings, messages }} />
      <div className="lg:pl-64">
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</main>
      </div>
    </>
  );
}
