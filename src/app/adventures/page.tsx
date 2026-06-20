import type { Metadata } from "next";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import StickyButtons from "../components/StickyButtons";
import AdventuresClient from "./AdventuresClient";
import styles from "./adventures.module.css";

export const metadata: Metadata = {
  title: "Adventure & Sailing | Candatawa Travel | Premium Indonesian Trips",
  description: "Explore world-class team-building adventures in Indonesia. Book rafting, trekking, off-road ATV, retro VW tours, and amazing races with Candatawa Travel.",
};

export default function AdventuresPage() {
  return (
    <div className={styles.pageContainer}>
      
      <Header showHero={false} />

      <main className={styles.scrollContent}>
        <div className={styles.heroSpacer}></div>
        <AdventuresClient />
        <Footer />
      </main>

      <StickyButtons />
    </div>
  );
}
