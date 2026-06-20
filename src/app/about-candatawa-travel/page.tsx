import type { Metadata } from "next";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import StickyButtons from "../components/StickyButtons";
import AboutClient from "./AboutClient";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Candatawa Travel | Premium Indonesian Travel Agency",
  description: "Candatawa Travel is dedicated to co-creating premium travel and MICE experiences across Indonesia. Explore our team and contacts.",
};

export default function AboutTravelPage() {
  return (
    <div className={styles.pageContainer}>
      
      <Header showHero={false} />

      <main className={styles.scrollContent}>
        <div className={styles.heroSpacer}></div>
        <AboutClient />
        <Footer />
      </main>

      <StickyButtons />
    </div>
  );
}
