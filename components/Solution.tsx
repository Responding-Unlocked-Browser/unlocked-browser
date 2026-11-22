import { CircleCheck } from "lucide-react";
import styles from "./Solution.module.css";

const POINTS = [
  {
    title: "Un Windows complet, hébergé dans le cloud",
    text: "Retrouvez un environnement Windows familier depuis votre ordinateur et utilisez les logiciels compatibles dont vous avez besoin.",
  },
  {
    title: "Une clé unique, liée à un seul ordinateur",
    text: "Chaque clé possède un identifiant unique et se verrouille sur votre machine à la première utilisation. Elle ne peut pas être dupliquée ni utilisée ailleurs.",
  },
  {
    title: "Un accès simple, sans configuration",
    text: "Branchez la clé, saisissez votre mot de passe et lancez votre VM en un clic. Le backend gère le reste.",
  },
];

const STATS = [
  { value: "1 clic", label: "Pour lancer votre VM" },
  { value: "1 clé", label: "Pour un seul ordinateur" },
  { value: "100 %", label: "Hébergé dans le cloud" },
  { value: "24/7", label: "Accès pendant votre formule" },
];

export default function Solution() {
  return (
    <section id="solution" className="section">
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow">La solution</span>
          <h2 className="section-title">
            Votre ordinateur ouvre la porte. Le cloud fait le reste.
          </h2>
          <p className="section-lead">
            Responding Unlocked Browser vous donne accès à une machine virtuelle Windows dans le
            cloud. Compatible avec LockDown Browser, elle vous accompagne dans vos études sans
            installation complexe sur votre ordinateur.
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
          <p className={styles.panelLabel}>Votre espace, en toute simplicité</p>
          <dl className={styles.stats}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.panelNote}>
            Une clé chiffrée, protégée par mot de passe. Une VM attribuée à votre compte pour la
            durée choisie. Vous gardez le contrôle de votre accès.
          </p>
        </div>
      </div>
    </section>
  );
}
