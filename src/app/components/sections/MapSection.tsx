"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import IndonesiaMap from "../../IndonesiaMap";
import styles from "../../page.module.css";

const mapPins = [
  { island: "sumatra",    label: "Sumatra",   left: "17%",   top: "42.5%" },
  { island: "kalimantan", label: "Borneo",    left: "41.5%", top: "38.5%" },
  { island: "java",       label: "Java",      left: "41.5%", top: "71.5%" },
  { island: "sulawesi",   label: "Sulawesi",  left: "58.5%", top: "42.5%" },
  { island: "papua",      label: "Papua",     left: "80%",   top: "46%"   },
];

export default function MapSection() {
  const [hoveredIsland, setHoveredIsland] = useState<string | null>(null);

  return (
    <section className={styles.mapSection}>
      <div className={styles.mapInner}>
        <div className={styles.mapLeft}>
          <h2>One archipelago, endless wonders</h2>
          <p>
            With over 17,000 islands spanning across the equator, Indonesia
            offers a breathtaking diversity of landscapes, cultures, and
            adventures. Select your path—whether cruising on a yacht, trekking
            through volcanoes, or diving in pristine reefs—and co-create your
            dream journey.
          </p>
          <button className={styles.mapCtaBtn}>
            <span>Discover Regions</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className={styles.mapRight}>
          <IndonesiaMap
            hoveredIsland={hoveredIsland}
            onHoverIsland={setHoveredIsland}
          />

          
          {mapPins.map(({ island, label, left, top }) => (
            <div
              key={island}
              className={`${styles.mapPin} ${
                hoveredIsland === island ? styles.pinExpanded : ""
              }`}
              style={{ left, top }}
              onMouseEnter={() => setHoveredIsland(island)}
              onMouseLeave={() => setHoveredIsland(null)}
            >
              <span className={styles.mapPinLabel}>{label}</span>
              <span className={styles.mapPinPlus}>+</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
