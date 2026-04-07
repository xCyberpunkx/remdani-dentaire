import styles from "./WhyChooseUs.module.css";

const features = [
  {
    id: 1,
    title: "Équipement de pointe",
    desc: "Nous utilisons des technologies de dernière génération pour garantir des diagnostics précis, des interventions rapides et des résultats parfaits.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.svgIcon}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Approche douce",
    desc: "Nous comprenons l'anxiété liée aux soins dentaires. Notre équipe maîtrise des techniques d'anesthésie et de relaxation pour une expérience totalement indolore.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.svgIcon}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Qualité & Durabilité",
    desc: "Tous nos matériaux proviennent des meilleurs laboratoires mondiaux, vous assurant des prothèses et des implants qui résistent à l'épreuve du temps.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.svgIcon}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    )
  },
  {
    id: 4,
    title: "Suivi personnalisé",
    desc: "Vous n'êtes pas qu'un simple patient. Nous créons un plan de traitement unique et assurons un suivi attentif après chaque intervention.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.svgIcon}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    )
  }
];

export default function WhyChooseUs() {
  return (
    <section className={styles.whyChooseUs}>
      <div className={styles.backgroundBlur}></div>
      <div className={`container ${styles.containerLayout}`}>
        <div className={styles.textContent}>
          <span className={styles.badge}>L'Excellence Dentaire</span>
          <h2>L'art de soigner avec précision et douceur</h2>
          <p className={styles.lead}>
            Découvrez une approche où votre bien-être est au centre de toutes nos décisions. 
            Nous combinons expertise médicale, technologie avancée et chaleur humaine pour redéfinir 
            votre expérience chez le dentiste.
          </p>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Patients satisfaits</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>15+</span>
              <span className={styles.statLabel}>Années d'expertise</span>
            </div>
          </div>
        </div>
        
        <div className={styles.grid}>
          {features.map((feature) => (
            <div key={feature.id} className={styles.glassCard}>
              <div className={styles.iconBox}>{feature.icon}</div>
              <div className={styles.cardContent}>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
