"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { SignInPage } from "@/components/ui/sign-in";
import { Logo } from "@/components/site/logo";
import { SuperKey } from "@/components/brand/super-key";
import { site } from "@/lib/site";

type Quote = { initials: string; name: string; school: string; text: string };

const quotes: Quote[] = [
  { initials: "MA", name: "Maya A.", school: "Sophomore · Design", text: "Photoshop on my Chromebook. I still don't fully believe it." },
  { initials: "JT", name: "Jordan T.", school: "Engineering, 2nd year", text: "SolidWorks for class without camping in the lab. Plug in, Connect, done." },
  { initials: "PR", name: "Priya R.", school: "High school senior", text: "My MacBook finally runs the Windows stuff my school needs." },
];

function Showcase({ signup }: { signup: boolean }) {
  return (
    <div className="relative flex h-full flex-col justify-between bg-brand-navy p-10 text-white lg:p-12">
      {/* palette glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 75% 20%, rgba(31,79,224,0.55), transparent 70%), radial-gradient(45% 35% at 20% 85%, rgba(255,212,59,0.16), transparent 70%)",
        }}
      />

      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow">
          <span className="size-1.5 rounded-full bg-brand-yellow" aria-hidden />
          {signup ? "Key included free" : "Your SuperVM Key"}
        </span>
        <h2 className="mt-5 max-w-md text-balance text-4xl font-semibold leading-[1.05] tracking-tight lg:text-5xl">
          Plug in. Sign in. <span className="text-brand-yellow">Done.</span>
        </h2>
        <p className="mt-4 max-w-sm text-pretty text-white/70">
          One tiny Key, paired to your laptop and your password. One click and Windows — with every app your classes
          need — is on your screen.
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-md py-8">
        <SuperKey float keyId="SVM-4F2A-91C7" title="Your SuperVM Key" />
      </div>

      <ul className="relative flex flex-col gap-3 xl:flex-row">
        {quotes.map((q, i) => (
          <li
            key={q.name}
            className={`animate-testimonial ${["animate-delay-1000", "animate-delay-1200", "animate-delay-1400"][i]} ${
              i === 2 ? "hidden 2xl:flex" : "flex"
            } flex-1 items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md`}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-yellow text-xs font-bold text-brand-navy">
              {q.initials}
            </span>
            <div className="text-sm leading-snug">
              <p className="font-semibold">{q.name}</p>
              <p className="text-xs text-white/55">{q.school}</p>
              <p className="mt-1.5 text-white/85">&ldquo;{q.text}&rdquo;</p>
            </div>
          </li>
        ))}
      </ul>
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
            Join SuperVM. Your <mark className="marker">Key</mark> ships free.
          </>
        ) : (
          <>
            Welcome back — your <mark className="marker">Key&apos;s</mark> waiting.
          </>
        )
      }
      description={
        signup
          ? "Create your account, pick a membership and we'll ship your SuperVM Key. Plug it in once and you're in Windows."
          : "Sign in to check your Key, your days left, and jump into Windows in one click."
      }
      submitLabel={signup ? "Create account" : "Sign in"}
      footerPrompt={signup ? "Already a member?" : "New to SuperVM?"}
      footerLinkLabel={signup ? "Sign in" : "Join SuperVM"}
      showRemember={!signup}
      showcase={<Showcase signup={signup} />}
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
