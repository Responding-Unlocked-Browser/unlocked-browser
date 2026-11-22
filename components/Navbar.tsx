"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/public/logo.png";
import { BRAND, NAV_ITEMS } from "@/lib/navigation";
import styles from "./Navbar.module.css";

const SCROLL_THRESHOLD = 16;

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLL_THRESHOLD,
    () => false,
  );

  // Highlight the link for the section currently on screen.
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);
  const solid = scrolled || open;

  return (
    <header className={`${styles.header} ${solid ? styles.solid : ""}`}>
      <nav className={`container ${styles.nav}`} aria-label="Main navigation">
        <a href="#accueil" className={styles.brand} onClick={close}>
          <Image
            src={logo}
            alt=""
            width={38}
            height={38}
            className={styles.logo}
            loading="eager"
          />
          <span>
            <strong>{BRAND.short}</strong> Browser
          </span>
        </a>

        <ul id="menu-principal" className={`${styles.links} ${open ? styles.open : ""}`}>
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={isActive ? styles.active : undefined}
                  aria-current={isActive ? "location" : undefined}
                  onClick={close}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
          <li className={styles.mobileCta}>
            <a href="#contact" className="btn btn-primary btn-block" onClick={close}>
              Get my key
            </a>
          </li>
        </ul>

        <a href="#contact" className={`btn btn-primary ${styles.cta}`}>
          Get my key
        </a>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
    </header>
  );
}
