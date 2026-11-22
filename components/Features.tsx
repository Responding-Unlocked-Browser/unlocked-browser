import { Gauge, Globe, Headset, Layers, ShieldCheck, SlidersHorizontal } from "lucide-react";
import styles from "./Features.module.css";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Windows, minus the new computer",
    text: "Use a Windows desktop on your current computer. Your laptop stays exactly where it is; it just gets a much more interesting screen.",
  },
  {
    icon: Gauge,
    title: "From plugged in to logged in",
    text: "One password and one click stand between you and your desktop. Less time setting up, more time wondering where your highlighters went.",
  },
  {
    icon: Globe,
    title: "Your key is not a friendship bracelet",
    text: "It belongs to you and works with one computer. Nobody can pass it around the study group or copy it for later.",
  },
  {
    icon: SlidersHorizontal,
    title: "A password still matters",
    text: "Finding your USB key does not give someone your password or open your desktop. Some good news for the bottom of your backpack.",
  },
  {
    icon: Layers,
    title: "All the familiar Windows stuff",
    text: "Your compatible apps, your Windows desktop, your usual way of working. No need to relearn where everything lives.",
  },
  {
    icon: Headset,
    title: "Pay for the days you need",
    text: "A deadline this week? A busy month ahead? Pick your access period. No year-long commitment for one very chaotic week.",
  },
];

export default function Features() {
  return (
    <section id="fonctionnalites" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Why students plug in</span>
          <h2 className="section-title">Less computer drama. More actual work.</h2>
          <p className="section-lead">
            We handle the complicated bits behind the screen. You get the part you actually care
            about: a Windows desktop that is ready when you are.
          </p>
        </div>

        <ul className={styles.grid}>
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className={styles.item}>
              <span className={styles.icon}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
