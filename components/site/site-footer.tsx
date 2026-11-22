import StickerSlapFooter from "@/components/ui/sticker-slap-footer";
import { LogoMark } from "@/components/site/logo";
import { SuperKey } from "@/components/brand/super-key";
import { shippingDays, site } from "@/lib/site";

/** The SuperVM mark as a round die-cut sticker. */
const logoSticker = (
  <span className="block aspect-square w-full rounded-full border-[5px] border-white bg-brand-navy p-[16%]">
    <LogoMark title="SuperVM sticker" />
  </span>
);

/** A mini SuperVM Key on a white die-cut pill. */
const keySticker = (
  <span className="block w-full rounded-[999px] border-[4px] border-white bg-brand-ice px-[8%] py-[10%]">
    <SuperKey shadow={false} live={false} title="SuperVM Key sticker" />
  </span>
);

/** A 14-point starburst in a 120 box (computed here: this is a server component). */
const BURST =
  "M" +
  Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 45 : 56;
    return `${(60 + Math.cos(a) * r).toFixed(2)} ${(60 + Math.sin(a) * r).toFixed(2)}`;
  }).join("L") +
  "Z";

/** "Key included" starburst, the Whoop-style promise. */
const keyIncludedSticker = (
  <svg viewBox="-8 -8 136 136" aria-hidden="true" focusable="false">
    <path d={BURST} fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="12" strokeLinejoin="round" />
    <path d={BURST} fill="#FFD43B" />
    <circle cx="60" cy="60" r="38" fill="none" stroke="#0A1633" strokeWidth="1.6" strokeDasharray="3 4" opacity=".5" />
    <g fill="#0A1633" fontFamily="var(--font-sans), ui-sans-serif, system-ui" textAnchor="middle" fontWeight="800">
      <text x="60" y="52" fontSize="22" letterSpacing="1">KEY</text>
      <text x="60" y="72" fontSize="13.5" letterSpacing=".6">INCLUDED</text>
      <text x="60" y="88" fontSize="9.5" letterSpacing="1.4" fontWeight="700" fill="#1F4FE0">FREE</text>
    </g>
  </svg>
);

export default function SiteFooter() {
  return (
    <StickerSlapFooter
      wordmark="supervm"
      homeHref="/"
      navLabel="home"
      navHref="/"
      chatHref="/dashboard"
      chatLabel="chat with support"
      jobsLabel="explore"
      jobs={[
        { title: "membership", href: "/pricing" },
        { title: "features", href: "/features" },
        { title: "how it works", href: "/#how-it-works" },
        { title: "dashboard", href: "/dashboard" },
      ]}
      officeLabel="support"
      address={[`your Key ships in ${shippingDays}`, "free replacement if it breaks", "24/7 chat in your dashboard"]}
      mapLabel="open your dashboard"
      mapHref="/dashboard"
      contactLabel="contact"
      email={site.email}
      copiedLabel="copied, talk soon!"
      note="*lost your SuperVM Key? lock it from your dashboard in one click. nobody else can use it anyway: it's paired to your laptop and your password."
      socials={[]}
      stickers={[
        { node: logoSticker, label: "SuperVM logo sticker" },
        { node: keySticker, label: "SuperVM Key sticker", size: 13 },
        { node: keyIncludedSticker, label: "Key included sticker" },
        { kind: "bubble", text: "plug in" },
        "smiley",
        "bolt",
      ]}
      credits={[
        { role: "made by", name: "the SuperVM team" },
        { role: "runs on", name: "Windows 11 Pro in the cloud" },
        { role: "unlocks with", name: "your SuperVM Key" },
      ]}
      paper="#EAF0FF"
      panel="#1F4FE0"
      ink="#0A1633"
      cream="#FFFFFF"
      accent="#FFD43B"
      fontSans="var(--font-sans), ui-sans-serif, system-ui, sans-serif"
      height="80svh"
      wordmarkMaxHeight="42svh"
    />
  );
}
