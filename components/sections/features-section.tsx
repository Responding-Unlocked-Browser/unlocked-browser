import InkOrbitFeatures from "@/components/ui/ink-orbit-features";
import { site } from "@/lib/site";

export default function FeaturesSection() {
  return (
    <section id="features" className="w-full">
      <InkOrbitFeatures
        theme="auto"
        brand={site.name}
        tag="Features"
        title={"A whole *Windows PC*\nin the cloud"}
        collaboration={{
          title: "One-click connect",
          description:
            "Plug in your SuperVM Key, click Connect, and Windows is on your screen. No installs, no settings, no waiting.",
        }}
        reports={{
          title: "Snapshots & backups",
          description:
            "Your cloud PC saves snapshots automatically, so a bad update or a deleted folder is one restore away.",
        }}
        integrations={{
          title: "Every Windows app",
          description:
            "Office, Adobe, Steam, VS Code — install anything you would on a normal Windows 11 Pro machine.",
          tools: ["Office", "Adobe", "Steam", "VS Code"],
        }}
        insights={{
          title: "Days-left forecast",
          description:
            "See how many days remain on your key and when you'll run out, so you can top up before you need to.",
          values: [28, 27, 25, 24, 22, 21, 19, 17, 15, 13, 11, 9],
          forecastFrom: 8,
        }}
      />
    </section>
  );
}
