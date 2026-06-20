"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  MapPin, Users, Building, ArrowRight, Search, X, ChevronDown
} from "lucide-react";
import IndonesiaMap from "../IndonesiaMap";
import styles from "./mice.module.css";


export interface Venue {
  id: string;
  name: string;
  city: "Yogyakarta" | "Bali" | "Lombok" | "Bandung";
  capacity: number;
  type: "Hotel & Resort" | "Convention Center" | "Unique Venues";
  image: string;
}

export const VENUES: Venue[] = [
  {
    id: "v1",
    name: "The Trans Luxury Convention Center",
    city: "Bandung",
    capacity: 4000,
    type: "Convention Center",
    image: "/images/luxury_hotel.png"
  },
  {
    id: "v2",
    name: "Bali International Convention Centre (BICC)",
    city: "Bali",
    capacity: 2000,
    type: "Convention Center",
    image: "/images/hero_background.png"
  },
  {
    id: "v3",
    name: "The Royal Ambarrukmo Grand Ballroom",
    city: "Yogyakarta",
    capacity: 1500,
    type: "Convention Center",
    image: "/images/jogja_culture.png"
  },
  {
    id: "v4",
    name: "Apurva Kempinski Candi Ballroom",
    city: "Bali",
    capacity: 800,
    type: "Hotel & Resort",
    image: "/images/kelingking_cliff.png"
  },
  {
    id: "v5",
    name: "Padma Hotel Forest Pavilion",
    city: "Bandung",
    capacity: 300,
    type: "Hotel & Resort",
    image: "/images/bromo_adventure.png"
  },
  {
    id: "v6",
    name: "Uluwatu Cliff Edge Venue",
    city: "Bali",
    capacity: 200,
    type: "Unique Venues",
    image: "/images/uluwatu_sunset.png"
  },
  {
    id: "v7",
    name: "The Oberoi Beach Resort Pavilion",
    city: "Lombok",
    capacity: 120,
    type: "Hotel & Resort",
    image: "/images/summer_indonesia.png"
  },
  {
    id: "v8",
    name: "Mandalika Beachfront Arena",
    city: "Lombok",
    capacity: 1500,
    type: "Unique Venues",
    image: "/images/phinisi_deck.png"
  },
  {
    id: "v9",
    name: "Alila Villas Borobudur Pavilion",
    city: "Yogyakarta",
    capacity: 150,
    type: "Hotel & Resort",
    image: "/images/luxury_hotel.png"
  }
];


const MAP_PINS = [
  { city: "Bandung",    left: "35.5%", top: "72.5%" },
  { city: "Yogyakarta", left: "41.0%", top: "74.5%" },
  { city: "Bali",       left: "47.5%", top: "76.0%" },
  { city: "Lombok",     left: "50.5%", top: "76.5%" }
];

const formatCapacity = (num: number) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export default function MiceClient() {
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedCapacity, setSelectedCapacity] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);

  
  const [openDropdown, setOpenDropdown] = useState<"city" | "capacity" | "type" | null>(null);

  
  const cityDropdownRef = useRef<HTMLDivElement>(null);
  const capacityDropdownRef = useRef<HTMLDivElement>(null);
  const typeDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        cityDropdownRef.current && !cityDropdownRef.current.contains(target) &&
        capacityDropdownRef.current && !capacityDropdownRef.current.contains(target) &&
        typeDropdownRef.current && !typeDropdownRef.current.contains(target)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (menu: "city" | "capacity" | "type") => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  const handleSelectCity = (val: string) => {
    setSelectedCity(val);
    setOpenDropdown(null);
  };

  const handleSelectCapacity = (val: string) => {
    setSelectedCapacity(val);
    setOpenDropdown(null);
  };

  const handleSelectType = (val: string) => {
    setSelectedType(val);
    setOpenDropdown(null);
  };

  const getCityLabel = () => selectedCity || "City (Town)";
  
  const getCapacityLabel = () => {
    if (selectedCapacity === "small") return "Small (< 150 pax)";
    if (selectedCapacity === "medium") return "Medium (150 - 800 pax)";
    if (selectedCapacity === "large") return "Large (> 800 pax)";
    return "Capacity";
  };

  const getTypeLabel = () => selectedType || "Venue type";

  
  const filteredVenues = VENUES.filter(venue => {
    
    if (selectedCity && venue.city !== selectedCity) return false;
    
    
    if (selectedType && venue.type !== selectedType) return false;

    
    if (selectedCapacity) {
      if (selectedCapacity === "small" && venue.capacity >= 150) return false;
      if (selectedCapacity === "medium" && (venue.capacity < 150 || venue.capacity > 800)) return false;
      if (selectedCapacity === "large" && venue.capacity <= 800) return false;
    }

    return true;
  });

  const clearFilters = () => {
    setSelectedCity("");
    setSelectedCapacity("");
    setSelectedType("");
    setOpenDropdown(null);
  };

  const handlePinClick = (city: string) => {
    setSelectedCity(prev => prev === city ? "" : city);
  };

  return (
    <div style={{ width: "100%" }}>
      
      <div className={styles.heroSection}>
        <div className={styles.heroContentCard}>
          <h1>Indonesia: Meetings guide</h1>
          <p>
            Indonesia is an easily accessible destination with modern and
            well-equipped exhibition and conference centres, a variety of
            unique venues and primary focus on customer needs. You are always
            welcome in Indonesia!
          </p>
          <div className={styles.heroButtons}>
            <button 
              className={styles.learnMoreBtn}
              onClick={() => {
                const target = document.getElementById("showcase");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Learn more
            </button>
            <button 
              className={styles.exploreMapBtn}
              onClick={() => {
                const target = document.getElementById("explore-map");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore map
            </button>
          </div>
        </div>
        <div className={styles.heroImageArea}>
          <Image
            src="/images/luxury_hotel.png"
            alt="Premium Ballroom in Indonesia"
            fill
            priority
            className={styles.heroImage}
          />
        </div>
      </div>

      
      <section className={styles.filterSection} id="filters">
        <h2>Choose what you are looking for</h2>
        <div className={styles.filterCard}>
          <div className={styles.filterRow}>
            
            <div className={styles.customSelectWrapper} ref={cityDropdownRef}>
              <button
                type="button"
                className={`${styles.customSelectTrigger} ${
                  openDropdown === "city" ? styles.selectOpen : ""
                }`}
                onClick={() => toggleDropdown("city")}
              >
                <span>{getCityLabel()}</span>
                <ChevronDown className={styles.selectIcon} size={16} />
              </button>
              {openDropdown === "city" && (
                <div className={styles.customSelectOptions}>
                  <div
                    className={`${styles.customOption} ${selectedCity === "" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCity("")}
                  >
                    City (Town)
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCity === "Bandung" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCity("Bandung")}
                  >
                    Bandung
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCity === "Yogyakarta" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCity("Yogyakarta")}
                  >
                    Yogyakarta
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCity === "Bali" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCity("Bali")}
                  >
                    Bali
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCity === "Lombok" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCity("Lombok")}
                  >
                    Lombok
                  </div>
                </div>
              )}
            </div>

            {/* Capacity Dropdown */}
            <div className={styles.customSelectWrapper} ref={capacityDropdownRef}>
              <button
                type="button"
                className={`${styles.customSelectTrigger} ${
                  openDropdown === "capacity" ? styles.selectOpen : ""
                }`}
                onClick={() => toggleDropdown("capacity")}
              >
                <span>{getCapacityLabel()}</span>
                <ChevronDown className={styles.selectIcon} size={16} />
              </button>
              {openDropdown === "capacity" && (
                <div className={styles.customSelectOptions}>
                  <div
                    className={`${styles.customOption} ${selectedCapacity === "" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCapacity("")}
                  >
                    Capacity
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCapacity === "small" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCapacity("small")}
                  >
                    Small (&lt; 150 pax)
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCapacity === "medium" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCapacity("medium")}
                  >
                    Medium (150 - 800 pax)
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCapacity === "large" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCapacity("large")}
                  >
                    Large (&gt; 800 pax)
                  </div>
                </div>
              )}
            </div>

            {/* Venue Type Dropdown */}
            <div className={styles.customSelectWrapper} ref={typeDropdownRef}>
              <button
                type="button"
                className={`${styles.customSelectTrigger} ${
                  openDropdown === "type" ? styles.selectOpen : ""
                }`}
                onClick={() => toggleDropdown("type")}
              >
                <span>{getTypeLabel()}</span>
                <ChevronDown className={styles.selectIcon} size={16} />
              </button>
              {openDropdown === "type" && (
                <div className={styles.customSelectOptions}>
                  <div
                    className={`${styles.customOption} ${selectedType === "" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectType("")}
                  >
                    Venue type
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedType === "Hotel & Resort" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectType("Hotel & Resort")}
                  >
                    Hotel &amp; Resort
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedType === "Convention Center" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectType("Convention Center")}
                  >
                    Convention Center
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedType === "Unique Venues" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectType("Unique Venues")}
                  >
                    Unique Venues
                  </div>
                </div>
              )}
            </div>

            {/* Arrow/Search Button */}
            <button 
              className={styles.searchCircleBtn} 
              aria-label="Search venues"
              onClick={() => {
                const target = document.getElementById("showcase");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Search size={20} />
            </button>
          </div>

          {(selectedCity || selectedCapacity || selectedType) && (
            <div className={styles.clearRow}>
              <button className={styles.clearBtn} onClick={clearFilters}>
                <X size={14} />
                <span>Clear selections</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Explore Destinations (Dark green background with Map of Indonesia) */}
      <section className={styles.exploreSection} id="explore-map">
        <div className={styles.exploreInner}>
          <div className={styles.exploreLeft}>
            <h2>Explore destinations</h2>
            <p>
              When you choose Indonesia, you get the full package - a relaxing
              environment with venues ranging from luxury beachfront pavilions to
              modern convention halls and service suppliers that know your
              needs as well as you do.
            </p>
            <button 
              className={styles.readMoreBtn}
              onClick={() => {
                const target = document.getElementById("showcase");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Read more
            </button>
          </div>

          <div className={styles.exploreRight}>
            <div className={styles.mapSvgWrapper}>
              <IndonesiaMap
                hoveredIsland={hoveredPin ? "java" : null}
                onHoverIsland={() => {}}
              />

              {/* Pins on the Map */}
              {MAP_PINS.map(({ city, left, top }) => (
                <div
                  key={city}
                  className={`${styles.mapPin} ${
                    selectedCity === city ? styles.pinActive : ""
                  }`}
                  style={{ left, top }}
                  onClick={() => handlePinClick(city)}
                  onMouseEnter={() => setHoveredPin(city)}
                  onMouseLeave={() => setHoveredPin(null)}
                >
                  <div className={styles.pinPoint}></div>
                  <span className={styles.pinTooltip}>{city}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Venues Showcase Grid */}
      <section className={styles.venuesSection} id="showcase">
        <div className={styles.sectionHeader}>
          <h3>Premium Showcase Venues</h3>
          <p>Showing {filteredVenues.length} premier venues</p>
        </div>

        <div className={styles.venuesGrid}>
          {filteredVenues.map((venue) => (
            <div key={venue.id} className={styles.venueCard}>
              <div className={styles.imageArea}>
                <span className={styles.cardTag}>{venue.type}</span>
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className={styles.cardBody}>
                <h4>{venue.name}</h4>
                <div className={styles.locationRow}>
                  <MapPin size={14} style={{ color: "var(--primary-green)" }} />
                  <span>{venue.city}, Indonesia</span>
                </div>
                <div className={styles.specRow}>
                  <div className={styles.specItem}>
                    <Users size={14} />
                    <span>Up to {formatCapacity(venue.capacity)} pax</span>
                  </div>
                  <div className={styles.specItem}>
                    <Building size={14} />
                    <span>{venue.city}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredVenues.length === 0 && (
            <div className={styles.noResults}>
              <p>No venues found matching your criteria. Try clearing some selections.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
