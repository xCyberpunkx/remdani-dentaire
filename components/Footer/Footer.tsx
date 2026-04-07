import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.column}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoText}>Ramdani Dental</span>
          </Link>
          <p className={styles.description}>
            L'excellence au service de votre sourire. Une approche moderne, douce et humaine pour des soins dentaires sans compromis.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon}>Fb</a>
            <a href="#" className={styles.socialIcon}>Ig</a>
            <a href="#" className={styles.socialIcon}>In</a>
          </div>
        </div>
        
        <div className={styles.column}>
          <h3>Liens Rapides</h3>
          <ul className={styles.links}>
            <li><Link href="#accueil">Accueil</Link></li>
            <li><Link href="#apropos">À Propos</Link></li>
            <li><Link href="#services">Nos Services</Link></li>
            <li><Link href="#faq">FAQ</Link></li>
          </ul>
        </div>
        
        <div className={styles.column}>
          <h3>Contact</h3>
          <ul className={styles.contactInfo}>
            <li>
              <span>📍</span> 123 Rue de la Santé, Alger, Algérie
            </li>
            <li>
              <span>📞</span> +213 (0) 555 123 456
            </li>
            <li>
              <span>✉️</span> contact@ramdanidental.dz
            </li>
          </ul>
        </div>
        
        <div className={styles.column}>
          <h3>Horaires</h3>
          <ul className={styles.hours}>
            <li><span>Dimanche - Jeudi:</span> 08h30 - 18h00</li>
            <li><span>Vendredi:</span> Fermé</li>
            <li><span>Samedi:</span> 09h00 - 13h00 (Urgences)</li>
          </ul>
          <Link href="#contact" className={styles.bookBtn}>
            Réserver maintenant
          </Link>
        </div>
      </div>
      
      <div className={styles.bottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Ramdani Dental Center. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
