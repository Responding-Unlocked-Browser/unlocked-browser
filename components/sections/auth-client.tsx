"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { SignInPage } from "@/components/ui/sign-in";
import { Logo } from "@/components/site/logo";
import { unsplash } from "@/components/brand/ad-scene";
import { site } from "@/lib/site";

function Showcase() {
  return (
    <div className="relative isolate flex h-full flex-col justify-end overflow-hidden bg-brand-navy p-10 text-white lg:p-12">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={unsplash("photo-1531545514256-b1400bc00f31", 1400)}
        alt="Students smiling at a laptop together"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        style={{ objectPosition: "35% 40%" }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-brand-navy/60 to-transparent" />
      <h2 className="max-w-md text-balance text-4xl font-semibold leading-[1.05] tracking-tight lg:text-5xl">
        Windows on <span className="text-brand-yellow">any laptop.</span>
      </h2>
      <p className="mt-4 max-w-sm text-pretty text-lg text-white/80">
        Plug in your SuperVM Key and click Connect.
      </p>
    </div>
  );
}

export default function AuthClient({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const signup = mode === "signup";

  return (
    <SignInPage
      brand={
        <Link href="/" className="inline-flex rounded-lg text-foreground focus-visible:outline-2 focus-visible:outline-brand-blue" aria-label={`${site.name} home`}>
          <Logo markClassName="size-9" className="text-lg" />
        </Link>
      }
      title={
        signup ? (
          <>
            Create your account
          </>
        ) : (
          <>
            Welcome back
          </>
        )
      }
      description={
        signup
          ? "Then pick days or weeks and we'll ship your SuperVM Key. Students get 50% off."
          : "Sign in to see your Key, your days left and connect to Windows."
      }
      submitLabel={signup ? "Create account" : "Sign in"}
      footerPrompt={signup ? "Already a member?" : "New to SuperVM?"}
      footerLinkLabel={signup ? "Sign in" : "Join SuperVM"}
      showRemember={!signup}
      showcase={<Showcase />}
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
