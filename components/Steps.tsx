import styles from "./Steps.module.css";

const STEPS = [
  {
    title: "Lorem ipsum",
    text: "Dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
  },
  {
    title: "Dolor sit amet",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.",
  },
  {
    title: "Consectetur elit",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
  },
];

export default function Steps() {
  return (
    <section id="fonctionnement" className="section">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Fonctionnement</span>
          <h2 className="section-title">Lorem ipsum en trois étapes.</h2>
          <p className="section-lead">
            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
            praesentium voluptatum.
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
            Voir les tarifs
          </a>
        </div>
      </div>
    </section>
  );
}
