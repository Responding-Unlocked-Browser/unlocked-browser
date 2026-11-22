import Image from "next/image";
import logo from "@/public/logo.png";
import { BRAND, NAV_ITEMS } from "@/lib/navigation";
import styles from "./Footer.module.css";

const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <a href="#accueil" className={styles.brand}>
            <Image src={logo} alt="" width={40} height={40} className={styles.logo} />
            <span>
              <strong>{BRAND.short}</strong> Browser
            </span>
          </a>
          <p>Une VM Windows dans le cloud. Une clé personnelle. Un accès en un clic.</p>
        </div>

        <nav aria-label="Navigation du pied de page">
          <h2 className={styles.heading}>Navigation</h2>
          <ul className={styles.links}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>Contact</h2>
          <ul className={styles.links}>
            <li>
              <a href="#contact">Commander une clé</a>
            </li>
            <li>contact@responding-unlocked.app</li>
            <li>Support du lundi au vendredi</li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {COPYRIGHT_YEAR} {BRAND.name}. Tous droits réservés.
        </p>
        <a href="#accueil">Retour en haut ↑</a>
      </div>
    </footer>
  );
}
