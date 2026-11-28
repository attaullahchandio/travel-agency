import { NextResponse } from "next/server";
import type { ZodError } from "zod";

export function ok(data: Record<string, unknown> = {}, status = 200) {
  return NextResponse.json({ ok: true, ...data }, { status });
}

export function fail(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

export function zodFail(e: ZodError) {
  const first = e.issues[0];
  return fail(first ? `${first.path.join(".") || "Input"}: ${first.message}` : "Invalid input");
}

/** Bots fill hidden fields; humans don't. Forms include an empty "website" input. */
export function isBot(body: unknown) {
  return !!(body && typeof body === "object" && "website" in body && (body as { website?: string }).website);
}

export function serverError(e: unknown) {
  console.error(e);
  return fail("Something went wrong on our side. Please try again or contact us on WhatsApp.", 500);
}
