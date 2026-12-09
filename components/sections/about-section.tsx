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
            {site.name} rents you a Windows virtual machine in the cloud, by the day or the week. You install our app on your
            Mac or PC, sign in with your account, and your Windows PC opens in a window. Install the software you need; your
            apps and files stay saved while you have days left.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Signing in with Google or Apple</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Your account lets you see your orders and the days you have left, and signs you in to the app. When you sign in
            with Google or Apple we only receive your name, email address and profile picture, and we only use them to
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
