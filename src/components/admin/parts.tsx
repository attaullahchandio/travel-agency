import Link from "next/link";
import Icon from "../Icon";

export function PageTitle({ title, text, action }: { title: string; text?: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-3xl font-semibold text-ink">{title}</h1>
        {text && <p className="mt-1 text-sm text-slate-500">{text}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent-500/20 hover:bg-accent-600 sm:self-auto"
        >
          <span className="text-lg leading-none">+</span> {action.label}
        </Link>
      )}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 ${className}`}>{children}</div>;
}

export function Empty({ text, icon = "globe" }: { text: string; icon?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-16 text-center text-slate-400">
      <Icon name={icon} className="h-10 w-10 text-slate-300" />
      <p>{text}</p>
    </div>
  );
}

export function Saved({ show, text = "Saved successfully." }: { show: boolean; text?: string }) {
  if (!show) return null;
  return (
    <p className="mb-6 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 ring-1 ring-emerald-100">
      <Icon name="check" className="h-4 w-4" /> {text}
    </p>
  );
}

const statusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  cancelled: "bg-slate-100 text-slate-500 ring-slate-200",
  published: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  draft: "bg-slate-100 text-slate-500 ring-slate-200",
  featured: "bg-accent-500/10 text-accent-600 ring-accent-300",
  unread: "bg-brand-50 text-brand-700 ring-brand-200",
};

export function Badge({ kind, children }: { kind: string; children?: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ${statusStyles[kind] ?? statusStyles.draft}`}>
      {children ?? kind}
    </span>
  );
}

export function fmtDate(d: Date | string, withTime = false) {
  return new Date(d).toLocaleString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
}
