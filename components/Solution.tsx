import { CircleCheck } from "lucide-react";
import styles from "./Solution.module.css";

const POINTS = [
  {
    title: "Windows without the new laptop",
    text: "Your computer shows a Windows desktop that runs online. Open your compatible apps and get on with your work.",
  },
  {
    title: "A key with commitment issues",
    text: "It pairs with one computer and stays there. No sharing with your roommate, your group chat, or that person who only texts before finals.",
  },
  {
    title: "No IT support hotline required",
    text: "Plug in the key, enter your password, click connect. That is the whole tutorial. You can close the 47 setup tabs now.",
  },
];

const STATS = [
  { value: "1 key", label: "Your ticket to Windows" },
  { value: "1 click", label: "To open your desktop" },
  { value: "0 installs", label: "On your computer" },
  { value: "24/7", label: "For your chosen access period" },
];

export default function Solution() {
  return (
    <section id="solution" className="section">
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow">The surprisingly simple part</span>
          <h2 className="section-title">A tiny USB key. A whole Windows computer.</h2>
          <p className="section-lead">
            Here is the idea: your Windows desktop runs on our computers, not yours. You see it
            and control it on your screen. It is like a very long cable to a Windows PC, except
            there is no cable, and it works from your desk.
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
          <p className={styles.panelLabel}>Small key. Big desktop energy.</p>
          <dl className={styles.stats}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.panelNote}>
            No toolbox. No spare laptop. No begging your housemate for their computer. Your
            password-protected key opens your Windows desktop on your paired computer.
          </p>
        </div>
      </div>
    </section>
  );
}
