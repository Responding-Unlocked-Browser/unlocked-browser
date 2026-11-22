import { Gauge, Globe, Headset, Layers, ShieldCheck, SlidersHorizontal } from "lucide-react";
import styles from "./Features.module.css";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "LockDown Browser compatible",
    text: "Your Windows VM runs LockDown Browser in a ready-to-use cloud environment for your study sessions.",
  },
  {
    icon: Gauge,
    title: "One-click connection",
    text: "No endless setup: your key identifies you and the platform launches your Windows workspace.",
  },
  {
    icon: Globe,
    title: "A key that cannot be shared",
    text: "Your USB key is linked to a single computer. Its unique ID and encryption prevent another person from reusing it.",
  },
  {
    icon: SlidersHorizontal,
    title: "Protected by your password",
    text: "Your password unlocks your encrypted access. The key alone is not enough to open your session.",
  },
  {
    icon: Layers,
    title: "A real Windows environment",
    text: "Work in Windows from your computer, with your compatible applications and familiar workflow.",
  },
  {
    icon: Headset,
    title: "A plan that fits your schedule",
    text: "Choose a few days or several weeks around your academic calendar, with no required subscription.",
  },
];

export default function Features() {
  return (
    <section id="fonctionnalites" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Features</span>
          <h2 className="section-title">Everything you need to work your way.</h2>
          <p className="section-lead">
            Cloud infrastructure and a personal key come together in a simple experience designed
            for students.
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
