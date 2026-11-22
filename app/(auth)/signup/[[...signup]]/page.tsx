import type { Metadata } from "next";
import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";
import { AuthShell, clerkFormAppearance } from "@/components/site/auth-shell";

export const metadata: Metadata = { title: "Create account | Unlocked Browser" };

export default function SignupPage() {
  return (
    <AuthShell title="Create your account" subtitle="Pick days or weeks and we'll ship your Key. 50% off with a school email. Yes, that school.">
      <Suspense>
        <SignUp path="/signup" signInUrl="/login" appearance={clerkFormAppearance} />
      </Suspense>
    </AuthShell>
  );
}
