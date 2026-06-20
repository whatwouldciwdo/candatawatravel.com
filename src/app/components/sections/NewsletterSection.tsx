"use client";

import styles from "../../page.module.css";

export default function NewsletterSection() {
  return (
    <section className={styles.newsletterSection}>
      <div className={styles.newsletterInner}>
        <div className={styles.newsletterLeft}>
          <h2>Subscribe to our newsletter</h2>
        </div>
        <div className={styles.newsletterRight}>
          <form
            className={styles.newsletterForm}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className={styles.newsletterInputGroup}>
              <input
                type="email"
                placeholder="Email address"
                required
                className={styles.newsletterInput}
              />
              <button type="submit" className={styles.newsletterSubmitBtn}>
                Subscribe
              </button>
            </div>
            <label className={styles.newsletterConsent}>
              <input
                type="checkbox"
                required
                className={styles.newsletterCheckbox}
              />
              <span>
                I agree to{" "}
                <a href="#terms" className={styles.termsLink}>
                  Terms and Services
                </a>
              </span>
            </label>
          </form>
        </div>
      </div>
    </section>
  );
}
