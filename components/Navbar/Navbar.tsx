"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <svg className={styles.logoIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C8.68629 2 6 4.68629 6 8C6 9.65685 6.67157 11.1569 7.75736 12.2426L12 18L16.2426 12.2426C17.3284 11.1569 18 9.65685 18 8C18 4.68629 15.3137 2 12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 10C13.1046 10 14 9.10457 14 8C14 6.89543 13.1046 6 12 6C10.8954 6 10 6.89543 10 8C10 9.10457 10.8954 10 12 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className={styles.logoText}>Ramdani Dental</span>
        </Link>
        <div className={styles.navLinks}>
          <Link href="#accueil" className={styles.navLink}>Accueil</Link>
          <Link href="#apropos" className={styles.navLink}>À Propos</Link>
          <Link href="#services" className={styles.navLink}>Services</Link>
          <Link href="#faq" className={styles.navLink}>FAQ</Link>
          <Link href="#contact" className={styles.navLink}>Contact</Link>
        </div>
        <Link href="#contact" className={styles.ctaButton}>
          Prendre RDV
        </Link>
      </div>
    </nav>
  );
}
