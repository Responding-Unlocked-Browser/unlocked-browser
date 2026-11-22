import { Plus } from "lucide-react";
import styles from "./Faq.module.css";

const QUESTIONS = [
  {
    question: "What is Responding Unlocked Browser?",
    answer:
      "It provides access to a cloud-hosted Windows virtual machine compatible with LockDown Browser. Connect from your computer with a personal USB key and use your Windows environment remotely.",
  },
  {
    question: "How does the USB key work?",
    answer:
      "Each key contains a unique ID and encrypted, password-protected access. On first use, it links to your computer. It cannot then be used on another device or transferred to another person.",
  },
  {
    question: "What does my order include?",
    answer:
      "Your USB key, shipping, and access to your Windows VM for your chosen period. The displayed price covers the hardware, delivery, and cloud hosting, with no monthly subscription.",
  },
  {
    question: "When does my access period start?",
    answer:
      "Your access period starts when you activate your key for the first time, not on your order date. You can order ahead and activate your access whenever you need it.",
  },
  {
    question: "Can I use the key on another computer?",
    answer:
      "No. The key is designed to remain linked to the first computer where you activate it. This pairing protects your access and prevents the key from being shared or duplicated.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Before you plug in your key.</h2>
          <p className="section-lead">
            Shipping, security, activation: answers to the questions on your mind.
          </p>
          <a href="#contact" className="btn btn-outline btn-lg">
            Ask a question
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
