import { Gauge, Globe, Headset, Layers, ShieldCheck, SlidersHorizontal } from "lucide-react";
import styles from "./Features.module.css";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Lorem ipsum dolor",
    text: "Sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
  },
  {
    icon: Gauge,
    title: "Consectetur adipiscing",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
  },
  {
    icon: Globe,
    title: "Sed do eiusmod",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
  },
  {
    icon: SlidersHorizontal,
    title: "Tempor incididunt",
    text: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
  },
  {
    icon: Layers,
    title: "Ut labore et dolore",
    text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
  },
  {
    icon: Headset,
    title: "Magna aliqua",
    text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia.",
  },
];

export default function Features() {
  return (
    <section id="fonctionnalites" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Fonctionnalités</span>
          <h2 className="section-title">Lorem ipsum dolor sit amet, tout en un.</h2>
          <p className="section-lead">
            Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil
            molestiae consequatur.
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
