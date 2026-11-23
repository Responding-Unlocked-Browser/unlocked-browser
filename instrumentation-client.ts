import posthog from "posthog-js";

// PostHog analytics. Does nothing until NEXT_PUBLIC_POSTHOG_KEY is set.
// Privacy (GDPR/CNIL): until the visitor accepts in the cookie banner, PostHog runs cookieless
// (no cookies or storage; anonymous server-side hash). Accept → normal cookies. Reject → stays cookieless.
// Cookieless mode must be switched on in PostHog → Project settings, or pre-consent events are dropped.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
if (key) {
  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
    defaults: "2025-05-24",
    person_profiles: "identified_only",
    cookieless_mode: "on_reject",
    opt_out_capturing_by_default: true,
    disable_session_recording: true,
  });
}
