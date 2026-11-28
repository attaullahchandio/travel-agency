import type { Metadata } from "next";
import { PageTitle } from "@/components/admin/parts";
import { PasswordForm, SettingsForm } from "@/components/admin/SimpleForms";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const s = await getSettings();
  return (
    <>
      <PageTitle title="Settings" text="Agency details shown across the website (header, footer, contact page, WhatsApp button)." />
      <div className="space-y-6">
        <SettingsForm s={s} />
        <PasswordForm />
      </div>
    </>
  );
}
