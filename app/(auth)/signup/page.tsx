import type { Metadata } from "next";
import AuthClient from "@/components/sections/auth-client";

export const metadata: Metadata = { title: "Create account — SuperVM" };

export default function SignupPage() {
  return <AuthClient mode="signup" />;
}
