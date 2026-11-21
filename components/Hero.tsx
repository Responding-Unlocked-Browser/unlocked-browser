import Image from "next/image";
import { ArrowRight, Check, LockOpen, ShieldCheck } from "lucide-react";
import logo from "@/public/logo.png";
import styles from "./Hero.module.css";

const HIGHLIGHTS = ["Lorem ipsum dolor", "Sit amet consectetur", "Adipiscing elit"];

export default function Hero() {
  return (
    <section id="accueil" className={styles.hero}>
      <div className={styles.pattern} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.badgeDot} />
            Lorem ipsum dolor sit amet
          </p>

          <h1 className={styles.title}>
            Lorem ipsum dolor sit amet, <span>consectetur</span> adipiscing.
          </h1>

          <p className={styles.lead}>
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
            minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className="btn btn-primary btn-lg">
              Demander une démo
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
                lorem-ipsum.app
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
              <strong>Lorem ipsum</strong>
              <small>Dolor sit amet elit</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
