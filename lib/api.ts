// The Responding Unlocked Browser backend (separate repo: Responding-Unlocked-Browser/passkey).
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://cxqrpalmecbvbotcwwsv.supabase.co/functions/v1/api").replace(/\/$/, "");

/** fetch() against the backend. Sends the student cookie; add a Clerk token when you have one. */
export function api(path: string, init: RequestInit & { token?: string | null } = {}) {
  const { token, headers, ...rest } = init;
  return fetch(`${API_URL}${path}`, {
    ...rest,
    credentials: "include",
    headers: {
      ...(rest.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });
}
