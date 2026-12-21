"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";
import styles from "./Navbar.module.css";

const LINKS = [
  { key: "track", href: "/#track" },
  { key: "rates", href: "/rates" },
  { key: "coverage", href: "/coverage" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

const primaryBtn =
  "btn bg-[#7D57C1] text-white hover:bg-[#6c47b0] transition";
const outlineBtn =
  "btn btn-outline hover:border-[#7D57C1] hover:text-[#7D57C1]";

export default function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape or when the screen becomes wide
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 961px)");
    const onMq = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label="MyCourier home">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <path d="M4 4h14l6 6v14H10L4 18z" fill="#7D57C1" />
            <path d="M4 4l20 20" stroke="var(--bg)" strokeWidth="2.5" />
          </svg>
          MyCourier
        </Link>

        <nav aria-label="Main" className={styles.desktopNav}>
          <ul className={styles.links}>
            {LINKS.map((l) => (
              <li key={l.key}>
                <Link href={l.href}>{t.nav[l.key]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <div className={styles.lang} role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === "bn"} onClick={() => setLang("bn")}>
              বাংলা
            </button>
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
          </div>

          <ThemeToggle />

          <Link href="https://marchent-panal.vercel.app/login" className={`${outlineBtn} ${styles.hideMobile}`}>
            {t.nav.signIn}
          </Link>
          <Link href="https://marchent-panal.vercel.app/signup" target="_blank" className={`${primaryBtn} ${styles.hideMobile}`}>
            {t.nav.merchant}
          </Link>

          <button
            type="button"
            className={styles.burger}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className={styles.mobileMenu}>
          <ul>
            {LINKS.map((l) => (
              <li key={l.key}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  {t.nav[l.key]}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.row}>
            <Link href="https://marchent-panal.vercel.app/login" className={outlineBtn} onClick={() => setOpen(false)}>
              {t.nav.signIn}
            </Link>
            <Link href="https://marchent-panal.vercel.app/signup" target="_blank" className={primaryBtn} onClick={() => setOpen(false)}>
              {t.nav.merchant}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}