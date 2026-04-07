"use client";

import { useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset after showing success message
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={`container ${styles.contactContainer}`}>
        
        <div className={styles.infoColumn}>
          <span className={styles.badge}>Contact & Accès</span>
          <h2>Prenez soin de votre sourire aujourd'hui</h2>
          <p className={styles.lead}>
            Notre équipe est à votre disposition pour répondre à toutes vos questions ou pour planifier votre prochaine consultation.
          </p>

          <div className={styles.contactCards}>
            <div className={styles.contactCard}>
              <div className={styles.iconBox}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div className={styles.cardDetails}>
                <h4>Notre Clinique</h4>
                <p>123 Rue de la Santé<br />Alger, Algérie</p>
              </div>
            </div>

            <div className={styles.contactCard}>
              <div className={styles.iconBox}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.864-1.051l-3.21-.535a2.25 2.25 0 00-2.56.864l-1.12 1.492m-6.716-4.5l1.492-1.12a2.25 2.25 0 00.864-2.56l-.535-3.21C7.716 2.601 7.266 2.25 6.75 2.25H5.25A2.25 2.25 0 003 4.5c0 1.238.15 2.44.426 3.59m11.574 5.41a14.99 14.99 0 01-5.41-5.41m2.805 13.34c-1.353.414-2.82.414-4.173 0" />
                </svg>
              </div>
              <div className={styles.cardDetails}>
                <h4>Appelez-nous</h4>
                <p>+213 (0) 555 123 456<br />Urgences acceptées</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.formColumn}>
          <div className={styles.formWrapper}>
            <h3>Envoyez-nous un message</h3>
            {isSubmitted ? (
              <div className={styles.successMessage}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h4>Message envoyé avec succès !</h4>
                <p>Notre équipe vous recontactera dans les plus brefs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                  <div className={styles.inputField}>
                    <label htmlFor="nom">Nom complet</label>
                    <input type="text" id="nom" placeholder="Votre nom" required />
                  </div>
                  <div className={styles.inputField}>
                    <label htmlFor="telephone">Téléphone</label>
                    <input type="tel" id="telephone" placeholder="0555 XXXXXX" required />
                  </div>
                </div>

                <div className={styles.inputField}>
                  <label htmlFor="email">Adresse e-mail (optionnel)</label>
                  <input type="email" id="email" placeholder="votre@email.com" />
                </div>

                <div className={styles.inputField}>
                  <label htmlFor="sujet">Sujet de consultation</label>
                  <select id="sujet" required defaultValue="">
                    <option value="" disabled>Sélectionnez un motif</option>
                    <option value="examen">Premier examen / Consultation</option>
                    <option value="urgence">Urgence dentaire</option>
                    <option value="blanchiment">Esthétique & Blanchiment</option>
                    <option value="implant">Implants & Prothèses</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div className={styles.inputField}>
                  <label htmlFor="message">Votre message</label>
                  <textarea id="message" rows={4} placeholder="Comment pouvons-nous vous aider ?" required></textarea>
                </div>

                <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                  {isSubmitting ? "Envoi en cours..." : "Demander un rendez-vous"}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
