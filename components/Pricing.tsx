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
    name: "Essentiel",
    price: "29 €",
    period: "/ mois",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    features: ["Lorem ipsum dolor", "Sit amet consectetur", "Adipiscing elit sed"],
    cta: "Commencer",
  },
  {
    name: "Pro",
    price: "79 €",
    period: "/ mois",
    description: "Sed do eiusmod tempor incididunt ut labore et dolore magna.",
    features: [
      "Tout Essentiel, plus :",
      "Ut enim ad minim veniam",
      "Quis nostrud exercitation",
      "Ullamco laboris nisi",
      "Aliquip ex ea commodo",
    ],
    cta: "Choisir Pro",
    featured: true,
  },
  {
    name: "Entreprise",
    price: "Sur devis",
    description: "Duis aute irure dolor in reprehenderit in voluptate velit.",
    features: [
      "Tout Pro, plus :",
      "Esse cillum dolore",
      "Eu fugiat nulla pariatur",
      "Excepteur sint occaecat",
    ],
    cta: "Nous contacter",
  },
];

export default function Pricing() {
  return (
    <section id="tarifs" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Tarifs</span>
          <h2 className="section-title">Lorem ipsum, sans surprise.</h2>
          <p className="section-lead">
            Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe
            eveniet.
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
