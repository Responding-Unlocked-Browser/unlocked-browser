import type { Metadata } from "next";
import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";
import { AuthShell, clerkFormAppearance } from "@/components/site/auth-shell";

export const metadata: Metadata = { title: "Create account | Responding Unlocked Browser" };

export default function SignupPage() {
  return (
    <AuthShell title="Create your account" subtitle="Then choose how many weeks you need and we'll ship your Key. Students get 50% off.">
      <Suspense>
        <SignUp path="/signup" signInUrl="/login" appearance={clerkFormAppearance} />
      </Suspense>
    </AuthShell>
  );
}
