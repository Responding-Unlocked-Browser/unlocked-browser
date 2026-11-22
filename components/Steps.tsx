import styles from "./Steps.module.css";

const STEPS = [
  {
    title: "Choisissez votre durée",
    text: "Commandez votre accès pour quelques jours ou plusieurs semaines. Nous préparons votre clé USB personnelle et l'expédions à votre adresse.",
  },
  {
    title: "Branchez et déverrouillez",
    text: "Insérez votre clé dans votre ordinateur et saisissez votre mot de passe. À la première utilisation, elle se lie à cette machine uniquement.",
  },
  {
    title: "Lancez votre VM Windows",
    text: "Connectez-vous en un clic à votre espace cloud. Ouvrez Windows et vos applications compatibles, dont LockDown Browser, et travaillez.",
  },
];

export default function Steps() {
  return (
    <section id="fonctionnement" className="section">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Fonctionnement</span>
          <h2 className="section-title">De la commande à Windows en trois étapes.</h2>
          <p className="section-lead">
            Votre accès arrive par la poste. La technique reste de notre côté, vous gardez une
            expérience simple.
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
