import type { Metadata } from "next";
import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";
import { AuthShell, clerkFormAppearance } from "@/components/site/auth-shell";

export const metadata: Metadata = { title: "Log in | Unlocked Browser" };

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Log in to check your days, open your window and get back to it. We'll keep this short.">
      <Suspense>
        <SignIn path="/login" signUpUrl="/signup" appearance={clerkFormAppearance} />
      </Suspense>
    </AuthShell>
  );
}
