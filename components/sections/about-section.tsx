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
            {site.name} is a Windows 11 Pro PC in a datacenter, and LockDown Browser is welcome to think it is yours. That
            is why any of this works: the app locks down the computer it is running on, and we give it a computer we are
            happy to lose for two hours. That computer has {site.specs.cpu}, {site.specs.ram} and {site.specs.storage},
            and it streams to a Mac, a Chromebook or a laptop with a missing key in one click. Your laptop stays on your
            desk with its tabs open and no explaining to do.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            You pay by the day or the week and verified students get 50% off. The name is a joke. The computer is not.
            LockDown Browser really does run on it, inspects it, trusts it and locks it down exactly as designed, while
            your laptop sits quietly pretending not to know you. It deserves an award. It is not getting one.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Signing in with Google or Apple</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Your account lets you see your orders, your Key and the days you have left. When you sign in with Google or
            Apple we only receive your name, email address and profile picture, and we only use them to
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
