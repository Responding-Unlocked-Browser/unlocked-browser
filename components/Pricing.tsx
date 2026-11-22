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
    name: "3 days",
    price: "19 €",
    period: "total",
    description: "Short-term access for a study or exam session.",
    features: ["3 days of VM access", "Personal USB key included", "Shipping included"],
    cta: "Choose 3 days",
  },
  {
    name: "1 week",
    price: "39 €",
    period: "total",
    description: "Seven days to prepare for and complete your exams with peace of mind.",
    features: [
      "7 days of VM access",
      "Personal USB key included",
      "Shipping included",
      "Windows and LockDown Browser",
    ],
    cta: "Choose 1 week",
    featured: true,
  },
  {
    name: "4 weeks",
    price: "79 €",
    period: "total",
    description: "One month of access to cover your entire exam period.",
    features: [
      "28 days of VM access",
      "Personal USB key included",
      "Shipping included",
      "Windows and LockDown Browser",
    ],
    cta: "Choose 4 weeks",
  },
];

export default function Pricing() {
  return (
    <section id="tarifs" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Pricing</span>
          <h2 className="section-title">The time you need. Nothing more.</h2>
          <p className="section-lead">
            Every plan includes your USB key, shipping, and cloud hosting for your Windows VM.
          </p>
        </div>

        <ul className={styles.plans}>
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={`${styles.plan} ${plan.featured ? styles.featured : ""}`}
            >
              {plan.featured && <span className={styles.tag}>Most popular</span>}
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
