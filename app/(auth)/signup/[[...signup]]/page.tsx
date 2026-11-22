import type { Metadata } from "next";
import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";
import { AuthShell, clerkFormAppearance } from "@/components/site/auth-shell";

export const metadata: Metadata = { title: "Create account — SuperVM" };

export default function SignupPage() {
  return (
    <AuthShell title="Create your account" subtitle="Then pick days or weeks and we'll ship your SuperVM Key. Students get 50% off.">
      <Suspense>
        <SignUp path="/signup" signInUrl="/login" appearance={clerkFormAppearance} />
      </Suspense>
    </AuthShell>
  );
}
