import styles from "./Steps.module.css";

const STEPS = [
  {
    title: "Pick your dates. We do the shipping.",
    text: "Choose a few days or a few weeks. We send your personal USB key to your door, so you can get back to pretending you are reorganizing your notes.",
  },
  {
    title: "Plug it in. Remember your password.",
    text: "Insert the key and unlock it. The first computer you use becomes its one and only. Choose wisely; this key takes commitment seriously.",
  },
  {
    title: "Click once. Hello, Windows.",
    text: "Your Windows desktop appears on your computer. Open your compatible apps, settle in, and act like this was your plan all along.",
  },
];

export default function Steps() {
  return (
    <section id="fonctionnement" className="section">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">Three steps. Zero mysterious settings menus.</h2>
          <p className="section-lead">
            You do not need to know what a virtual machine is. Honestly, you do not even need to
            say the words. Plug in, click, Windows.
          </p>
        </div>

        <ol className={styles.steps}>
          {STEPS.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.marker} aria-hidden="true">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className={styles.cta}>
          <a href="#tarifs" className="btn btn-blue btn-lg">
            Show me the plans
          </a>
        </div>
      </div>
    </section>
  );
}
