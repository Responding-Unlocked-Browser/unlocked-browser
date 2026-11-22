import "server-only";
import { PostHog } from "posthog-node";

/** Fire-and-forget server event. No-op without NEXT_PUBLIC_POSTHOG_KEY. */
export async function track(distinctId: string, event: string, properties?: Record<string, unknown>) {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;
  const ph = new PostHog(key, { host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com", flushAt: 1, flushInterval: 0 });
  ph.capture({ distinctId, event, properties });
  await ph.shutdown();
}
