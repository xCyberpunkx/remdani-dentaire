import styles from "./Testimonials.module.css";

const reviews = [
  {
    id: 1,
    name: "Amine B.",
    text: "Un service irréprochable ! Le Dr Ramdani et son équipe sont très professionnels. J'avais une peur bleue du dentiste, mais leur douceur m'a mis en confiance.",
    rating: 5
  },
  {
    id: 2,
    name: "Yasmine K.",
    text: "Cabinet très propre et équipement moderne. Résultat parfait pour mon blanchiment dentaire. Je recommande vivement !",
    rating: 5
  },
  {
    id: 3,
    name: "Karim M.",
    text: "Extraction d'une dent de sagesse sans aucune douleur. Le suivi post-opératoire était excellent. Merci à toute l'équipe.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2>Ce que disent nos patients</h2>
          <p>Votre satisfaction est notre plus belle récompense.</p>
        </div>
        
        <div className={styles.grid}>
          {reviews.map((review) => (
            <div key={review.id} className={styles.card}>
              <div className={styles.rating}>
                {"★".repeat(review.rating)}
              </div>
              <p className={styles.text}>"{review.text}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>
                  {review.name.charAt(0)}
                </div>
                <span className={styles.name}>{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
