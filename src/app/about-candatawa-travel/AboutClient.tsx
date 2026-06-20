"use client";

import Image from "next/image";
import { Heart, Info, ArrowRight } from "lucide-react";
import styles from "./about.module.css";

export default function AboutClient() {
  return (
    <div style={{ width: "100%" }}>
      
      <div className={styles.heroSection}>
        <div className={styles.heroContentCard}>
          <div className={styles.breadcrumbs}>
            <a href="/">Home</a>
            <span className={styles.breadcrumbsSeparator}>•</span>
            <a href="/about-candatawa-travel">All categories</a>
            <span className={styles.breadcrumbsSeparator}>•</span>
            <span>About Candatawa Travel</span>
          </div>
          <h1>About Candatawa Travel</h1>
          <p>
            Candatawa Travel is the country&apos;s tourism board in charge of
            promoting inbound and domestic tourism.
          </p>
        </div>
        <div className={styles.heroImageArea}>
          <Image
            src="/images/who_we_are.png"
            alt="Travelers in motion"
            fill
            priority
            className={styles.heroImage}
          />
        </div>
      </div>

      
      <section className={styles.cardsSection}>
        <div className={styles.cardsGrid}>
          
          <a href="/about-candatawa-travel/who-we-are" className={styles.categoryCard}>
            <div className={styles.cardImageWrapper}>
              <Image
                src="/images/who_we_are.png"
                alt="Who we are?"
                fill
                style={{ objectFit: "cover" }}
                className={styles.cardImage}
              />
            </div>
            <div className={styles.yellowLabelBanner}>
              <span className={styles.bannerTitle}>Who we are?</span>
              <div className={styles.bannerActionRow}>
                <div className={styles.actionLeft}>
                  <div className={styles.actionBtnCircle} aria-label="Add to wishlist">
                    <Heart size={15} />
                  </div>
                  <div className={styles.infoIconCircle} aria-label="More info">
                    <Info size={15} />
                  </div>
                </div>
                <div className={styles.arrowCircleBtn}>
                  <ArrowRight size={18} />
                </div>
              </div>
            </div>
          </a>

          
          <a href="#contacts" className={styles.categoryCard}>
            <div className={styles.cardImageWrapper}>
              <Image
                src="/images/contacts_park.png"
                alt="Contacts"
                fill
                style={{ objectFit: "cover" }}
                className={styles.cardImage}
              />
            </div>
            <div className={styles.yellowLabelBanner}>
              <span className={styles.bannerTitle}>Contacts</span>
              <div className={styles.bannerActionRow}>
                <div className={styles.actionLeft}>
                  <div className={styles.actionBtnCircle} aria-label="Add to wishlist">
                    <Heart size={15} />
                  </div>
                  <div className={styles.infoIconCircle} aria-label="More info">
                    <Info size={15} />
                  </div>
                </div>
                <div className={styles.arrowCircleBtn}>
                  <ArrowRight size={18} />
                </div>
              </div>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
