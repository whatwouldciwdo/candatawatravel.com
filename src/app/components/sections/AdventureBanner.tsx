import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "../../page.module.css";

export default function AdventureBanner() {
  return (
    <div className={styles.bromoSectionWrapper}>
      <section className={styles.section}>
        <div className={styles.adventureBanner}>
          <div className={styles.bannerImageWrapper}>
            <Image
              src="/images/bromo_adventure.png"
              alt="Mount Bromo night adventure"
              fill
              style={{ objectFit: "cover" }}
              className={styles.bannerImage}
            />
            <div className={styles.bannerOverlay}></div>
          </div>

          <div className={styles.bannerContent}>
            <div className={styles.bannerBadges}>
              <span className={styles.bannerTag}>Adventure</span>
              <span className={styles.bannerTag}>Night Tour</span>
            </div>

            <div className={styles.bannerTextContainer}>
              <div className={styles.bannerTextLeft}>
                <h2>Embrace the Golden Hour</h2>
                <p>
                  Experience Mount Bromo&apos;s active volcanic landscape and
                  starry night skies.
                </p>
              </div>
              <div className={styles.bannerTextRight}>
                <button
                  className={styles.bannerCircleBtn}
                  aria-label="Explore adventure"
                >
                  <ArrowRight size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
