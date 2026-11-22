import { Check } from "lucide-react";
import styles from "./Pricing.module.css";

type Plan = {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "3 jours",
    price: "19 €",
    period: "au total",
    description: "Un accès court pour une session d'étude ou d'examen.",
    features: ["3 jours d'accès à la VM", "Clé USB personnelle incluse", "Livraison incluse"],
    cta: "Choisir 3 jours",
  },
  {
    name: "1 semaine",
    price: "39 €",
    period: "au total",
    description: "Sept jours pour réviser et passer vos épreuves sereinement.",
    features: [
      "7 jours d'accès à la VM",
      "Clé USB personnelle incluse",
      "Livraison incluse",
      "Windows et LockDown Browser",
    ],
    cta: "Choisir 1 semaine",
    featured: true,
  },
  {
    name: "4 semaines",
    price: "79 €",
    period: "au total",
    description: "Un mois d'accès pour couvrir toute votre période d'examens.",
    features: [
      "28 jours d'accès à la VM",
      "Clé USB personnelle incluse",
      "Livraison incluse",
      "Windows et LockDown Browser",
    ],
    cta: "Choisir 4 semaines",
  },
];

export default function Pricing() {
  return (
    <section id="tarifs" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Tarifs</span>
          <h2 className="section-title">La durée dont vous avez besoin. Rien de plus.</h2>
          <p className="section-lead">
            Chaque formule comprend votre clé USB, son expédition et l’hébergement de votre VM
            Windows dans le cloud.
          </p>
        </div>

        <ul className={styles.plans}>
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={`${styles.plan} ${plan.featured ? styles.featured : ""}`}
            >
              {plan.featured && <span className={styles.tag}>Le plus choisi</span>}
              <h3 className={styles.name}>{plan.name}</h3>
              <p className={styles.description}>{plan.description}</p>
              <p className={styles.price}>
                {plan.price}
                {plan.period && <span>{plan.period}</span>}
              </p>
              <a
                href="#contact"
                className={`btn btn-lg btn-block ${plan.featured ? "btn-primary" : "btn-outline"}`}
              >
                {plan.cta}
              </a>
              <ul className={styles.features}>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={18} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
