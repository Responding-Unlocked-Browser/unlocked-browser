// The Responding Unlocked Browser backend (separate repo: Responding-Unlocked-Browser/passkey).
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://cxqrpalmecbvbotcwwsv.supabase.co/functions/v1/api").replace(/\/$/, "");

/** fetch() against the backend. Sends the student cookie; add a Clerk token when you have one. */
export function api(path: string, init: RequestInit & { token?: string | null } = {}) {
  const { token, headers, ...rest } = init;
  // In the browser, go through our own domain (next.config rewrite) so cookies are first-party.
  const base = typeof window === "undefined" ? API_URL : "/api/backend";
  return fetch(`${base}${path}`, {
    ...rest,
    credentials: "same-origin",
    headers: {
      ...(rest.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });
}
