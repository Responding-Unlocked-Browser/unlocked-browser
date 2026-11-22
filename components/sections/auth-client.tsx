"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { SignInPage, type Testimonial } from "@/components/ui/sign-in";
import { LogoMark } from "@/components/site/logo";

const testimonials: Testimonial[] = [
  {
    avatarSrc: "https://cdn.21st.dev/assets/mirror/9f/9f797e4acee1a4de4f9b4c3aa1cc4e89d7c9efd5dbff1c463d88374ed601d719.jpg",
    name: "Sarah Chen",
    handle: "@sarahdigital",
    text: "Plugged the key into my MacBook and Excel with all my macros was just there. One click.",
  },
  {
    avatarSrc: "https://cdn.21st.dev/assets/mirror/8d/8d9a61a581c43fe2088f221b7692c95db4b3ad5c0da0c856400c0e5acdcdcea8.jpg",
    name: "Marcus Johnson",
    handle: "@marcustech",
    text: "My Chromebook now runs the Windows-only CAD tool my course requires. Wild.",
  },
  {
    avatarSrc: "https://cdn.21st.dev/assets/mirror/a6/a634d4f02fe5b77804943c1d74b8d70e35ffe26454e0e9af9717432a2c72bfde.jpg",
    name: "David Martinez",
    handle: "@davidcreates",
    text: "Lost my key on a trip, locked it from the dashboard in ten seconds. Peace of mind.",
  },
];

// Laptop on a desk
const HERO = "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1600&q=80";

export default function AuthClient({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const signup = mode === "signup";

  const brand = (
    <Link href="/" className="inline-flex items-center gap-2 font-semibold tracking-tight">
      <LogoMark className="size-8" />
      <span>SuperVM</span>
    </Link>
  );

  return (
    <SignInPage
      brand={brand}
      title={
        <span className="font-light text-foreground tracking-tighter">
          {signup ? "Create your SuperVM account" : "Welcome back"}
        </span>
      }
      description={
        signup
          ? "Order your SuperVM Key, track its shipping and connect to Windows in one click."
          : "Sign in to see your key, your days remaining and connect to Windows."
      }
      submitLabel={signup ? "Create account" : "Sign in"}
      footerPrompt={signup ? "Already have an account?" : "New to SuperVM?"}
      footerLinkLabel={signup ? "Sign in" : "Create an account"}
      showRemember={!signup}
      heroImageSrc={HERO}
      testimonials={testimonials}
      onSignIn={(event) => {
        event.preventDefault();
        router.push("/dashboard");
      }}
      onGoogleSignIn={() => router.push("/dashboard")}
      onResetPassword={() => alert("We'll email you a reset link.")}
      onCreateAccount={() => router.push(signup ? "/login" : "/signup")}
    />
  );
}
