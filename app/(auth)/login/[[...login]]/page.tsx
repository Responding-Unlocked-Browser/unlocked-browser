import type { Metadata } from "next";
import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";
import { AuthShell, clerkFormAppearance } from "@/components/site/auth-shell";

export const metadata: Metadata = { title: "Log in | Responding Unlocked Browser" };

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Log in to see your Key, your days left and connect to Windows.">
      <Suspense>
        <SignIn path="/login" signUpUrl="/signup" appearance={clerkFormAppearance} />
      </Suspense>
    </AuthShell>
  );
}
