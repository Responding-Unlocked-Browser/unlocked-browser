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
    name: "The Weekend Sprint",
    price: "19 €",
    period: "for 3 days",
    description: "For a packed weekend, a deadline, or a plan that definitely started on Monday.",
    features: ["3 days of Windows access", "Your personal USB key", "Shipping included"],
    cta: "I need 3 days",
  },
  {
    name: "The Busy Week",
    price: "39 €",
    period: "for 7 days",
    description: "Seven days of Windows for the week when your calendar starts looking personal.",
    features: [
      "7 days of Windows access",
      "Your personal USB key",
      "Shipping included",
      "Your compatible apps, ready to go",
    ],
    cta: "Give me the week",
    featured: true,
  },
  {
    name: "The Full Grind",
    price: "79 €",
    period: "for 28 days",
    description: "Four weeks of access, because some to-do lists need more than a motivational playlist.",
    features: [
      "28 days of Windows access",
      "Your personal USB key",
      "Shipping included",
      "Your compatible apps, ready to go",
    ],
    cta: "I am in for a month",
  },
];

export default function Pricing() {
  return (
    <section id="tarifs" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Pick your study era</span>
          <h2 className="section-title">A plan for every kind of busy.</h2>
          <p className="section-lead">
            Your USB key, delivery, and online Windows access are included. One payment, no
            subscription sneaking up on your bank account next month.
          </p>
        </div>

        <ul className={styles.plans}>
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={`${styles.plan} ${plan.featured ? styles.featured : ""}`}
            >
              {plan.featured && <span className={styles.tag}>The student favorite</span>}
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
