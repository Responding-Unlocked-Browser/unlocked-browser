import Link from "next/link";
import { site } from "@/lib/site";

/** Plain statement of what the app is and how sign-in data is used (also needed for Google's OAuth review). */
export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-background px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">What is {site.name}?</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {site.name} rents students a Windows 11 computer that runs in the cloud. You get a USB drive, the Unlocked
            Key, which pairs to your laptop. Plug it in, click Connect, and you can use Windows apps such as Canvas,
            LockDown Browser, Minecraft, Microsoft Office and Adobe apps on a Mac, Chromebook or any other laptop. You pay
            by the day or the week, and verified students get 50% off.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Signing in with Google, Apple or Microsoft</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Your account lets you see your orders, your Key and the days you have left. When you sign in with Google,
            Apple or Microsoft we only receive your name, email address and profile picture, and we only use them to
            create and identify your account. We don&apos;t read your email, files or contacts, we don&apos;t sell this
            data, and we don&apos;t use it to train AI models. Details are in our{" "}
            <Link href="/privacy" className="text-brand-blue underline">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
