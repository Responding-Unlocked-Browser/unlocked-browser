"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Mail, MapPin, Phone, Send } from "lucide-react";
import styles from "./Contact.module.css";

const DETAILS = [
  { icon: Mail, label: "contact@lorem-ipsum.app" },
  { icon: Phone, label: "+33 1 23 45 67 89" },
  { icon: MapPin, label: "Lorem ipsum, 75000 Paris" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  // Aucun envoi réel : le formulaire est une maquette.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <section id="contact" className={`section ${styles.section}`}>
      <div className={styles.pattern} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className={`eyebrow ${styles.eyebrow}`}>Contact</span>
          <h2 className="section-title">Lorem ipsum dolor sit amet ? Parlons-en.</h2>
          <p className={styles.lead}>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
            doloremque laudantium, totam rem aperiam.
          </p>

          <ul className={styles.details}>
            {DETAILS.map(({ icon: Icon, label }) => (
              <li key={label}>
                <span className={styles.detailIcon}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.card}>
          {sent ? (
            <div className={styles.success} role="status">
              <CircleCheck size={44} aria-hidden="true" />
              <h3>Merci, message reçu.</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              <button type="button" className="btn btn-outline" onClick={() => setSent(false)}>
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span>Nom</span>
                  <input name="name" type="text" autoComplete="name" required />
                </label>
                <label className={styles.field}>
                  <span>Entreprise</span>
                  <input name="company" type="text" autoComplete="organization" />
                </label>
              </div>
              <label className={styles.field}>
                <span>Email professionnel</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label className={styles.field}>
                <span>Message</span>
                <textarea name="message" rows={4} required />
              </label>
              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Envoyer
                <Send size={18} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
