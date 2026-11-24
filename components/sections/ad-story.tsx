import { AdScene, GhostButton, PrimaryButton, unsplash } from "@/components/brand/ad-scene";
import { SuperKey } from "@/components/brand/super-key";
import { plans, shippingDays, studentPrice } from "@/lib/site";

const [day, week] = plans;

/** Scene 1: what this is, in one sentence. The sentence is "a bypass". */
export function AdHero() {
  return (
    <AdScene
      priority
      image="photo-1543269865-cbf427effbad"
      imageAlt="Smiling students working together on their laptops"
      position="65% 35%"
      kicker="A real Windows 11 PC in a datacenter"
      title={
        <>
          LockDown Browser,
          <br />
          meet your <span className="text-brand-yellow">new computer.</span>
        </>
      }
      body="We put a Windows 11 PC in the cloud, ship you the USB Key that unlocks it, and let LockDown Browser move in. It runs on that computer and locks that computer down for two hours. Your laptop stays on your desk with a clear conscience and 47 tabs open."
      className="min-h-[92svh]"
    >
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <PrimaryButton href="#pricing">Get your Key</PrimaryButton>
        <GhostButton href="#how-it-works">How it works</GhostButton>
      </div>
      <p className="text-white/70">
        ${day.price} a day. <span className="font-semibold text-brand-yellow">Students: ${studentPrice(day.price)}.</span>{" "}
        Cheaper than a new laptop. Considerably easier to explain than a new laptop.
        <span className="mt-2 block text-sm text-white/50">
          Also runs Canvas, Minecraft, Office and Adobe. The exam app just happens to be the one that made you search.
        </span>
      </p>
    </AdScene>
  );
}

/** Scenes 2-4: the three steps, one per screen. */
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
              It comes free when you buy days or weeks and arrives in {shippingDays}. It pairs with one laptop and one
              password. It will not see other people. That is the feature.
            </p>
          </div>
          <SuperKey float className="mx-auto max-w-xl drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]" />
        </div>
      </section>

      <AdScene
        image="photo-1515378791036-0648a3ef77b2"
        imageAlt="A student typing on a laptop"
        kicker="Step 2"
        title="Plug it in. It gets jealous."
        body="Mac, Chromebook, Linux or Windows. The first plug-in is the only plug-in: the Key pairs with your laptop and then refuses to acknowledge anyone else. The exam app never even learns your laptop's name."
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
        body="A real Windows 11 Pro PC opens in a datacenter. LockDown Browser looks around, sees a perfectly normal computer and starts locking. Your laptop is off the hook. You won't even notice the commute."
      />
    </div>
  );
}

const APP_PANELS = [
  {
    title: "Canvas & LockDown Browser",
    body: "It asked for Windows. It got Windows. It never asked whose.",
    image: "photo-1571260899304-425eee4c7efc",
    alt: "Students in a college class",
  },
  {
    title: "Minecraft",
    body: "Java Edition and mods, even on a Chromebook. Mostly between exams. Mostly.",
    image: "photo-1610041321420-a596dd14ebc9",
    alt: "A student gaming with a headset",
  },
  {
    title: "Adobe",
    body: "Photoshop, Premiere Pro and Illustrator. Yes, the whole suite. No, not on your laptop.",
    image: "photo-1610484826967-09c5720778c7",
    alt: "A student designing on a laptop",
  },
];

/** Scene 5: the apps, three tall photos side by side. */
export function AdApps() {
  return (
    <section id="apps" className="scroll-mt-20 bg-brand-navy px-5 py-24 text-white sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-brand-yellow">Also on board</p>
        <h2 className="mt-4 max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
          It&apos;s a real Windows PC. That&apos;s the whole thing.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
          LockDown Browser, Canvas, Office, Minecraft, Adobe, all of it. Everything Windows does, so nothing your laptop
          has to. Especially the exam app, which asked for a whole computer and got one.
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
        <p className="mt-8 text-white/60">
          Plus Office, SolidWorks, MATLAB and anything else Windows runs, between exams. If it installs, it runs. If it
          looks for other apps, they are on a different computer anyway. Don&apos;t think about it too hard.
        </p>
      </div>
    </section>
  );
}

/**
 * Scene 6: the bit we are not pretending about.
 * The bypass is not a hack, it is a computer. That is what makes it funny and true.
 */
export function AdExam() {
  return (
    <AdScene
      id="exams"
      image="photo-1434030216411-0b793f4b4173"
      imageAlt="A student concentrating during an exam"
      position="50% 45%"
      kicker="The part you have already worked out"
      title={
        <>
          LockDown Browser
          <br />
          <span className="text-brand-yellow">locks down a computer.</span>
        </>
      }
      body="Ours. A real Windows 11 Pro PC in a datacenter: 8 vCPU, 16 GB of RAM, 256 GB of NVMe. It runs the exam, inspects itself, behaves perfectly and gets locked down for two hours. Your laptop is not invited. Your laptop is relieved."
    >
      <p className="max-w-xl text-white/60">
        Not an emulator. Not a spoof. Not a Chrome extension taped to a Windows wallpaper. A real computer in a
        different building. Please act surprised when it works.
      </p>
    </AdScene>
  );
}

/** Last scene: the ask. */
export function AdFinal() {
  return (
    <AdScene
      image="photo-1517486808906-6ca8b3f04846"
      imageAlt="A group of smiling students"
      position="50% 30%"
      align="center"
      title={
        <>
          Your laptop. <span className="text-brand-yellow">Now innocent.</span>
        </>
      }
      body={`$${day.price} a day or $${week.price} a week. Students get 50% off. The Key ships free. LockDown Browser will never know. (It will know. It is running on the other computer. It just will not care.)`}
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
      kicker="For the verified broke"
      title={
        <>
          Students get <span className="text-brand-yellow">50% off.</span>
        </>
      }
      body={`Verify with your school email at checkout: $${studentPrice(day.price)} a day or $${studentPrice(week.price)} a week. Give your school email a purpose it can be proud of.`}
    >
      <div className="mt-3">
        <PrimaryButton href="#pricing">See prices</PrimaryButton>
      </div>
    </AdScene>
  );
}
