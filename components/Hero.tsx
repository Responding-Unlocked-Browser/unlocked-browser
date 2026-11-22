import Image from "next/image";
import { ArrowRight, Check, LockOpen, ShieldCheck } from "lucide-react";
import logo from "@/public/logo.png";
import styles from "./Hero.module.css";

const HIGHLIGHTS = ["LockDown Browser compatible", "Personal USB key", "Cloud-hosted Windows"];

export default function Hero() {
  return (
    <section id="accueil" className={styles.hero}>
      <div className={styles.pattern} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.badgeDot} />
            Your Windows workspace, wherever you are
          </p>

          <h1 className={styles.title}>
            A Windows PC in the cloud. <span>Your key.</span> One click.
          </h1>

          <p className={styles.lead}>
            Plug in your USB key, unlock it with your password, and access your Windows VM from
            your computer. A cloud environment compatible with LockDown Browser, ready for your
            studies.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className="btn btn-primary btn-lg">
              Get my key
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#solution" className="btn btn-outline-light btn-lg">
              Explore the solution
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
              <strong>Secure connection</strong>
              <small>Your key. Your computer.</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
