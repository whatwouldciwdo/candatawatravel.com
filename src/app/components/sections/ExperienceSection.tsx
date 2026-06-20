import Image from "next/image";
import styles from "../../page.module.css";

const articles = [
  {
    src: "/images/michelin_dish.png",
    alt: "MICHELIN Guide Indonesia unveil",
    date: "june 05,2026",
    title:
      "Third edition of the MICHELIN Guide Indonesia unveiled: 44 restaurants make the list",
  },
  {
    src: "/images/michelin_chefs.png",
    alt: "Jakarta Michelin restaurant",
    date: "june 03,2026",
    title:
      `Inspired by idyllic Indonesian summers, a Jakarta restaurant earns \u201CMichelin\u201D recognition`,
  },
  {
    src: "/images/luxury_hotel.png",
    alt: "Indonesian Hotels Falstaff Guide",
    date: "june 03,2026",
    title:
      `Prestigious \u201CFalstaff\u201D Guide Rates Indonesian Hotels for the First Time: Nearly 60 Places Included in the Recommendations List`,
  },
];

export default function ExperienceSection() {
  return (
    <section className={styles.experienceSection}>
      <div className={styles.experienceInner}>
        <div className={styles.experienceHeader}>
          <div className={styles.experienceHeaderLeft}>
            <h2>Travel experiences</h2>
          </div>
          <div className={styles.experienceHeaderRight}>
            <p>
              From travel requirements to tips and tricks to get the most out
              of your trip to Indonesia
            </p>
            <button className={styles.experienceCtaBtn}>
              More about trips in Indonesia
            </button>
          </div>
        </div>

        <div className={styles.experienceGrid}>
          {articles.map((article, idx) => (
            <div key={idx} className={styles.experienceCard}>
              <div className={styles.experienceImageWrapper}>
                <Image
                  src={article.src}
                  alt={article.alt}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 990px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className={styles.experienceCardDate}>{article.date}</div>
              <h3 className={styles.experienceCardTitle}>{article.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
