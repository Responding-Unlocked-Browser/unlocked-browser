"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { SignIn, useAuth } from "@clerk/nextjs";
import { clerkFormAppearance } from "@/components/site/auth-shell";

// The Mac app opens /login?app_return=http://127.0.0.1:<port>/callback and waits
// there for the session token. Loopback only: any other target would be an open
// redirect that leaks the token. The Windows app adds a random state (/callback/<32 hex>) so only
// the tab it opened can hand a token back.
const LOOPBACK = /^http:\/\/127\.0\.0\.1:\d{1,5}\/callback(\/[0-9a-f]{32})?$/;

export function LoginForm() {
  const raw = useSearchParams().get("app_return");
  const appReturn = raw && LOOPBACK.test(raw) ? raw : null;
  const { isSignedIn, getToken } = useAuth();

  useEffect(() => {
    if (!appReturn || !isSignedIn) return;
    getToken().then((token) => {
      if (token) window.location.replace(`${appReturn}?token=${encodeURIComponent(token)}`);
    });
  }, [appReturn, isSignedIn, getToken]);

  if (appReturn && isSignedIn) return <p className="text-muted-foreground">Returning to the app…</p>;

  // Come back to this page once signed in, so the effect above can hand the token over.
  const back = appReturn ? `/login?app_return=${encodeURIComponent(appReturn)}` : undefined;
  return (
    <SignIn
      path="/login"
      signUpUrl="/signup"
      appearance={clerkFormAppearance}
      forceRedirectUrl={back}
      signUpForceRedirectUrl={back}
    />
  );
}
