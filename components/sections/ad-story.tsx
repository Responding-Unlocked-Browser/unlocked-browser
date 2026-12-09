import { AdScene, GhostButton, PrimaryButton, unsplash } from "@/components/brand/ad-scene";
import { plans, site } from "@/lib/site";

const [day, week] = plans;

/** Scene 1: what this is, in one sentence. */
export function AdHero() {
  return (
    <AdScene
      priority
      image="photo-1515378791036-0648a3ef77b2"
      imageAlt="Someone working on a laptop"
      position="60% 40%"
      kicker="A Windows PC in the cloud"
      title={
        <>
          Windows, on the
          <br />
          <span className="text-brand-yellow">computer you already have.</span>
        </>
      }
      body="A real Windows PC that runs in the cloud and opens in a window on your Mac or PC. Rent it by the day or the week, install what you need, and pick up where you left off."
      className="min-h-[92svh]"
    >
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <PrimaryButton href="#pricing">See pricing</PrimaryButton>
        <GhostButton href="#how-it-works">How it works</GhostButton>
      </div>
      <p className="text-white/70">
        ${day.price} a day or ${week.price} a week. No subscription.
      </p>
    </AdScene>
  );
}

const STEP_IMAGES = [
  { image: "photo-1603575448878-868a20723f5d", alt: "Someone working on a laptop in a café" },
  { image: "photo-1610484826967-09c5720778c7", alt: "A designer working on a laptop" },
  { image: "photo-1434030216411-0b793f4b4173", alt: "Someone concentrating on their work" },
];

/** Scenes 2-4: the three steps, one per screen. */
export function AdSteps() {
  return (
    <div id="how-it-works" className="scroll-mt-20">
      {site.howItWorks.map((s, i) => (
        <AdScene key={s.step} image={STEP_IMAGES[i].image} imageAlt={STEP_IMAGES[i].alt} kicker={`Step ${s.step}`} title={s.title} body={s.body} />
      ))}
    </div>
  );
}

const APP_PANELS = [
  {
    title: "Office",
    body: "Word, Excel and PowerPoint, the full Windows versions.",
    image: "photo-1571260899304-425eee4c7efc",
    alt: "People working together",
  },
  {
    title: "Adobe",
    body: "Photoshop, Premiere Pro and Illustrator.",
    image: "photo-1610484826967-09c5720778c7",
    alt: "A designer working on a laptop",
  },
  {
    title: "Games",
    body: "Windows-only titles, on a Mac.",
    image: "photo-1610041321420-a596dd14ebc9",
    alt: "Someone gaming with a headset",
  },
];

/** Scene 5: the apps, three tall photos side by side. */
export function AdApps() {
  return (
    <section id="apps" className="scroll-mt-20 bg-brand-navy px-5 py-24 text-white sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-brand-yellow">What runs on it</p>
        <h2 className="mt-4 max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
          A real Windows PC. Install what you need.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
          If it installs on Windows, it runs here. Your apps and files stay put between sessions.
        </p>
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
        <p className="mt-8 text-white/60">Also SolidWorks, MATLAB and the rest of Windows. You bring the licences.</p>
      </div>
    </section>
  );
}

/** Last scene: the ask. */
export function AdFinal() {
  return (
    <AdScene
      image="photo-1543269865-cbf427effbad"
      imageAlt="People working together on their laptops"
      position="65% 35%"
      align="center"
      title={
        <>
          Your Windows PC is <span className="text-brand-yellow">ready.</span>
        </>
      }
      body={`$${day.price} a day or $${week.price} a week. Download the app, sign in, click Connect.`}
    >
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <PrimaryButton href="#pricing">See pricing</PrimaryButton>
        <GhostButton href="/login">Log in</GhostButton>
      </div>
    </AdScene>
  );
}
