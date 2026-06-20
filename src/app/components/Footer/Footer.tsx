import Image from "next/image";
import styles from "../../page.module.css";

export default function Footer() {
  return (
    <footer id="contacts" className={styles.footer}>
      <div className={styles.footerUpper}>
        
        <div className={styles.footerColInfo}>
          <div className={styles.footerLogo}>
            <Image
              src="/logos/logo-cndtw.svg"
              alt="Candatawa Logo"
              width={40}
              height={34}
              className={styles.footerLogoImg}
            />
            <div className={styles.footerLogoText}>
              <span className={styles.footerLogoTitle}>Candatawa</span>
              <span className={styles.footerLogoSubtitle}>Travel</span>
            </div>
          </div>
          <p className={styles.footerDesc}>
            Canda Tawa Travel membantu kalian memulai dari merencanakan dan
            membuat konsep yang menarik dan kreatif, dengan adanya canda tawa
            program gathering kalian akan menjadi lebih seru dan berkesan.
          </p>
          <p className={styles.footerAddress}>
            EnablerSpace, Jl. Bintaro Raya No.8, Kebayoran Lama, Jakarta
            Selatan, 12240
          </p>
          <div className={styles.footerContactLabel}>Contact Information:</div>
          <p className={styles.footerContactInfo}>
            <strong>Phone:</strong> (+62) 8528-0188-424
            <br />
            <strong>Email:</strong> info@candatawatravel.com
          </p>

          
          <div className={styles.footerSocials}>
            <a href="#fb" className={styles.socialCircle} aria-label="Facebook">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#ig" className={styles.socialCircle} aria-label="Instagram">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a href="#in" className={styles.socialCircle} aria-label="LinkedIn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#yt" className={styles.socialCircle} aria-label="YouTube">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </a>
          </div>
        </div>

        
        <div className={styles.footerCol}>
          <h3>Discover Indonesia</h3>
          <ul>
            <li><a href="#beaches">Exotic Beaches &amp; Coasts</a></li>
            <li><a href="#seasons">Tropical Seasons</a></li>
            <li><a href="#culture">Culture &amp; Heritage</a></li>
            <li><a href="#ideas">Custom Travel Ideas</a></li>
            <li><a href="#facts">Fascinating Facts</a></li>
          </ul>
        </div>

        
        <div className={styles.footerCol}>
          <h3>Where to visit?</h3>
          <ul>
            <li><a href="#destinations">Destinations</a></li>
            <li><a href="#islands">Islands</a></li>
            <li><a href="#parks">National Parks</a></li>
            <li><a href="#hidden">Hidden Gems</a></li>
            <li><a href="#highlights">Seasonal Highlights</a></li>
          </ul>
        </div>

        
        <div className={styles.footerCol}>
          <h3>What to do?</h3>
          <ul>
            <li><a href="#history">History, Culture &amp; Art</a></li>
            <li><a href="#adventure">Adventures &amp; Eco-Tourism</a></li>
            <li><a href="#wellness">Wellness &amp; Spa</a></li>
            <li><a href="#culinary">Culinary Experiences</a></li>
            <li><a href="#taste">What to Taste</a></li>
            <li><a href="#deals">Special Cruise Deals</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.footerDivider}></div>

      <div className={styles.footerLower}>
        
        <div className={styles.footerBadgesBlock}>
          <div className={styles.badgePesona}>
            <Image
              src="/logos/Logo_Pesona_Indonesia_(Kementerian_Pariwisata).png"
              alt="Pesona Indonesia"
              width={140}
              height={40}
              style={{ objectFit: "contain" }}
            />
          </div>

          <div className={styles.badgeCocreate}>
            <div className={styles.badgeCocreateTop}>Candatawa</div>
            <div className={styles.badgeCocreateBottom}>
              <span>Co-create</span>
              <span className={styles.badgePlus}>+</span>
            </div>
          </div>

          <div className={styles.badgeFamily}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>FAMILY FOR ALL</span>
          </div>
        </div>

        
        <div className={styles.footerUtilityLinks}>
          <div className={styles.utilityRow}>
            <a href="#admin">Administrative Information</a>
            <a href="#legal">Legal Information</a>
            <a href="#data">Data Protection</a>
            <a href="#activity">Areas of Activity</a>
            <a href="#whistle">Whistleblower Protection</a>
            <a href="#corruption">Corruption Prevention</a>
            <a href="#services">Services</a>
            <a href="#open-data">Open Data</a>
            <a href="#consultation">Public Consultation</a>
          </div>
          <div className={styles.utilityRow}>
            <a href="#ai">AI Assistant</a>
            <a href="#sitemap">Sitemap</a>
            <a href="#faq">FAQ</a>
            <a href="#contact-form">Contact Form</a>
            <a href="#publications">Publications</a>
            <a href="#contacts">Contacts</a>
            <a href="#newsletter">Newsletter</a>
            <a href="#privacy">Privacy Policy</a>
          </div>
        </div>
      </div>

      <div className={styles.footerCopyrightRow}>
        <span>All rights reserved &copy; PT Candatawa Wisata Nusantara</span>
      </div>
    </footer>
  );
}
