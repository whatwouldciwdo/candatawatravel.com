import type { Metadata } from "next";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import StickyButtons from "../../components/StickyButtons";
import WhoWeAreClient from "./WhoWeAreClient";
import styles from "./whoweare.module.css";

export const metadata: Metadata = {
  title: "Who we are? | Candatawa Travel",
  description: "Learn more about our team, goals, and official company details.",
};

export default function WhoWeArePage() {
  return (
    <div className={styles.pageContainer}>
      
      <Header showHero={false} />

      <main className={styles.scrollContent}>
        <div className={styles.heroSpacer}></div>
        <WhoWeAreClient />
        <Footer />
      </main>

      <StickyButtons />
    </div>
  );
}
