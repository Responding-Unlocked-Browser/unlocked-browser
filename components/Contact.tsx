"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Mail, MapPin, Phone, Send } from "lucide-react";
import styles from "./Contact.module.css";

const DETAILS = [
  { icon: Mail, label: "contact@responding-unlocked.app" },
  { icon: Phone, label: "Real humans, Monday to Friday, 9 AM–6 PM" },
  { icon: MapPin, label: "Your key comes to your mailbox" },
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
          <span className={`eyebrow ${styles.eyebrow}`}>Your USB key starts here</span>
          <h2 className="section-title">Less setup. More “oh, that was easy.”</h2>
          <p className={styles.lead}>
            Tell us your name, how long you need Windows, and where to send your key. We will
            prepare your order and get back to you to sort out delivery.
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
              <h3>Request received. Nicely done.</h3>
              <p>We will get back to you shortly. Your key has not shipped yet; this is your request confirmation.</p>
              <button type="button" className="btn btn-outline" onClick={() => setSent(false)}>
                Send another request
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span>What should we call you?</span>
                  <input name="name" type="text" autoComplete="name" required />
                </label>
                <label className={styles.field}>
                  <span>How much Windows time?</span>
                  <select name="duration" defaultValue="1 week" required>
                    <option>3 days — The Weekend Sprint</option>
                    <option>1 week — The Busy Week</option>
                    <option>4 weeks — The Full Grind</option>
                  </select>
                </label>
              </div>
              <label className={styles.field}>
                <span>Your email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label className={styles.field}>
                <span>Where is the key going? (optional for now)</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Your shipping address, or anything you want to ask us"
                />
              </label>
              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Request my USB key
                <Send size={18} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
