"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";

const faqs = [
  {
    question: "À quelle fréquence dois-je consulter un dentiste ?",
    answer: "Il est recommandé de faire un contrôle et un détartrage tous les 6 mois pour prévenir les caries et maladies des gencives."
  },
  {
    question: "Que faire en cas d'urgence dentaire ?",
    answer: "Contactez-nous immédiatement. Nous gardons des créneaux horaires dédiés chaque jour pour traiter les urgences (douleur intense, dent cassée, etc.)."
  },
  {
    question: "Le blanchiment dentaire est-il sûr ?",
    answer: "Oui, lorsqu'il est réalisé par un professionnel. Nous utilisons des produits de haute qualité qui protègent l'émail tout en offrant un résultat éclatant."
  },
  {
    question: "Quelle est la durée de vie d'un implant dentaire ?",
    answer: "Avec une bonne hygiène bucco-dentaire et des visites régulières, un implant peut durer toute la vie. C'est la solution la plus durable pour remplacer une dent."
  },
  {
    question: "Quels sont les moyens de paiement acceptés ?",
    answer: "Nous acceptons les paiements en espèces, par carte bancaire, ainsi que certaines facilités de paiement pour les traitements importants. N'hésitez pas à en discuter avec notre équipe."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={styles.faqSection}>
      <div className={`container ${styles.faqContainer}`}>
        <div className={styles.header}>
          <h2>Questions Fréquentes</h2>
          <p>Tout ce que vous devez savoir avant votre visite.</p>
        </div>
        
        <div className={styles.accordion}>
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`${styles.item} ${openIndex === index ? styles.active : ""}`}
            >
              <button 
                className={styles.question} 
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                <span className={styles.icon}>{openIndex === index ? "−" : "+"}</span>
              </button>
              <div 
                className={styles.answerWrapper}
                style={{ maxHeight: openIndex === index ? "200px" : "0" }}
              >
                <div className={styles.answer}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
