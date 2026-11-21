import { CircleCheck } from "lucide-react";
import styles from "./Solution.module.css";

const POINTS = [
  {
    title: "Lorem ipsum dolor sit amet",
    text: "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
  },
  {
    title: "Ut enim ad minim veniam",
    text: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
  },
  {
    title: "Duis aute irure dolor",
    text: "In reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
  },
];

const STATS = [
  { value: "98 %", label: "Lorem ipsum dolor" },
  { value: "3×", label: "Sit amet consectetur" },
  { value: "24/7", label: "Adipiscing elit sed" },
  { value: "+40 %", label: "Eiusmod tempor" },
];

export default function Solution() {
  return (
    <section id="solution" className="section">
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow">La solution</span>
          <h2 className="section-title">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </h2>
          <p className="section-lead">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
            doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore.
          </p>

          <ul className={styles.points}>
            {POINTS.map((point) => (
              <li key={point.title}>
                <CircleCheck size={22} className={styles.pointIcon} aria-hidden="true" />
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.panel}>
          <p className={styles.panelLabel}>Lorem ipsum en chiffres</p>
          <dl className={styles.stats}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.panelNote}>
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
          </p>
        </div>
      </div>
    </section>
  );
}
