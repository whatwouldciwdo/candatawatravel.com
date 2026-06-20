"use client";

import Image from "next/image";
import styles from "./whoweare.module.css";

export default function WhoWeAreClient() {
  return (
    <div style={{ width: "100%" }}>
      
      <div className={styles.heroSection}>
        <div className={styles.heroContentCard}>
          <div className={styles.breadcrumbs}>
            <a href="/">Home</a>
            <span className={styles.breadcrumbsSeparator}>•</span>
            <a href="/about-candatawa-travel">All categories</a>
            <span className={styles.breadcrumbsSeparator}>•</span>
            <a href="/about-candatawa-travel">About Candatawa Travel</a>
            <span className={styles.breadcrumbsSeparator}>•</span>
            <span>Who we are?</span>
          </div>
          <h1>Who we are?</h1>
          <p>
            Candatawa Travel is the country&apos;s tourism board in charge of
            promoting inbound and domestic tourism.
          </p>
        </div>
        <div className={styles.heroImageArea}>
          <Image
            src="/images/who_we_are.png"
            alt="Who we are"
            fill
            priority
            className={styles.heroImage}
          />
        </div>
      </div>

      
      <section className={styles.contentSection}>
        <div className={styles.textBlock}>
          <p>
            We&apos;re here to ensure smooth experiences for travelers, help tourism
            businesses develop next-level products, and create new ways of
            experiencing Indonesia.
          </p>
          <p>
            Reporting to the country&apos;s Ministry of Tourism and Creative Economy,
            we bring together the country&apos;s tourism community and work closely
            with the travel industry across our target markets.
          </p>
          <p>
            Our competencies span Tourism, Business Development, Business Insights,
            Product Development, Marketing and PR. As flagbearers of the
            &ldquo;Co-Create Experiences&rdquo; brand, we aim to showcase the
            country to a wide range of audiences and partners all over the world.
          </p>
        </div>

        <div className={styles.detailsBlock}>
          <h3>Details</h3>
          <div className={styles.detailsList}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Name:</span>
              <span className={styles.detailValue}>Candatawa Travel, Ltd.</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Address:</span>
              <span className={styles.detailValue}>
                Jl. Malioboro No. 45, Yogyakarta 55271, Indonesia
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Legal entity code:</span>
              <span className={styles.detailValue}>304971997</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Account number:</span>
              <span className={styles.detailValue}>ID807300010157220484</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Bank:</span>
              <span className={styles.detailValue}>Bank Central Asia (BCA)</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Bank SWIFT code:</span>
              <span className={styles.detailValue}>CENAIDJA</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
