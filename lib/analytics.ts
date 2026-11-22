import posthog from "posthog-js";

/** Client-side event; silent until PostHog is initialised (see instrumentation-client.ts). */
export function capture(event: string, properties?: Record<string, unknown>) {
  if (posthog.__loaded) posthog.capture(event, properties);
}
