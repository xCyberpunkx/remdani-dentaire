import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="accueil" className={styles.heroSection}>
      {/* Subtle background glow */}
      <div className={styles.backgroundGlow}></div>

      <div className={`container ${styles.heroContainer}`}>
        
        {/* Left Column: Text Content */}
        <div className={styles.textContent}>
          <div className={`${styles.badge} animate-fade-in-up`}>
            <span className={styles.badgePulse}></span>
            <span>Clinique Premium à Alger</span>
          </div>
          
          <h1 className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Votre sourire mérite <br />
            <span className={styles.highlight}>l'excellence.</span>
          </h1>
          
          <p className={`${styles.lead} animate-fade-in-up`} style={{ animationDelay: "0.2s" }}>
            Soins dentaires modernes, précis et confortables. Nous combinons technologie de pointe 
            et approche humaine pour vous offrir une expérience sans douleur et des résultats parfaits.
          </p>
          
          <div className={`${styles.actions} animate-fade-in-up`} style={{ animationDelay: "0.3s" }}>
            <Link href="#contact" className={styles.primaryBtn}>
              Prendre rendez-vous
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.btnIcon}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link href="#services" className={styles.secondaryBtn}>
              Nos services
            </Link>
          </div>
          
          <div className={`${styles.trustIndicators} animate-fade-in-up`} style={{ animationDelay: "0.4s" }}>
            <div className={styles.stars}>
              ★★★★★
            </div>
            <p>Plus de <strong>5,000+</strong> patients satisfaits en Algérie.</p>
          </div>
        </div>

        {/* Right Column: Imagery */}
        <div className={`${styles.imageColumn} animate-fade-in-up`} style={{ animationDelay: "0.2s" }}>
          <div className={styles.imageWrapper}>
            <div className={styles.mainImage}></div>
            
            {/* Floating Info Card */}
            <div className={styles.floatingCard}>
              <div className={styles.cardHeader}>
                <div className={styles.iconCircle}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4>Ouvert Aujourd'hui</h4>
                  <p>08:30 - 18:00</p>
                </div>
              </div>
            </div>
            
            <div className={styles.decorativeElements}>
              <div className={styles.dotGrid}></div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
