import posthog from "posthog-js";

// PostHog analytics. Does nothing until NEXT_PUBLIC_POSTHOG_KEY is set.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
if (key) {
  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
    defaults: "2025-05-24",
    person_profiles: "identified_only",
  });
}
