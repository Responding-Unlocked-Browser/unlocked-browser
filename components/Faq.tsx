import { Plus } from "lucide-react";
import styles from "./Faq.module.css";

const QUESTIONS = [
  {
    question: "Qu'est-ce que Responding Unlocked Browser ?",
    answer:
      "C'est un accès à une machine virtuelle Windows hébergée dans le cloud, compatible avec LockDown Browser. Vous vous connectez depuis votre ordinateur avec une clé USB personnelle et utilisez votre environnement Windows à distance.",
  },
  {
    question: "Comment fonctionne la clé USB ?",
    answer:
      "Chaque clé contient un identifiant unique et un accès chiffré, protégé par un mot de passe. À la première utilisation, elle se lie à votre ordinateur. Elle ne peut ensuite être utilisée sur une autre machine ni transmise à une autre personne.",
  },
  {
    question: "Que comprend ma commande ?",
    answer:
      "Votre clé USB, son expédition et l'accès à votre VM Windows pour la durée choisie. Le prix affiché couvre le matériel, la livraison et l'hébergement cloud, sans abonnement mensuel.",
  },
  {
    question: "Quand commence ma période d'accès ?",
    answer:
      "Votre période commence à la première activation de votre clé, pas à la date de commande. Vous pouvez ainsi commander à l'avance et activer votre accès quand vous en avez besoin.",
  },
  {
    question: "Puis-je utiliser la clé sur un autre ordinateur ?",
    answer:
      "Non. La clé est conçue pour rester liée au premier ordinateur sur lequel vous l'activez. Cette association protège votre accès et empêche le partage ou la duplication de la clé.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Avant de brancher votre clé.</h2>
          <p className="section-lead">
            Livraison, sécurité, activation : les réponses aux questions que vous vous posez.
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
