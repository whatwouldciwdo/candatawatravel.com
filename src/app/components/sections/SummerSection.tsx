import Image from "next/image";
import { Info, ArrowRight } from "lucide-react";
import styles from "../../page.module.css";

export default function SummerSection() {
  return (
    <section className={styles.summerSection}>
      <div className={styles.summerImageWrapper}>
        <Image
          src="/images/summer_indonesia.png"
          alt="Summer in Indonesia beach view"
          fill
          className={styles.summerImage}
        />
        <button className={styles.imageInfoBtn} aria-label="Image information">
          <Info size={16} />
        </button>
      </div>

      <div className={styles.summerCard}>
        <h3>Summer in Indonesia</h3>
        <p>
          Summer is the season of festivals, sun-drenched beaches, and vibrant
          nature in Indonesia. With the arrival of the dry season, the
          archipelago kicks into life. From diving in crystal-clear waters to
          trekking majestic volcanoes under clear blue skies, there is plenty
          of time to explore the multitude of experiences on offer.
        </p>
        <button className={styles.summerCtaBtn}>
          <span>More information</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
