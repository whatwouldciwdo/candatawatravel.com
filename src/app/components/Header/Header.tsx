"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Globe, ChevronDown, Search, Accessibility, Heart,
  User, Menu, X, ArrowRight,
} from "lucide-react";
import { dropdownData, type DropdownKey } from "./dropdownData";
import styles from "../../page.module.css";

export default function Header({ showHero = true }: { showHero?: boolean }) {
  const [isScrolled, setIsScrolled]             = useState(false);
  const [showTopBar, setShowTopBar]             = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen]     = useState(false);
  const [activeDropdown, setActiveDropdown]     = useState<DropdownKey | null>(null);
  const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState<DropdownKey | null>(null);

  const lastScrollYRef = useRef(0);
  const headerRef      = useRef<HTMLDivElement>(null);

  const toggleDropdown     = (menu: DropdownKey) =>
    setActiveDropdown((prev) => (prev === menu ? null : menu));
  const toggleMobileSubMenu = (menu: DropdownKey) =>
    setMobileSubMenuOpen((prev) => (prev === menu ? null : menu));

  useEffect(() => {
    const handleScroll = () => {
      const y        = window.scrollY || document.documentElement.scrollTop;
      const lastY    = lastScrollYRef.current;

      setIsScrolled(y > 40);
      setMobileMenuOpen(false);
      setActiveDropdown(null);

      if (y <= 50)       setShowTopBar(true);
      else if (y > lastY) setShowTopBar(false);
      else                setShowTopBar(true);

      lastScrollYRef.current = y;
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={headerRef}
      className={`${styles.contentWrapper} ${isScrolled ? styles.scrolledContainer : ""}`}
      style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)" }}
    >
      <header
        className={`${styles.headerCard} ${isScrolled ? styles.scrolled : ""} ${
          !showTopBar ? styles.hideTopBar : ""
        }`}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        {/* Top Utility Bar */}
        <div className={styles.topUtility}>
          <div className={styles.topLeftLinks}>
            <a href="#trade">Travel trade</a>
            <a href="#media">Media</a>
            <a href="/mice">Mice</a>
          </div>
          <div className={styles.topRightUtilities}>
            <div className={styles.socialIcons}>
              <a href="#fb" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#ig" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#in" aria-label="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#yt" aria-label="YouTube">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>
            <div className={styles.divider}></div>
            <a href="#login" className={styles.loginButton}>
              <User size={15} />
              <span>Log in</span>
            </a>
            <div className={styles.divider}></div>
            <button className={styles.langSelector}>
              <Globe size={15} />
              <span>EN</span>
              <ChevronDown size={12} />
            </button>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className={styles.mainNav}>
          {/* Logo */}
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <Image src="/logos/logo-cndtw.svg" alt="Candatawa Logo" width={38} height={32} priority />
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoTitle}>Candatawa</span>
              <span className={styles.logoSubtitle}>Travel</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className={styles.navLinks}>
            {(["why", "where", "what", "about"] as DropdownKey[]).map((key) => {
              const labels: Record<DropdownKey, string> = {
                why:   "Why Candatawa",
                where: "Where to visit?",
                what:  "What to do?",
                about: "About Candatawa Travel",
              };
              
              const isAbout = key === "about";

              return isAbout ? (
                <a
                  key={key}
                  href="/about-candatawa-travel"
                  className={`${styles.navItem} ${activeDropdown === key ? styles.navItemActive : ""}`}
                  onMouseEnter={() => setActiveDropdown(key)}
                >
                  <span>{labels[key]}</span>
                  <ChevronDown
                    size={14}
                    className={`${styles.chevronIcon} ${activeDropdown === key ? styles.chevronOpen : ""}`}
                  />
                </a>
              ) : (
                <div
                  key={key}
                  className={`${styles.navItem} ${activeDropdown === key ? styles.navItemActive : ""}`}
                  onMouseEnter={() => setActiveDropdown(key)}
                  onClick={() => toggleDropdown(key)}
                >
                  <span>{labels[key]}</span>
                  <ChevronDown
                    size={14}
                    className={`${styles.chevronIcon} ${activeDropdown === key ? styles.chevronOpen : ""}`}
                  />
                </div>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className={styles.navIcons}>
            <a href="/search" className={styles.iconButton} aria-label="Search">
              <Search size={18} />
            </a>
            <button className={styles.iconButton} aria-label="Accessibility">
              <Accessibility size={18} />
            </button>
            <button className={styles.iconButton} aria-label="Wishlist">
              <Heart size={18} />
            </button>
            <button
              className={styles.mobileMenuBtn}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Desktop Dropdown Panel */}
        {activeDropdown && (
          <div className={styles.dropdownPanel}>
            {dropdownData[activeDropdown].map((item, idx) => {
              const Icon = item.icon;
              return (
                <a
                  key={idx}
                  href={item.href}
                  className={styles.dropdownItem}
                  onClick={() => setActiveDropdown(null)}
                >
                  <div className={styles.dropdownItemLeft}>
                    <div className={styles.dropdownIconWrapper}>
                      <Icon size={20} />
                    </div>
                    <span className={styles.dropdownItemTitle}>{item.title}</span>
                  </div>
                  <ArrowRight size={16} className={styles.dropdownItemArrow} />
                </a>
              );
            })}
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={styles.mobileMenuDropdown}>
            <nav className={styles.mobileNavLinks}>
              {(["why", "where", "what", "about"] as DropdownKey[]).map((key) => {
                const labels: Record<DropdownKey, string> = {
                  why:   "Why Candatawa",
                  where: "Where to visit?",
                  what:  "What to do?",
                  about: "About Candatawa Travel",
                };
                return (
                  <div key={key} className={styles.mobileNavItemContainer}>
                    <div
                      className={styles.mobileNavItemHeader}
                      onClick={() => toggleMobileSubMenu(key)}
                    >
                      <span>{labels[key]}</span>
                      <ChevronDown
                        size={16}
                        className={`${styles.mobileChevron} ${
                          mobileSubMenuOpen === key ? styles.mobileChevronOpen : ""
                        }`}
                      />
                    </div>
                    {mobileSubMenuOpen === key && (
                      <div className={styles.mobileSubLinks}>
                        {dropdownData[key].map((item, idx) => (
                          <a
                            key={idx}
                            href={item.href}
                            className={styles.mobileSubNavItem}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.title}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className={styles.mobileMenuDivider}></div>
              <a href="#trade" className={styles.mobileNavItemSub} onClick={() => setMobileMenuOpen(false)}>Travel trade</a>
              <a href="#media" className={styles.mobileNavItemSub} onClick={() => setMobileMenuOpen(false)}>Media</a>
              <a href="/mice"  className={styles.mobileNavItemSub} onClick={() => setMobileMenuOpen(false)}>Mice</a>
              <div className={styles.mobileMenuDivider}></div>
              <a href="#login" className={styles.mobileMenuLoginBtn} onClick={() => setMobileMenuOpen(false)}>
                <User size={16} />
                <span>Log in</span>
              </a>
            </nav>
          </div>
        )}

        {/* Hero Content */}
        {showHero && (
          <div className={styles.heroContainer}>
            <div className={styles.heroInner}>
              <div className={styles.heroLeft}>
                <h1>Candatawa. Co-create Experiences</h1>
              </div>
              <div className={styles.heroRight}>
                <p className={styles.heroText}>
                  Discover new experiences and travel ideas in Indonesia.
                </p>
                <button className={styles.ctaButton}>Discover more</button>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
