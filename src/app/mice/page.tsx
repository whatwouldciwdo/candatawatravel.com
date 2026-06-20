import type { Metadata } from "next";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import StickyButtons from "../components/StickyButtons";
import MiceClient from "./MiceClient";
import styles from "./mice.module.css";

export const metadata: Metadata = {
  title: "MICE Guide | Candatawa Travel | Premium Indonesian Events & Venues",
  description: "Explore world-class meetings, incentives, conferences, and exhibitions in Indonesia. Plan premium events in Yogyakarta, Bali, Lombok, and Bandung with Candatawa Travel.",
};

export default function MicePage() {
  return (
    <div className={styles.pageContainer}>
      
      <Header showHero={false} />

      <main className={styles.scrollContent}>
        <div className={styles.heroSpacer}></div>
        <MiceClient />
        <Footer />
      </main>

      <StickyButtons />
    </div>
  );
}
