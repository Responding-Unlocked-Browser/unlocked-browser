"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Mail, MapPin, Phone, Send } from "lucide-react";
import styles from "./Contact.module.css";

const DETAILS = [
  { icon: Mail, label: "contact@responding-unlocked.app" },
  { icon: Phone, label: "Du lundi au vendredi, de 9 h à 18 h" },
  { icon: MapPin, label: "Livraison de votre clé à votre adresse" },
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
          <h2 className="section-title">Prêt à ouvrir votre espace Windows ?</h2>
          <p className={styles.lead}>
            Indiquez la durée souhaitée et vos coordonnées de livraison. Nous préparons votre
            commande et revenons vers vous pour finaliser l’expédition de votre clé.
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
              <p>Votre demande a bien été enregistrée. Nous revenons vers vous rapidement.</p>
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
                  <span>Durée souhaitée</span>
                  <select name="duration" defaultValue="1 semaine" required>
                    <option>3 jours</option>
                    <option>1 semaine</option>
                    <option>4 semaines</option>
                  </select>
                </label>
              </div>
              <label className={styles.field}>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label className={styles.field}>
                <span>Message (facultatif)</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Votre adresse de livraison ou votre question"
                />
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
