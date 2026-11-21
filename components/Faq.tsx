import { Plus } from "lucide-react";
import styles from "./Faq.module.css";

const QUESTIONS = [
  {
    question: "Lorem ipsum dolor sit amet, consectetur adipiscing ?",
    answer:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    question: "Ut enim ad minim veniam, quis nostrud ?",
    answer:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
  },
  {
    question: "Duis aute irure dolor in reprehenderit ?",
    answer:
      "Sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
  },
  {
    question: "Excepteur sint occaecat cupidatat non proident ?",
    answer:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
  },
  {
    question: "Sed ut perspiciatis unde omnis iste natus ?",
    answer:
      "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Lorem ipsum, vos questions.</h2>
          <p className="section-lead">
            Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit
            laboriosam.
          </p>
          <a href="#contact" className="btn btn-outline btn-lg">
            Poser une question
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
