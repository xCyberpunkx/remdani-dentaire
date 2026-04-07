import styles from "./Services.module.css";

const services = [
  { 
    id: 1, 
    title: "Examen & Diagnostic", 
    desc: "Bilan complet avec imagerie pour prévenir et identifier rapidement les problèmes dentaires.", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  { 
    id: 2, 
    title: "Soins généraux", 
    desc: "Traitement minutieux des caries et détartrage pour une santé bucco-dentaire optimale.", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2.25m0 0v2.25m0-2.25h2.25m-2.25 0H9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ) 
  },
  { 
    id: 3, 
    title: "Dentisterie esthétique", 
    desc: "Blanchiment professionnel et facettes sur-mesure pour un sourire éclatant de naturel.", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09l2.846.813-.813 2.846a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ) 
  },
  { 
    id: 4, 
    title: "Orthodontie", 
    desc: "Réalignement dentaire discret avec des gouttières invisibles ou appareils modernes.", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ) 
  },
  { 
    id: 5, 
    title: "Implants dentaires", 
    desc: "Solutions de remplacement fixes, esthétiques et durables pour retrouver votre dentition.", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v13.5m0 0l-3-3m3 3l3-3m-9 4.5h12" />
      </svg>
    ) 
  },
  { 
    id: 6, 
    title: "Prothèses dentaires", 
    desc: "Couronnes et bridges en céramique haute qualité, conçus pour s'intégrer parfaitement.", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 8.25V6a2.25 2.25 0 00-2.25-2.25H9.75A2.25 2.25 0 007.5 6v2.25m8 0h3c.828 0 1.5.672 1.5 1.5v11c0 .828-.672 1.5-1.5 1.5h-13c-.828 0-1.5-.672-1.5-1.5v-11c0-.828.672-1.5 1.5-1.5h3m8 0V11m-8-2.75V11" />
      </svg>
    ) 
  },
  { 
    id: 7, 
    title: "Chirurgie buccale", 
    desc: "Interventions complexes (dents de sagesse, greffes) réalisées avec tact et sécurité.", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25M9 16.5v.75m3-3v3M15 12v5.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ) 
  },
  { 
    id: 8, 
    title: "Dentisterie pédiatrique", 
    desc: "Une approche ludique et rassurante adaptée aux enfants pour des dents fortes dès le plus jeune âge.", 
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ) 
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.servicesSection}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.badge}>Nos Spécialités</span>
          <h2>Soins Dentaires Intégrales</h2>
          <p className={styles.lead}>
            Une maîtrise parfaite de l'ensemble des disciplines dentaires pour 
            répondre à tous vos besoins au sein d'un seul et même établissement.
          </p>
        </div>
        
        <div className={styles.grid}>
          {services.map((service) => (
            <div key={service.id} className={styles.serviceCard}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>
                  {service.icon}
                </div>
                <div className={styles.arrowIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </div>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
