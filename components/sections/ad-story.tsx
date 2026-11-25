import { AdScene, GhostButton, PrimaryButton, unsplash } from "@/components/brand/ad-scene";
import { SuperKey } from "@/components/brand/super-key";
import { plans, studentPrice } from "@/lib/site";

const [day, week] = plans;

/** Scene 1: what this is, in one sentence. The sentence is "a virtual machine, technically". */
export function AdHero() {
  return (
    <AdScene
      priority
      image="photo-1543269865-cbf427effbad"
      imageAlt="Smiling students working together on their laptops"
      position="65% 35%"
      kicker="A Windows PC that is definitely not in your bag"
      title={
        <>
          LockDown Browser,
          <br />
          meet your <span className="text-brand-yellow">new computer.</span>
        </>
      }
      body="Plug in the Unlocked Key, click Connect, and LockDown Browser opens on a computer you have never met. It locks that one down, sits the exam and stops asking questions. Yours stays exactly where it was: open, relaxed and full of tabs. We call it the cloud. You can call it a cheat, if you like. We will deny it politely."
      className="min-h-[92svh]"
    >
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <PrimaryButton href="#pricing">Get your Key</PrimaryButton>
        <GhostButton href="#how-it-works">How it works</GhostButton>
      </div>
      <p className="text-white/70">
        ${day.price} a day. <span className="font-semibold text-brand-yellow">Students: ${studentPrice(day.price)}.</span>{" "}
        No new laptop. No install. No follow-up questions.
        <span className="mt-2 block text-sm text-white/50">
          Also runs Canvas, Minecraft, Office and Adobe. But the exam app is why you clicked.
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
              It comes free with your days or weeks, and a week pass ships it to your door for free. It pairs with one laptop and one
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
        body="Mac, Chromebook, Linux or Windows. The first plug-in is the only plug-in: the Key pairs with your laptop and then refuses to acknowledge anyone else. Your laptop never has to meet the exam app. It is a very modern arrangement."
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
        body="A Windows computer opens in the cloud. LockDown Browser moves in, locks the door, closes the curtains and gets to work. Your laptop is not invited. It is fine. It is having a lovely time."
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
 * Scene 6: the disclaimer. No hardware, no jargon, no claims. The defence is true:
 * it is a Windows virtual machine in the cloud, and what you run on it is not our business.
 */
export function AdExam() {
  return (
    <AdScene
      id="exams"
      image="photo-1434030216411-0b793f4b4173"
      imageAlt="A student concentrating during an exam"
      position="50% 45%"
      kicker="The part you already guessed"
      title={
        <>
          We sell a virtual machine.
          <br />
          <span className="text-brand-yellow">You bring the reason.</span>
        </>
      }
      body="LockDown Browser locks down the computer it is running on. It happens to be running on ours, because ours is Windows and yours was busy. So the exam app locks down a cloud PC, your laptop opens a window, and nobody has to make a scene. That is not a hack. That is a computer, doing its job, somewhere else."
    >
      <dl className="max-w-xl space-y-2 text-white/70">
        <div className="flex gap-x-3">
          <dt className="w-24 shrink-0 font-semibold text-white">Officially</dt>
          <dd>a cloud Windows PC.</dd>
        </div>
        <div className="flex gap-x-3">
          <dt className="w-24 shrink-0 font-semibold text-white">Unofficially</dt>
          <dd>also a cloud Windows PC.</dd>
        </div>
        <div className="flex gap-x-3">
          <dt className="w-24 shrink-0 font-semibold text-white">Technically</dt>
          <dd>a virtual machine, which is our favourite word in this sentence.</dd>
        </div>
        <div className="flex gap-x-3">
          <dt className="w-24 shrink-0 font-semibold text-white">In practice</dt>
          <dd>whatever you were going to use it for. We do not ask.</dd>
        </div>
      </dl>
      <p className="max-w-xl text-white/50">
        Not an extension. Not a mod. Not a fake window drawn over your notes. A Windows virtual machine, minding its own
        business for about ninety minutes. What you do with it is your business. We just rent it.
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
      body={`$${day.price} a day or $${week.price} a week. Students get 50% off. The Key ships free with a week pass. LockDown Browser will never know. (It will know. It is running on the other computer. It just will not care.)`}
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
