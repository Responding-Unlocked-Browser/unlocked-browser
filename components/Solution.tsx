import { CircleCheck } from "lucide-react";
import styles from "./Solution.module.css";

const POINTS = [
  {
    title: "A full Windows desktop, hosted in the cloud",
    text: "Access a familiar Windows environment from your computer and use the compatible software you need.",
  },
  {
    title: "One unique key, linked to a single computer",
    text: "Each key has a unique ID and locks to your device on first use. It cannot be copied or used on another computer.",
  },
  {
    title: "Simple access, no setup required",
    text: "Plug in your key, enter your password, and launch your VM in one click. Our backend handles the rest.",
  },
];

const STATS = [
  { value: "1 click", label: "To launch your VM" },
  { value: "1 key", label: "Linked to one computer" },
  { value: "100%", label: "Hosted in the cloud" },
  { value: "24/7", label: "Access throughout your plan" },
];

export default function Solution() {
  return (
    <section id="solution" className="section">
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow">The solution</span>
          <h2 className="section-title">Your computer opens the door. The cloud does the rest.</h2>
          <p className="section-lead">
            Responding Unlocked Browser gives you access to a Windows virtual machine in the
            cloud. Compatible with LockDown Browser, it supports your studies without a complex
            installation on your computer.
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
          <p className={styles.panelLabel}>Your workspace, made simple</p>
          <dl className={styles.stats}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.panelNote}>
            An encrypted, password-protected key. A VM assigned to your account for your chosen
            period. You stay in control of your access.
          </p>
        </div>
      </div>
    </section>
  );
}
