import { AdScene, GhostButton, PrimaryButton, unsplash } from "@/components/brand/ad-scene";
import { SuperKey } from "@/components/brand/super-key";
import { plans, shippingDays, studentPrice } from "@/lib/site";

const [day, week] = plans;

/** Scene 1 — what this is, in one sentence. */
export function AdHero() {
  return (
    <AdScene
      priority
      image="photo-1543269865-cbf427effbad"
      imageAlt="Smiling students working together on their laptops"
      position="65% 35%"
      kicker="Cloud Windows PC + USB Key"
      title={
        <>
          Windows on <span className="text-brand-yellow">any laptop.</span>
        </>
      }
      body="Plug in the Unlocked Key, click Connect, and use Windows apps like Canvas, LockDown Browser, Minecraft and Adobe on your Mac or Chromebook."
      className="min-h-[92svh]"
    >
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <PrimaryButton href="#pricing">Get your Key</PrimaryButton>
        <GhostButton href="#how-it-works">How it works</GhostButton>
      </div>
      <p className="text-white/70">
        ${day.price} a day. <span className="font-semibold text-brand-yellow">Students: ${studentPrice(day.price)}.</span>
      </p>
    </AdScene>
  );
}

/** Scenes 2–4 — the three steps, one per screen. */
export function AdSteps() {
  return (
    <div id="how-it-works" className="scroll-mt-20">
      {/* Step 1: the product shot is the image */}
      <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-brand-navy text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_50%,rgb(31_79_224/0.55),transparent_60%)]" />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <p className="text-sm font-semibold text-brand-yellow">Step 1</p>
            <h2 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Get the Key.
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-white/80 sm:text-xl">
              It comes free when you buy days or weeks and arrives in {shippingDays}. It only works with your laptop and your password.
            </p>
          </div>
          <SuperKey float className="mx-auto max-w-xl drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]" />
        </div>
      </section>

      <AdScene
        image="photo-1515378791036-0648a3ef77b2"
        imageAlt="A student typing on a laptop"
        kicker="Step 2"
        title="Plug it into your laptop."
        body="Mac, Chromebook, Linux or Windows. The first time, it pairs to your laptop."
      />

      <AdScene
        image="photo-1603575448878-868a20723f5d"
        imageAlt="A student working on a laptop in a campus café"
        position="60% 35%"
        kicker="Step 3"
        title={
          <>
            Click Connect. <span className="text-brand-yellow">Windows opens.</span>
          </>
        }
        body="Your Windows PC runs in the cloud, so your laptop doesn't need to be powerful."
      />
    </div>
  );
}

const APP_PANELS = [
  {
    title: "Canvas & LockDown Browser",
    body: "Classes, assignments and Windows exam software.",
    image: "photo-1571260899304-425eee4c7efc",
    alt: "Students in a college class",
  },
  {
    title: "Minecraft",
    body: "Java Edition and mods, even on a Chromebook.",
    image: "photo-1610041321420-a596dd14ebc9",
    alt: "A student gaming with a headset",
  },
  {
    title: "Adobe",
    body: "Photoshop, Premiere Pro and Illustrator.",
    image: "photo-1610484826967-09c5720778c7",
    alt: "A student designing on a laptop",
  },
];

/** Scene 5 — the apps, three tall photos side by side. */
export function AdApps() {
  return (
    <section id="apps" className="scroll-mt-20 bg-brand-navy px-5 py-24 text-white sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-brand-yellow">Works with</p>
        <h2 className="mt-4 max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
          The apps your laptop can&apos;t run.
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {APP_PANELS.map((p) => (
            <figure key={p.title} className="relative isolate m-0 flex aspect-[3/4] items-end overflow-hidden rounded-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={unsplash(p.image, 900)} alt={p.alt} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-brand-navy/40 to-transparent" />
              <figcaption className="p-7">
                <p className="text-2xl font-semibold">{p.title}</p>
                <p className="mt-1 text-white/75">{p.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-white/60">Plus Office, SolidWorks, MATLAB and anything else that runs on Windows 11.</p>
      </div>
    </section>
  );
}

/** Last scene — the ask. */
export function AdFinal() {
  return (
    <AdScene
      image="photo-1517486808906-6ca8b3f04846"
      imageAlt="A group of smiling students"
      position="50% 30%"
      align="center"
      title={
        <>
          Your laptop. <span className="text-brand-yellow">Now with Windows.</span>
        </>
      }
      body={`$${day.price} a day or $${week.price} a week. Students get 50% off. The Key is included.`}
    >
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <PrimaryButton href="#pricing">Get your Key</PrimaryButton>
        <GhostButton href="/login">Log in</GhostButton>
      </div>
    </AdScene>
  );
}

/** Student discount, its own ad. */
export function AdStudents() {
  return (
    <AdScene
      image="photo-1541339907198-e08756dedf3f"
      imageAlt="Graduates throwing their caps in the air"
      position="50% 40%"
      align="center"
      kicker="For students"
      title={
        <>
          Students get <span className="text-brand-yellow">50% off.</span>
        </>
      }
      body={`Verify with your school email at checkout. $${studentPrice(day.price)} a day or $${studentPrice(week.price)} a week.`}
    >
      <div className="mt-3">
        <PrimaryButton href="#pricing">See prices</PrimaryButton>
      </div>
    </AdScene>
  );
}
