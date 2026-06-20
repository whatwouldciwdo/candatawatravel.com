"use client";

import { useRef } from "react";
import GalleryCard from "../GalleryCard/GalleryCard";
import styles from "../../page.module.css";

const lightCards = [
  {
    src: "/images/uluwatu_sunset.png",
    alt: "Uluwatu Sunset Temple",
    title: "Uluwatu Sunset Temple",
    location: "Pecatu, South Kuta, Bali",
    hours: "Every day: 09:00 – 19:00",
  },
  {
    src: "/images/jogja_culture.png",
    alt: "Jogja Heritage Art",
    title: "Jogja Heritage Art",
    location: "Malioboro Street, Yogyakarta",
    hours: "Mon–Sat: 10:00 – 18:00",
  },
  {
    src: "/images/kelingking_cliff.png",
    alt: "Kelingking Cliff Nusa Penida",
    title: "Kelingking Cliff",
    location: "Nusa Penida, Bali",
    hours: "Every day: 24 Hours Open",
  },
  {
    src: "/images/phinisi_deck.png",
    alt: "Raja Ampat Yachting",
    title: "Raja Ampat Sailing",
    location: "Waisai, Raja Ampat",
    hours: "Custom Yacht Charters",
  },
];

export default function GalleryCarousel() {
  const carouselTrackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "left" | "right") => {
    if (carouselTrackRef.current) {
      carouselTrackRef.current.scrollBy({
        left: direction === "left" ? -350 : 350,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className={styles.gallerySection}>
      <div className={styles.galleryInner}>
        <div className={styles.galleryHeader}>
          <div className={styles.galleryHeaderLeft}>
            <h2>More than a journey</h2>
          </div>
          <div className={styles.galleryHeaderRight}>
            <p>
              There are many reasons to travel with Candatawa. Here are some of
              our guest-favorite experiences.
            </p>
          </div>
        </div>

        <div className={styles.carouselContainer}>
          <div className={styles.carouselTrack} ref={carouselTrackRef}>
            {lightCards.map((card, idx) => (
              <GalleryCard key={idx} {...card} />
            ))}
          </div>
        </div>

        
        <div className={styles.carouselFooter}>
          <div className={styles.carouselIndicators}>
            <span className={`${styles.dot} ${styles.dotActive}`}></span>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
          </div>
          <div className={styles.carouselNavigation}>
            <button
              className={styles.carouselNavBtn}
              onClick={() => scrollTrack("left")}
              aria-label="Previous slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              className={styles.carouselNavBtn}
              onClick={() => scrollTrack("right")}
              aria-label="Next slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <button
              className={styles.backToTopBtn}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll to top"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
