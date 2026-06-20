import type { Metadata } from "next";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import StickyButtons from "../components/StickyButtons";
import SearchClient from "./SearchClient";
import styles from "./search.module.css";

export const metadata: Metadata = {
  title: "Search | Candatawa Travel",
  description: "Search for premium MICE venues and adventure packages in Indonesia with Candatawa Travel.",
};

export default function SearchPage() {
  return (
    <div className={styles.pageContainer}>
      
      <Header showHero={false} />

      <main className={styles.scrollContent}>
        <div className={styles.heroSpacer}></div>
        <SearchClient />
        <Footer />
      </main>

      <StickyButtons />
    </div>
  );
}
