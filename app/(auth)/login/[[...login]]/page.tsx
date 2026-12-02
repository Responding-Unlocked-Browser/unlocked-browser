import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/site/auth-shell";
import { LoginForm } from "@/components/site/login-form";

export const metadata: Metadata = { title: "Log in | Responding Unlocked Browser" };

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Log in to see your Key, your days left and connect to Windows.">
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
