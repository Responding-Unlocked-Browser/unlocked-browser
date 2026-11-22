import Endless from "@/components/ui/endless";
import { site } from "@/lib/site";

export default function CorridorSection() {
  return <Endless title={site.name} caption="Windows on your computer, one click away" height="80vh" />;
}
