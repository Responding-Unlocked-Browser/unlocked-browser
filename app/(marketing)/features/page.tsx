import type { Metadata } from "next";
import Link from "next/link";
import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
import { SqueezeCarousel, type SqueezeSlide } from "@/components/ui/carousel-squeeze";
import FeaturesSection from "@/components/sections/features-section";
import FoldersSection from "@/components/sections/folders-section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Features — SuperVM",
  description: site.description,
};

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const HERO_IMAGES = [
  { src: u("photo-1496181133206-80ce9b88a853"), alt: "Laptop on a desk" },
  { src: u("photo-1517694712202-14dd9538aa97"), alt: "MacBook with code on screen" },
  { src: u("photo-1542751371-adc38448a05e"), alt: "Gaming setup with RGB lights" },
  { src: u("photo-1555066931-4365d14bab8c"), alt: "Code on a monitor" },
  { src: u("photo-1498050108023-c5249f4df085"), alt: "Laptop with code and coffee" },
  { src: u("photo-1588872657578-7efd1f1555ed"), alt: "Minimal laptop workspace" },
  { src: u("photo-1531297484001-80022131f5a1"), alt: "Laptop in soft light" },
  { src: u("photo-1519389950473-47ba0277781c"), alt: "Team working on laptops" },
];

const overlay = (text: string) => (
  <span className="text-sm font-medium tracking-tight text-white">{text}</span>
);

const SLIDES: SqueezeSlide[] = [
  {
    id: "one-click",
    title: "One click into Windows.",
    description:
      "Plug in your SuperVM Key, hit Connect, and your Windows 11 Pro cloud PC opens on your screen — no installs, no dual boot.",
    action: "Pick your days",
    href: "/pricing",
    overlay: overlay("One-click connect"),
    image: u("photo-1496181133206-80ce9b88a853"),
    imageAlt: "A laptop open on a desk",
  },
  {
    id: "paired",
    title: "Paired to your computer.",
    description:
      "The first computer your key is plugged into becomes its only computer. Nobody else can borrow it, copy it or clone it.",
    action: "How pairing works",
    href: "/#how-it-works",
    overlay: overlay("Paired to you"),
    image: u("photo-1588872657578-7efd1f1555ed"),
    imageAlt: "A minimal laptop workspace",
  },
  {
    id: "encrypted",
    title: "An encrypted passkey, not a password list.",
    description:
      "Every key carries a unique ID and a hashed passkey, sealed with your personal password. Lose the drive and it's still useless to anyone else.",
    action: "See pricing",
    href: "/pricing",
    overlay: overlay("Encrypted passkey"),
    image: u("photo-1555949963-ff9fe0c870eb"),
    imageAlt: "Lines of code on a dark screen",
  },
  {
    id: "gpu",
    title: "A GPU desktop on a thin laptop.",
    description: `${site.specs.cpu}, ${site.specs.ram} and a ${site.specs.gpu.toLowerCase()} Windows desktop — the heavy lifting happens in the cloud, not on your battery.`,
    action: "Choose a pass",
    href: "/pricing",
    overlay: overlay("GPU desktop"),
    image: u("photo-1542751371-adc38448a05e"),
    imageAlt: "A gaming setup with colourful lights",
  },
  {
    id: "snapshots",
    title: "Snapshots before every risky change.",
    description:
      "Roll your Windows PC back to how it was this morning. Longer passes include automatic snapshots and backups.",
    action: "Compare passes",
    href: "/pricing",
    overlay: overlay("Snapshots"),
    image: u("photo-1555066931-4365d14bab8c"),
    imageAlt: "Code on a monitor",
  },
  {
    id: "lost-key",
    title: "Lost your key? Lock it remotely.",
    description:
      "One tap in your dashboard locks the key everywhere. Your files stay safe in the cloud until your replacement arrives.",
    action: "Open dashboard",
    href: "/dashboard",
    overlay: overlay("Remote lock"),
    image: u("photo-1519389950473-47ba0277781c"),
    imageAlt: "People working together on laptops",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <TiltedGridHero images={HERO_IMAGES} className="h-[min(92svh,760px)] w-full bg-background">
        <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 pt-16 pb-12 text-center">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">Features</p>
            <h1 className="mt-4 text-balance text-4xl font-medium tracking-tight text-foreground sm:text-6xl">
              Your computer becomes
              <br />a Windows PC.
            </h1>
          </div>
          <div className="flex flex-col items-center gap-4">
            <p className="max-w-md text-balance text-sm text-muted-foreground sm:text-base">
              {site.tagline} Mac, Chromebook or Linux — your {site.name} Key pairs to your computer and opens
              Windows in one click.
            </p>
            <Link
              href="/pricing"
              className="inline-flex h-11 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              Choose your days
            </Link>
          </div>
        </div>
      </TiltedGridHero>

      <section className="mx-auto w-full max-w-[1180px] px-6 py-20">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">Inside {site.name}</p>
        <h2 className="mt-3 mb-10 max-w-2xl text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
          Small key. Whole Windows PC.
        </h2>
        <SqueezeCarousel slides={SLIDES} label={`${site.name} features`} height={320} />
      </section>

      <FeaturesSection />
      <FoldersSection />
    </>
  );
}
