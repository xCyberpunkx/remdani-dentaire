import Link from "next/link";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="apropos" className={styles.aboutSection}>
      <div className={`container ${styles.aboutContainer}`}>
        
        {/* Left Column - Image & Badge */}
        <div className={styles.imageColumn}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageBackground}></div>
            <div className={styles.decorativePattern}></div>
            
            {/* Floating Experience Badge */}
            <div className={styles.experienceBadge}>
              <div className={styles.badgeIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              </div>
              <div className={styles.badgeContent}>
                <span className={styles.years}>15+</span>
                <span className={styles.label}>Années d'excellence</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Text & Features */}
        <div className={styles.textContent}>
          <span className={styles.subtitle}>Notre Philosophie</span>
          <h2>L'expertise au service de votre santé dentaire</h2>
          
          <p className={styles.lead}>
            Bienvenue au Ramdani Dental Center. Plus qu'une simple clinique, nous avons créé un espace dédié à l'excellence médicale et au confort absolu.
          </p>
          <p className={styles.description}>
            Notre démarche repose sur une approche hautement personnalisée. Nous combinons l'expertise humaine à la dentisterie adhésive et minimalement invasive pour préserver au maximum vos tissus naturels. Chaque sourire est unique, et nous prenons le temps d'élaborer avec vous le plan de traitement le plus adapté.
          </p>
          
          <div className={styles.featuresList}>
            <div className={styles.featureItem}>
              <div className={styles.checkIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <div>
                <h4>Prise en charge globale</h4>
                <p>De la prévention à la réhabilitation complète.</p>
              </div>
            </div>
            
            <div className={styles.featureItem}>
              <div className={styles.checkIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <div>
                <h4>Protocoles stricts</h4>
                <p>Asepsie rigoureuse et matériaux de premier choix.</p>
              </div>
            </div>
          </div>

          <div className={styles.founderSection}>
            <div className={styles.signature}>Dr. Ramdani</div>
            <span className={styles.founderTitle}>Directeur Médical & Chirurgien Dentiste</span>
          </div>

        </div>
      </div>
    </section>
  );
}
