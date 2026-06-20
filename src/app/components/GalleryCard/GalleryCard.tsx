"use client";

import Image from "next/image";
import styles from "../../page.module.css";

interface GalleryCardProps {
  src: string;
  alt: string;
  title: string;
  location: string;
  hours: string;
}

export default function GalleryCard({
  src,
  alt,
  title,
  location,
  hours,
}: GalleryCardProps) {
  return (
    <div className={styles.galleryCard}>
      <div className={styles.cardImageWrapper}>
        <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} />
      </div>
      <div className={styles.cardOverlay}>
        <h4 className={styles.cardTitle}>{title}</h4>
        <div className={styles.cardDetails}>
          <div className={styles.detailRow}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{location}</span>
          </div>
          <div className={styles.detailRow}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>{hours}</span>
          </div>
          <div className={styles.cardActionRow}>
            <div className={styles.actionLeft}>
              <button className={styles.heartBtn} aria-label="Add to wishlist">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <button className={styles.infoBtnSmall} aria-label="More info">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
              </button>
            </div>
            <button className={styles.arrowCircleBtn} aria-label="View details">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
