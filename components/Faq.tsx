import { Plus } from "lucide-react";
import styles from "./Faq.module.css";

const QUESTIONS = [
  {
    question: "Wait, where is the Windows computer?",
    answer:
      "It runs on our computers, and you control it from your screen. Your computer shows the Windows desktop while the heavy lifting happens elsewhere. Think of it as borrowing a Windows PC over the internet, with your own private access.",
  },
  {
    question: "What actually arrives in the mail?",
    answer:
      "A personal USB key. Plug it into your computer, enter your password, and click to open your Windows desktop. The key is included in every plan; there is no extra hardware to buy.",
  },
  {
    question: "Can my roommate borrow my key?",
    answer:
      "No. Your key pairs with the first computer you activate and stays linked to it. It cannot be passed around, copied, or used by someone else on their computer. Your key has boundaries.",
  },
  {
    question: "When does my time start ticking?",
    answer:
      "When you activate your key for the first time, not when you place the order. Order ahead, wait for delivery, and start your access when you are ready to use it.",
  },
  {
    question: "Is this a monthly subscription?",
    answer:
      "No. You choose 3 days, 7 days, or 28 days and pay once. Your USB key, delivery, and online Windows access for that period are included. No surprise renewal while you are busy doing literally anything else.",
  },
  {
    question: "Can I use this for a supervised exam?",
    answer:
      "Only if your school or exam provider explicitly allows remote desktop software. Rules vary, so check with them before you connect. This product is not a way around exam supervision or academic rules.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <span className="eyebrow">Questions, answered like a human</span>
          <h2 className="section-title">The stuff you were about to ask.</h2>
          <p className="section-lead">
            No technical dictionary required. Here is what the key does, what arrives, and what
            happens next.
          </p>
          <a href="#contact" className="btn btn-outline btn-lg">
            I have another question
          </a>
        </div>

        <div className={styles.list}>
          {QUESTIONS.map((item, index) => (
            <details key={item.question} className={styles.item} open={index === 0}>
              <summary>
                {item.question}
                <Plus size={20} className={styles.toggle} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
