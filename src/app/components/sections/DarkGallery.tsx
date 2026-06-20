"use client";

import { useRef } from "react";
import GalleryCard from "../GalleryCard/GalleryCard";
import styles from "../../page.module.css";

const darkCards = [
  {
    src: "/images/komodo_island.png",
    alt: "Komodo Island",
    title: "Komodo Dragon Safari",
    location: "Komodo National Park, NTT",
    hours: "Best time: Sunrise hike at Padar",
  },
  {
    src: "/images/lake_toba.png",
    alt: "Lake Toba Batak house",
    title: "Lake Toba Culture",
    location: "Samosir Island, North Sumatra",
    hours: "Batak heritage & boat tours",
  },
  {
    src: "/images/toraja_culture.png",
    alt: "Tanah Toraja Tongkonan",
    title: "Toraja Villages",
    location: "Rantepao, South Sulawesi",
    hours: "Tongkonan houses & culture",
  },
  {
    src: "/images/bunaken_diving.png",
    alt: "Bunaken underwater",
    title: "Bunaken Reef Diving",
    location: "Manado, North Sulawesi",
    hours: "Pristine reefs & sea turtles",
  },
];

export default function DarkGallery() {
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
    <section className={styles.darkGallerySection}>
      <div className={styles.galleryInner}>
        <div className={styles.darkGalleryHeader}>
          <div className={styles.darkGalleryHeaderLeft}>
            <h2>Your own Indonesia</h2>
          </div>
          <div className={styles.darkGalleryHeaderRight}>
            <p>
              From vibrant cities filled with historical heritage to peaceful
              tropical nature – Indonesia has something for everyone.
            </p>
          </div>
        </div>

        <div className={styles.carouselContainer}>
          <div className={styles.carouselTrack} ref={carouselTrackRef}>
            {darkCards.map((card, idx) => (
              <GalleryCard key={idx} {...card} />
            ))}
          </div>
        </div>

        
        <div className={styles.carouselFooter}>
          <div className={styles.carouselIndicators}>
            <span className={`${styles.darkDot} ${styles.darkDotActive}`}></span>
            <span className={styles.darkDot}></span>
            <span className={styles.darkDot}></span>
            <span className={styles.darkDot}></span>
          </div>
          <div className={styles.carouselNavigation}>
            <button
              className={styles.darkCarouselNavBtn}
              onClick={() => scrollTrack("left")}
              aria-label="Previous slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              className={styles.darkCarouselNavBtn}
              onClick={() => scrollTrack("right")}
              aria-label="Next slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <button
              className={styles.darkBackToTopBtn}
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
