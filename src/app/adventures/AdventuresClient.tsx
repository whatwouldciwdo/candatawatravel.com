"use client";

import Image from "next/image";
import {
  Users, Bike, Compass, Mountain, Sparkles, Waves, Target, Zap,
  CheckCircle2, ArrowRight
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import styles from "./adventures.module.css";

export interface Adventure {
  id: string;
  name: string;
  tagline: string;
  description: string;
  benefits: string[];
  icon: LucideIcon;
  images: [string, string, string]; 
}

export const ADVENTURES: Adventure[] = [
  {
    id: "amazing-race",
    name: "Amazing Race",
    tagline: "It’s not about speed — it’s about teamwork",
    description: "Program Amazing Race dari Candatawa Travel bukan sekadar lomba, ini adalah pengalaman teamwork yang epik! Tim akan berlomba menyelesaikan tantangan di setiap check point dengan waktu terbatas, penuh strategi, kekompakan, dan tentu saja tawa!",
    benefits: [
      "Kekompakan tim (team building)",
      "Komunikasi yang efektif",
      "Leadership alami",
      "Fun & bonding antar peserta"
    ],
    icon: Users,
    images: ["/images/amazing_race.png", "/images/jogja_culture.png", "/images/michelin_chefs.png"]
  },
  {
    id: "fun-bike",
    name: "Fun Bike",
    tagline: "Pedal Through Nature and Enjoy the Ride",
    description: "Fun Bike adalah pilihan sempurna bagi Anda yang ingin menikmati petualangan santai di atas sepeda. Mengayuh melintasi jalur pedesaan, perkebunan, atau pesisir yang indah, Anda bisa merasakan kebebasan, udara segar, dan pemandangan memukau dalam suasana yang penuh keceriaan.",
    benefits: [
      "Aktivitas ringan yang menyenangkan dan menyehatkan",
      "Cocok untuk semua usia dan tingkat kebugaran",
      "Menikmati jalur indah sambil bersantai bersama teman dan keluarga"
    ],
    icon: Bike,
    images: ["/images/fun_bike.png", "/images/summer_indonesia.png", "/images/luxury_hotel.png"]
  },
  {
    id: "trekking",
    name: "Trekking",
    tagline: "Explore the Trails and Embrace the Journey",
    description: "Trekking adalah pilihan ideal bagi Anda yang ingin menjelajahi keindahan alam sambil menantang diri. Menapaki jalur-jalur alami, melewati hutan, perbukitan, dan lembah yang memukau, Anda akan merasakan kedekatan dengan alam yang menenangkan sekaligus memacu semangat petualang.",
    benefits: [
      "Menjelajahi jalur alam yang menantang dan menyegarkan",
      "Aktivitas yang menyehatkan tubuh dan menenangkan pikiran",
      "Menikmati pemandangan spektakuler dan keanekaragaman hayati"
    ],
    icon: Compass,
    images: ["/images/kelingking_cliff.png", "/images/lake_toba.png", "/images/toraja_culture.png"]
  },
  {
    id: "jeep-tour",
    name: "Jeep Tour",
    tagline: "Discover Nature’s Beauty in a Classic Ride",
    description: "Jelajahi keindahan alam dengan Jeep Tour kami yang membawa Anda ke destinasi-destinasi tersembunyi dan menantang. Nikmati perjalanan yang nyaman dan penuh petualangan, menjelajah medan berat sambil menikmati pemandangan yang menakjubkan.",
    benefits: [
      "Menjelajahi alam liar dengan kenyamanan dan gaya",
      "Akses ke tempat-tempat indah yang sulit dijangkau",
      "Pengalaman seru dengan kendaraan off-road yang kuat"
    ],
    icon: Mountain,
    images: ["/images/bromo_adventure.png", "/images/komodo_island.png", "/images/uluwatu_sunset.png"]
  },
  {
    id: "vw-tour",
    name: "VW Tour",
    tagline: "VW Tour: Retro Adventure, Modern Thrills",
    description: "Rasakan sensasi berpetualang menggunakan VW Tour kami. Nikmati perjalanan klasik dengan mobil VW yang penuh karakter, sambil menikmati pemandangan alam yang mempesona. Ini adalah cara baru untuk menjelajahi destinasi dengan cara yang retro namun penuh semangat!",
    benefits: [
      "Pengalaman unik dengan mobil VW yang ikonik",
      "Perjalanan santai namun penuh keseruan",
      "Pemandangan alam yang menakjubkan dari dalam mobil klasik"
    ],
    icon: Sparkles,
    images: ["/images/vw_tour.png", "/images/uluwatu_sunset.png", "/images/michelin_dish.png"]
  },
  {
    id: "rafting",
    name: "Rafting",
    tagline: "Conquer the River and Feel the Adrenaline",
    description: "Rafting adalah pilihan sempurna bagi Anda yang mencari sensasi petualangan air. Menyusuri sungai yang penuh arus deras, bekerja sama dengan tim untuk menaklukkan tantangan alam yang seru. Rasakan kehebatan alam yang tidak akan Anda lupakan!",
    benefits: [
      "Menantang arus sungai yang seru dan memacu adrenalin",
      "Aktivitas grup yang mengasah kerjasama dan kekompakan",
      "Pemandangan alam yang luar biasa selama perjalanan"
    ],
    icon: Waves,
    images: ["/images/rafting.png", "/images/bunaken_diving.png", "/images/phinisi_deck.png"]
  },
  {
    id: "paint-ball",
    name: "Paint Ball",
    tagline: "Paint Ball: Aim, Shoot, Win!",
    description: "Rasakan keseruan dan ketegangan dalam Paint Ball, sebuah permainan taktis yang menguji ketangkasan, strategi, dan kerja sama tim. Bersiaplah untuk berlaga di medan pertempuran, menembak dan bertahan demi kemenangan!",
    benefits: [
      "Aktivitas seru yang menguji strategi dan kerjasama",
      "Medan pertempuran yang menantang dan penuh ketegangan",
      "Pengalaman tim yang menyenangkan dan membangun kekompakan"
    ],
    icon: Target,
    images: ["/images/paint_ball.png", "/images/bromo_adventure.png", "/images/kelingking_cliff.png"]
  },
  {
    id: "atv",
    name: "ATV",
    tagline: "Ride the Rugged Terrain in an ATV",
    description: "Siap untuk menaklukkan medan off-road dengan ATV kami? Rasakan sensasi berkendara di jalur penuh tantangan dan rintangan, menjelajahi alam liar dengan kendaraan off-road yang kuat dan siap melibas segala medan.",
    benefits: [
      "Menaklukkan medan berat dengan kendaraan off-road terbaik",
      "Petualangan seru menjelajahi alam terbuka",
      "Kendaraan yang mudah dikendalikan untuk pengalaman maksimal"
    ],
    icon: Zap,
    images: ["/images/atv.png", "/images/komodo_island.png", "/images/bunaken_diving.png"]
  }
];

export default function AdventuresClient() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div style={{ width: "100%" }}>
      
      <div className={styles.heroSection}>
        <div className={styles.heroContentCard}>
          <span className={styles.breadcrumbs}>What to do &gt; Adventure &amp; Sailing</span>
          <h1>Adventure &amp; Sailing</h1>
          <p>
            Adventure and a stay in Indonesia go hand in hand. And what better
            way to facilitate team building, group bonding, or family fun than
            whitewater rafting, quad biking, or retro VW safari tours in nature?
          </p>
          <div className={styles.heroButtons}>
            <button 
              className={styles.discoverBtn}
              onClick={() => scrollToSection("amazing-race")}
            >
              Discover activities
            </button>
          </div>
        </div>
        <div className={styles.heroImageArea}>
          <Image
            src="/images/phinisi_deck.png"
            alt="Sailing phinisi yacht adventure"
            fill
            priority
            className={styles.heroImage}
          />
        </div>
      </div>

      
      <nav className={styles.navSelectionBar}>
        {ADVENTURES.map((adventure) => {
          const Icon = adventure.icon;
          return (
            <div
              key={adventure.id}
              className={styles.quickNavLink}
              onClick={() => scrollToSection(adventure.id)}
            >
              <div className={styles.iconWrapper}>
                <Icon size={20} />
              </div>
              <span>{adventure.name}</span>
            </div>
          );
        })}
      </nav>

      
      <div id="activities">
        {ADVENTURES.map((adventure) => {
          return (
            <section
              key={adventure.id}
              id={adventure.id}
              className={styles.activitySection}
            >
              <div className={styles.activityInner}>
                
                <div className={styles.activityLeft}>
                  <span className={styles.breadcrumbs}>Adventure Trips</span>
                  <h2>{adventure.name}</h2>
                  <p className={styles.tagline}>{adventure.tagline}</p>
                  <p className={styles.description}>{adventure.description}</p>
                  
                  <div className={styles.whyChoose}>
                    <h4>Why Choose {adventure.name}?</h4>
                    <div className={styles.whyChooseList}>
                      {adventure.benefits.map((benefit, idx) => (
                        <div key={idx} className={styles.whyChooseItem}>
                          <CheckCircle2 size={16} className={styles.checkIcon} />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                
                <div className={styles.activityRight}>
                  <div className={styles.collageGrid}>
                    <div className={`${styles.collageImgContainer} ${styles.collageImg1}`}>
                      <Image
                        src={adventure.images[0]}
                        alt={`${adventure.name} main showcase`}
                        fill
                      />
                    </div>
                    <div className={`${styles.collageImgContainer} ${styles.collageImg2}`}>
                      <Image
                        src={adventure.images[1]}
                        alt={`${adventure.name} sub-view`}
                        fill
                      />
                    </div>
                    <div className={`${styles.collageImgContainer} ${styles.collageImg3}`}>
                      <Image
                        src={adventure.images[2]}
                        alt={`${adventure.name} detail view`}
                        fill
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
