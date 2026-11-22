import StickerSlapFooter from "@/components/ui/sticker-slap-footer";
import { LogoMark } from "@/components/site/logo";
import { shippingDays, site } from "@/lib/site";

/** The SuperVM mark as a round die-cut sticker. */
const logoSticker = (
  <span className="grid aspect-square w-full place-items-center rounded-full border-[5px] border-white bg-[#141414] text-white">
    <LogoMark className="size-[62%]" title="SuperVM sticker" />
  </span>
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
        { title: "features", href: "/features" },
        { title: "pricing", href: "/pricing" },
        { title: "how it works", href: "/#how-it-works" },
        { title: "dashboard", href: "/dashboard" },
      ]}
      officeLabel="support"
      address={[`keys ship in ${shippingDays}`, "24/7 chat in your dashboard"]}
      mapLabel="Status page"
      mapHref="/dashboard"
      contactLabel="contact"
      email={site.email}
      copiedLabel="copied, talk soon!"
      note="*lost your SuperVM Key? lock it remotely from your dashboard in one click. nobody else can use it anyway — it's paired to your computer and your password."
      stickers={[
        { node: logoSticker, label: "SuperVM logo sticker" },
        { kind: "burst", text: "one click" },
        "smiley",
        { kind: "bubble", text: "plug in" },
        "bolt",
        "heart",
      ]}
      credits={[
        { role: "made by", name: "the SuperVM team" },
        { role: "runs on", name: "Windows 11 in the cloud" },
        { role: "unlocks with", name: "your SuperVM Key" },
      ]}
      height="80svh"
      wordmarkMaxHeight="42svh"
    />
  );
}
