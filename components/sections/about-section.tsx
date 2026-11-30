import Link from "next/link";
import { plans, site } from "@/lib/site";

const [day, week] = plans;

/** Plain statement of what the app is and how sign-in data is used (also needed for Google's OAuth review). */
export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-background px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">What is {site.name}?</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {site.name} rents Windows virtual machines in the cloud, by the week. Each machine is used by one customer for
            the length of their pass and opens in a window on their own laptop: a Mac, a Chromebook, a Linux or a Windows
            computer. Nothing gets installed on the laptop.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Our customers are professionals and students who need Windows for a while: to run Windows-only software, test
            their work on Windows, or get through a project or a course without buying another computer. They install
            their own software with their own licences. Access goes through a USB Key that pairs with one laptop and the
            customer&apos;s password. A week costs ${week.price} and a single day ${day.price}; verified students pay half.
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
