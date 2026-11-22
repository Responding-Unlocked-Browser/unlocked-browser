import Image from "next/image";
import { ArrowRight, Check, LockOpen, ShieldCheck } from "lucide-react";
import logo from "@/public/logo.png";
import styles from "./Hero.module.css";

const HIGHLIGHTS = ["One little USB key", "One big Windows desktop", "No computer science degree required"];

export default function Hero() {
  return (
    <section id="accueil" className={styles.hero}>
      <div className={styles.pattern} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.badgeDot} />
            Your laptop is about to do something clever
          </p>

          <h1 className={styles.title}>
            Turn your computer into <span>a Windows PC.</span> Just add the key.
          </h1>

          <p className={styles.lead}>
            Your USB key opens a Windows desktop that runs online. Plug it in, enter your password,
            and there it is: Windows, ready for your apps, coursework, and suspiciously long study
            sessions.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className="btn btn-primary btn-lg">
              Get my key
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#solution" className="btn btn-outline-light btn-lg">
              Wait, how does that work?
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
              <strong>Your key. Your Windows.</strong>
              <small>Your roommate cannot borrow it.</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
