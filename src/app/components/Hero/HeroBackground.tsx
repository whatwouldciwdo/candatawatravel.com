import Image from "next/image";
import styles from "../../page.module.css";

export default function HeroBackground() {
  return (
    <div className={styles.backgroundWrapper}>
      <div className={styles.leftAccentBar}>
        <div className={styles.bgBlock1}></div>
        <div className={styles.bgBlock2}></div>
        <div className={styles.bgBlock3}></div>
        <div className={styles.bgBlock4}></div>
      </div>
      <div className={styles.rightImageArea}>
        <Image
          src="/images/hero_background.png"
          alt="Premium Sailboat in Indonesia"
          fill
          priority
          style={{ objectFit: "cover" }}
        />
      </div>
    </div>
  );
}
