import { AdScene, GhostButton, PrimaryButton, unsplash } from "@/components/brand/ad-scene";
import { SuperKey } from "@/components/brand/super-key";
import { plans, studentPrice } from "@/lib/site";

const [day, week] = plans;

/** Scene 1: what this is, in one sentence. */
export function AdHero() {
  return (
    <AdScene
      priority
      image="photo-1543269865-cbf427effbad"
      imageAlt="People working together on their laptops"
      position="65% 35%"
      kicker="Windows virtual machines, rented by the week"
      title={
        <>
          A Windows machine in the cloud,
          <br />
          <span className="text-brand-yellow">for as many weeks as you need.</span>
        </>
      }
      body="For professionals and students who need to run Windows software. Plug in your USB Key, click Connect, and your own Windows machine opens in a window on the laptop you already have."
      className="min-h-[92svh]"
    >
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <PrimaryButton href="#pricing">Rent a machine</PrimaryButton>
        <GhostButton href="#how-it-works">How it works</GhostButton>
      </div>
      <p className="text-white/70">
        ${week.price} a week. <span className="font-semibold text-brand-yellow">Students: ${studentPrice(week.price)}.</span>{" "}
        No new laptop, nothing to install.
        <span className="mt-2 block text-sm text-white/50">Need it for a single day? Day passes are ${day.price}.</span>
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
              Choose your weeks.
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-white/80 sm:text-xl">
              Rent one week or several. Your USB Key is included and ships free with a week pass. It pairs with one
              laptop and your password, so only you can open your machine.
            </p>
          </div>
          <SuperKey float className="mx-auto max-w-xl drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]" />
        </div>
      </section>

      <AdScene
        image="photo-1515378791036-0648a3ef77b2"
        imageAlt="Someone typing on a laptop"
        kicker="Step 2"
        title="Plug in your Key."
        body="Mac, Chromebook, Linux or Windows. Plug the Key in once and it pairs with that laptop. Nothing gets installed, and your time starts on the first pairing, not on the day you pay."
      />

      <AdScene
        image="photo-1603575448878-868a20723f5d"
        imageAlt="Someone working on a laptop in a café"
        position="60% 35%"
        kicker="Step 3"
        title={
          <>
            Click Connect. <span className="text-brand-yellow">Windows opens.</span>
          </>
        }
        body="Your Windows machine opens in a window on your laptop. Install your software, run your work, and find your apps and files where you left them next time."
      />
    </div>
  );
}

/** Scene 5: who rents it. */
export function AdWhoFor() {
  return (
    <AdScene
      id="who-its-for"
      image="photo-1551434678-e076c223a692"
      imageAlt="Two people working at their desks"
      position="70% 40%"
      kicker="Who it's for"
      title={
        <>
          When you need Windows
          <br />
          <span className="text-brand-yellow">for a week, not forever.</span>
        </>
      }
      body="Rent a Windows machine for the length of a project, a course or a busy week, then stop. No extra computer to buy, set up or store afterwards."
    >
      <dl className="max-w-xl space-y-3 text-white/75">
        <div className="flex gap-x-3">
          <dt className="w-28 shrink-0 font-semibold text-white">Professionals</dt>
          <dd>Run Windows-only software, test your work on Windows, or take on a client project from a Mac.</dd>
        </div>
        <div className="flex gap-x-3">
          <dt className="w-28 shrink-0 font-semibold text-white">Students</dt>
          <dd>Run the Windows software your course needs from a Mac or a Chromebook, at half price.</dd>
        </div>
      </dl>
    </AdScene>
  );
}

const APP_PANELS = [
  {
    title: "Business software",
    body: "Office, accounting and the Windows-only apps your work depends on.",
    image: "photo-1460925895917-afdab827c52f",
    alt: "A laptop showing a business dashboard",
  },
  {
    title: "Developer tools",
    body: "Visual Studio, .NET and Python. Build and test on a real Windows machine.",
    image: "photo-1498050108023-c5249f4df085",
    alt: "A laptop showing code on a desk",
  },
  {
    title: "Design and engineering",
    body: "Photoshop, Premiere Pro, Illustrator, SolidWorks and MATLAB.",
    image: "photo-1610484826967-09c5720778c7",
    alt: "Someone designing on a laptop",
  },
];

/** Scene 6: what people run on it, three tall photos side by side. */
export function AdApps() {
  return (
    <section id="apps" className="scroll-mt-20 bg-brand-navy px-5 py-24 text-white sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-brand-yellow">What people run on it</p>
        <h2 className="mt-4 max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
          A real Windows machine. Install what you need.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
          If it installs on Windows, it runs on your machine. Here is what our customers use it for most.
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
          You install your own software and use your own licences. We provide the Windows machine and keep it running.
        </p>
      </div>
    </section>
  );
}

/** Last scene: the ask. */
export function AdFinal() {
  return (
    <AdScene
      image="photo-1517486808906-6ca8b3f04846"
      imageAlt="A group of people smiling"
      position="50% 30%"
      align="center"
      title={
        <>
          Need Windows <span className="text-brand-yellow">this week?</span>
        </>
      }
      body={`$${week.price} a week or $${day.price} for a single day. Students get 50% off. Your Key ships free with a week pass.`}
    >
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <PrimaryButton href="#pricing">Rent a machine</PrimaryButton>
        <GhostButton href="/login">Log in</GhostButton>
      </div>
    </AdScene>
  );
}

/** Student discount, its own scene. */
export function AdStudents() {
  return (
    <AdScene
      image="photo-1541339907198-e08756dedf3f"
      imageAlt="Graduates throwing their caps in the air"
      position="50% 40%"
      align="center"
      kicker="Students"
      title={
        <>
          Students get <span className="text-brand-yellow">50% off.</span>
        </>
      }
      body={`Verify your school email at checkout and pay $${studentPrice(week.price)} a week or $${studentPrice(day.price)} a day.`}
    >
      <div className="mt-3">
        <PrimaryButton href="#pricing">See prices</PrimaryButton>
      </div>
    </AdScene>
  );
}
