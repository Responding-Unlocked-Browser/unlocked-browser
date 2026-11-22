"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Mail, MapPin, Phone, Send } from "lucide-react";
import styles from "./Contact.module.css";

const DETAILS = [
  { icon: Mail, label: "contact@responding-unlocked.app" },
  { icon: Phone, label: "Monday to Friday, 9 AM–6 PM" },
  { icon: MapPin, label: "Your key delivered to your address" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  // No actual submission: this form is a mockup.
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
          <h2 className="section-title">Ready to open your Windows workspace?</h2>
          <p className={styles.lead}>
            Tell us how long you need access and where to ship your key. We will prepare your
            order and get back to you to finalize delivery.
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
              <h3>Thanks, we got your message.</h3>
              <p>Your request has been recorded. We will get back to you shortly.</p>
              <button type="button" className="btn btn-outline" onClick={() => setSent(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span>Name</span>
                  <input name="name" type="text" autoComplete="name" required />
                </label>
                <label className={styles.field}>
                  <span>Access period</span>
                  <select name="duration" defaultValue="1 week" required>
                    <option>3 days</option>
                    <option>1 week</option>
                    <option>4 weeks</option>
                  </select>
                </label>
              </div>
              <label className={styles.field}>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label className={styles.field}>
                <span>Message (optional)</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Your shipping address or question"
                />
              </label>
              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Send request
                <Send size={18} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
