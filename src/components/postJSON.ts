// Small fetch wrapper for the public forms. Always resolves; never throws.
export type PostResult<T = Record<string, unknown>> = ({ ok: true } & T) | { ok: false; error: string };

export async function postJSON<T = Record<string, unknown>>(url: string, body: unknown): Promise<PostResult<T>> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) return { ok: false, error: data.error || "Something went wrong. Please try again." };
    return data;
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}
