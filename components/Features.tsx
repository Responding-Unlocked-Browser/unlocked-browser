import { Gauge, Globe, Headset, Layers, ShieldCheck, SlidersHorizontal } from "lucide-react";
import styles from "./Features.module.css";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Compatible LockDown Browser",
    text: "Votre VM Windows exécute LockDown Browser dans un environnement cloud prêt à l'emploi pour vos sessions d'étude.",
  },
  {
    icon: Gauge,
    title: "Connexion en un clic",
    text: "Pas de réglages interminables : votre clé vous identifie et la plateforme lance votre espace Windows.",
  },
  {
    icon: Globe,
    title: "Une clé qui ne se partage pas",
    text: "Votre clé USB est associée à un seul ordinateur. Son identifiant unique et son chiffrement empêchent sa réutilisation par une autre personne.",
  },
  {
    icon: SlidersHorizontal,
    title: "Protégée par votre mot de passe",
    text: "Votre mot de passe déverrouille votre accès chiffré. La clé seule ne suffit pas à ouvrir votre session.",
  },
  {
    icon: Layers,
    title: "Un vrai environnement Windows",
    text: "Travaillez dans Windows depuis votre ordinateur, avec vos applications compatibles et vos habitudes.",
  },
  {
    icon: Headset,
    title: "Une formule à votre rythme",
    text: "Choisissez quelques jours ou plusieurs semaines selon votre calendrier universitaire, sans abonnement imposé.",
  },
];

export default function Features() {
  return (
    <section id="fonctionnalites" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Fonctionnalités</span>
          <h2 className="section-title">Tout ce qu’il faut pour travailler librement.</h2>
          <p className="section-lead">
            Une infrastructure cloud et une clé personnelle réunies dans une expérience simple,
            pensée pour les étudiants.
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
