import Image from "next/image";
import { ArrowRight, Check, LockOpen, ShieldCheck } from "lucide-react";
import logo from "@/public/logo.png";
import styles from "./Hero.module.css";

const HIGHLIGHTS = ["Compatible LockDown Browser", "Clé USB personnelle", "Windows dans le cloud"];

export default function Hero() {
  return (
    <section id="accueil" className={styles.hero}>
      <div className={styles.pattern} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.badgeDot} />
            Votre espace Windows, où que vous soyez
          </p>

          <h1 className={styles.title}>
            Un PC Windows dans le cloud. <span>Votre clé.</span> Un clic.
          </h1>

          <p className={styles.lead}>
            Branchez votre clé USB, déverrouillez-la avec votre mot de passe et accédez à votre
            VM Windows depuis votre ordinateur. Un environnement cloud compatible avec LockDown
            Browser, prêt pour vos études.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className="btn btn-primary btn-lg">
              Commander ma clé
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#solution" className="btn btn-outline-light btn-lg">
              Découvrir la solution
            </a>
          </div>

          <ul className={styles.highlights}>
            {HIGHLIGHTS.map((item) => (
              <li key={item}>
                <Check size={16} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.diamond} />

          <div className={styles.browser}>
            <div className={styles.toolbar}>
              <span className={styles.dots}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.address}>
                <LockOpen size={13} />
                responding-unlocked.app
              </span>
            </div>

            <div className={styles.screen}>
              <div className={styles.screenTop}>
                <Image
                  src={logo}
                  alt=""
                  width={112}
                  height={112}
                  className={styles.screenLogo}
                  preload
                />
                <div className={styles.lines}>
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className={styles.tiles}>
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          <div className={styles.floating}>
            <span className={styles.floatingIcon}>
              <ShieldCheck size={20} />
            </span>
            <span>
              <strong>Connexion sécurisée</strong>
              <small>Votre clé. Votre ordinateur.</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
