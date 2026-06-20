import HeroBackground    from "./components/Hero/HeroBackground";
import Header            from "./components/Header/Header";
import AdventureBanner   from "./components/sections/AdventureBanner";
import GalleryCarousel   from "./components/sections/GalleryCarousel";
import MapSection        from "./components/sections/MapSection";
import DarkGallery       from "./components/sections/DarkGallery";
import SummerSection     from "./components/sections/SummerSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import NewsletterSection from "./components/sections/NewsletterSection";
import Footer            from "./components/Footer/Footer";
import StickyButtons     from "./components/StickyButtons";
import styles            from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.pageContainer}>
      
      <HeroBackground />

      
      <Header />

      
      <main className={styles.scrollContent}>
        <div className={styles.heroSpacer}></div>
        <AdventureBanner />
        <GalleryCarousel />
        <MapSection />
        <DarkGallery />
        <SummerSection />
        <ExperienceSection />
        <NewsletterSection />
        <Footer />
      </main>

      
      <StickyButtons />
    </div>
  );
}
