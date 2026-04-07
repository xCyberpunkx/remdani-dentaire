import styles from "./Equipment.module.css";

const equipments = [
  {
    id: 1,
    title: "Radiographie digitale 3D",
    desc: "Notre cabinet est équipé de capteurs de pointe offrant un diagnostic extrêmement précis avec 90% d'irradiation en moins qu'une radiographie conventionnelle. Vos résultats sont instantanés et traités numériquement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.svgIcon}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
    isLarge: true,
  },
  {
    id: 2,
    title: "Stérilisation de Classe B",
    desc: "Nous appliquons des protocoles d'hygiène stricts. Notre salle de stérilisation dédiée utilise des autoclaves de dernière génération pour une sécurité absolue.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.svgIcon}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    isLarge: false,
  },
  {
    id: 3,
    title: "Salles de soins ergonomiques",
    desc: "Installées avec des fauteuils haut de gamme et des écrans de relaxation pour garantir votre confort optimal tout au long de l'intervention.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.svgIcon}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V10.5m0 0V7.5C6 6.67157 6.67157 6 7.5 6H16.5C17.3284 6 18 6.67157 18 7.5V10.5m-12 0H18m-12 0v3c0 .82843.67157 1.5 1.5 1.5H16.5c.8284 0 1.5-.67157 1.5-1.5v-3H6zm0 4.5h12M9 21h6" />
      </svg>
    ),
    isLarge: false,
  }
];

export default function Equipment() {
  return (
    <section className={styles.equipmentSection}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.badge}>Plateau Technique</span>
          <h2>L'innovation au service de votre santé</h2>
          <p className={styles.lead}>
            Nous investissons continuellement dans les dernières technologies médicales 
            pour vous offrir des soins plus rapides, moins invasifs et parfaitement prédictibles.
          </p>
        </div>
        
        <div className={styles.bentoGrid}>
          {equipments.map((item) => (
            <div key={item.id} className={`${styles.card} ${item.isLarge ? styles.largeCard : ''}`}>
              <div className={styles.iconWrapper}>
                {item.icon}
              </div>
              <div className={styles.cardContent}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              {/* Decorative element for depth */}
              <div className={styles.glowEffect}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
