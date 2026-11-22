import styles from "./Steps.module.css";

const STEPS = [
  {
    title: "Choose your access period",
    text: "Order access for a few days or several weeks. We prepare your personal USB key and ship it to your address.",
  },
  {
    title: "Plug in and unlock",
    text: "Insert your key into your computer and enter your password. On first use, it links to that device only.",
  },
  {
    title: "Launch your Windows VM",
    text: "Connect to your cloud workspace in one click. Open Windows and your compatible applications, including LockDown Browser, and get to work.",
  },
];

export default function Steps() {
  return (
    <section id="fonctionnement" className="section">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">From your order to Windows in three steps.</h2>
          <p className="section-lead">
            Your access arrives by mail. We handle the technology, so you get a simple experience.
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
            View pricing
          </a>
        </div>
      </div>
    </section>
  );
}
