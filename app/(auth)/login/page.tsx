import type { Metadata } from "next";
import AuthClient from "@/components/sections/auth-client";

export const metadata: Metadata = { title: "Sign in — SuperVM" };

export default function LoginPage() {
  return <AuthClient mode="login" />;
}
