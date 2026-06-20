"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Search, ArrowRight, ChevronDown, X, Info, MapPin, Users, Building2, Check, Compass
} from "lucide-react";
import { VENUES, type Venue } from "../mice/MiceClient";
import { ADVENTURES, type Adventure } from "../adventures/AdventuresClient";
import styles from "./search.module.css";


const formatCapacity = (num: number) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};


type SearchResultItem =
  | {
      type: "mice";
      id: string;
      name: string;
      city: string;
      image: string;
      category: string;
      capacity: number;
      link: string;
    }
  | {
      type: "adventure";
      id: string;
      name: string;
      tagline: string;
      description: string;
      image: string;
      category: string;
      link: string;
    };

export default function SearchClient() {
  const [query, setQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCapacity, setSelectedCapacity] = useState("");
  const [selectedVenueType, setSelectedVenueType] = useState("");
  const [sustainability, setSustainability] = useState(false);
  const [available, setAvailable] = useState(false);

  
  const [openDropdown, setOpenDropdown] = useState<"city" | "capacity" | "venueType" | null>(null);

  
  const cityDropdownRef = useRef<HTMLDivElement>(null);
  const capacityDropdownRef = useRef<HTMLDivElement>(null);
  const venueTypeDropdownRef = useRef<HTMLDivElement>(null);

  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        cityDropdownRef.current && !cityDropdownRef.current.contains(target) &&
        capacityDropdownRef.current && !capacityDropdownRef.current.contains(target) &&
        venueTypeDropdownRef.current && !venueTypeDropdownRef.current.contains(target)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (menu: "city" | "capacity" | "venueType") => {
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

  const handleSelectVenueType = (val: string) => {
    setSelectedVenueType(val);
    setOpenDropdown(null);
  };

  
  const getCityLabel = () => {
    return selectedCity || "City (town)";
  };

  const getCapacityLabel = () => {
    if (selectedCapacity === "50") return "up to 50";
    if (selectedCapacity === "100") return "100";
    if (selectedCapacity === "150") return "up to 150";
    if (selectedCapacity === "medium") return "150 - 800";
    if (selectedCapacity === "large") return "more than 800";
    return "Capacity";
  };

  const getVenueTypeLabel = () => {
    return selectedVenueType || "Venue type";
  };

  
  const isCriteriaActive = useMemo(() => {
    return (
      query.trim().length > 0 ||
      selectedCity !== "" ||
      selectedCapacity !== "" ||
      selectedVenueType !== "" ||
      sustainability ||
      available
    );
  }, [query, selectedCity, selectedCapacity, selectedVenueType, sustainability, available]);

  
  const searchResults = useMemo(() => {
    if (!isCriteriaActive) {
      return [];
    }

    const matchedResults: SearchResultItem[] = [];
    const searchTerms = query.toLowerCase().trim();

    
    VENUES.forEach((venue) => {
      
      if (selectedCity && venue.city !== selectedCity) return;

      
      if (selectedVenueType && venue.type !== selectedVenueType) return;

      
      if (selectedCapacity) {
        if (selectedCapacity === "50" && venue.capacity > 50) return;
        if (selectedCapacity === "100" && venue.capacity > 100) return;
        if (selectedCapacity === "150" && venue.capacity > 150) return;
        if (selectedCapacity === "medium" && (venue.capacity < 150 || venue.capacity > 800)) return;
        if (selectedCapacity === "large" && venue.capacity <= 800) return;
      }

      
      if (searchTerms) {
        const matchesName = venue.name.toLowerCase().includes(searchTerms);
        const matchesCity = venue.city.toLowerCase().includes(searchTerms);
        const matchesType = venue.type.toLowerCase().includes(searchTerms);
        if (!matchesName && !matchesCity && !matchesType) return;
      }

      
      if (sustainability && !["v4", "v5", "v7", "v9"].includes(venue.id)) return;

      
      if (available && ["v1", "v6"].includes(venue.id)) return;

      matchedResults.push({
        type: "mice",
        id: venue.id,
        name: venue.name,
        city: venue.city,
        image: venue.image,
        category: venue.type,
        capacity: venue.capacity,
        link: "/mice#showcase",
      });
    });

    
    
    if (!selectedCapacity && !selectedVenueType) {
      ADVENTURES.forEach((adventure) => {
        
        if (selectedCity) {
          const yogyaAdventures = ["amazing-race", "jeep-tour", "vw-tour"];
          const baliAdventures = ["fun-bike", "rafting", "atv"];
          const lombokAdventures = ["trekking", "rafting"];
          const bandungAdventures = ["fun-bike", "paint-ball", "atv"];

          if (selectedCity === "Yogyakarta" && !yogyaAdventures.includes(adventure.id)) return;
          if (selectedCity === "Bali" && !baliAdventures.includes(adventure.id)) return;
          if (selectedCity === "Lombok" && !lombokAdventures.includes(adventure.id)) return;
          if (selectedCity === "Bandung" && !bandungAdventures.includes(adventure.id)) return;
        }

        
        if (searchTerms) {
          const matchesName = adventure.name.toLowerCase().includes(searchTerms);
          const matchesTagline = adventure.tagline.toLowerCase().includes(searchTerms);
          const matchesDesc = adventure.description.toLowerCase().includes(searchTerms);
          const matchesBenefits = adventure.benefits.some((b) =>
            b.toLowerCase().includes(searchTerms)
          );
          if (!matchesName && !matchesTagline && !matchesDesc && !matchesBenefits) return;
        }

        
        if (sustainability && !["trekking", "fun-bike", "rafting"].includes(adventure.id)) return;

        
        if (available && adventure.id === "paint-ball") return;

        matchedResults.push({
          type: "adventure",
          id: adventure.id,
          name: adventure.name,
          tagline: adventure.tagline,
          description: adventure.description,
          image: adventure.images[0],
          category: "Adventure Trip",
          link: `/adventures#${adventure.id}`,
        });
      });
    }

    return matchedResults;
  }, [
    query,
    selectedCity,
    selectedCapacity,
    selectedVenueType,
    sustainability,
    available,
    isCriteriaActive,
  ]);

  const clearSelections = () => {
    setQuery("");
    setSelectedCity("");
    setSelectedCapacity("");
    setSelectedVenueType("");
    setSustainability(false);
    setAvailable(false);
    setOpenDropdown(null);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      const target = document.getElementById("results-showcase");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className={styles.searchSection}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <a href="/">Home</a>
        <span className={styles.breadcrumbsSeparator}>•</span>
        <span>Search</span>
      </div>

      {/* Title Row */}
      <div className={styles.titleRow}>
        <h1>Search</h1>
        <p className={styles.subText}>
          Make the trip truly yours - find activities, sights and travel types that best suit you and
          your needs
        </p>
      </div>

      {/* Main Filter and Search Input Container */}
      <form onSubmit={handleSearchSubmit} className={styles.filterCard}>
        {/* Input & Arrow button row (No search with AI) */}
        <div className={styles.searchRow}>
          <div className={styles.searchInputWrapper}>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button type="submit" className={styles.searchSubmitBtn} aria-label="Submit search">
            <ArrowRight size={22} />
          </button>
        </div>

        {/* Dropdowns and Checkboxes Row */}
        <div className={styles.filterRow}>
          <div className={styles.dropdownsGroup}>
            {/* City Dropdown */}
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
                    City (town)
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
                    className={`${styles.customOption} ${selectedCapacity === "50" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCapacity("50")}
                  >
                    up to 50
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCapacity === "100" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCapacity("100")}
                  >
                    100
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCapacity === "150" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCapacity("150")}
                  >
                    up to 150
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCapacity === "medium" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCapacity("medium")}
                  >
                    150 - 800
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedCapacity === "large" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectCapacity("large")}
                  >
                    more than 800
                  </div>
                </div>
              )}
            </div>

            {/* Venue Type Dropdown */}
            <div className={styles.customSelectWrapper} ref={venueTypeDropdownRef}>
              <button
                type="button"
                className={`${styles.customSelectTrigger} ${
                  openDropdown === "venueType" ? styles.selectOpen : ""
                }`}
                onClick={() => toggleDropdown("venueType")}
              >
                <span>{getVenueTypeLabel()}</span>
                <ChevronDown className={styles.selectIcon} size={16} />
              </button>
              {openDropdown === "venueType" && (
                <div className={styles.customSelectOptions}>
                  <div
                    className={`${styles.customOption} ${selectedVenueType === "" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectVenueType("")}
                  >
                    Venue type
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedVenueType === "Hotel & Resort" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectVenueType("Hotel & Resort")}
                  >
                    Hotel &amp; Resort
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedVenueType === "Convention Center" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectVenueType("Convention Center")}
                  >
                    Convention Center
                  </div>
                  <div
                    className={`${styles.customOption} ${selectedVenueType === "Unique Venues" ? styles.optionActive : ""}`}
                    onClick={() => handleSelectVenueType("Unique Venues")}
                  >
                    Unique Venues
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Checkboxes Group */}
          <div className={styles.checkboxesGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={sustainability}
                onChange={(e) => setSustainability(e.target.checked)}
              />
              <span className={styles.customCheckbox}>
                <Check size={14} strokeWidth={3} />
              </span>
              <span>Sustainability</span>
            </label>

            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={available}
                onChange={(e) => setAvailable(e.target.checked)}
              />
              <span className={styles.customCheckbox}>
                <Check size={14} strokeWidth={3} />
              </span>
              <span>Available</span>
            </label>
          </div>
        </div>

        {/* Lower Metadata / Clear selections Link */}
        <div className={styles.metaRow}>
          <span className={styles.locationsLabel}>Locations</span>
          {isCriteriaActive && (
            <button
              type="button"
              className={styles.clearSelectionsBtn}
              onClick={clearSelections}
            >
              <X size={15} />
              <span>Clear selections</span>
            </button>
          )}
        </div>
      </form>

      {/* Results Container */}
      <div className={styles.resultsSection} id="results-showcase">
        {!isCriteriaActive ? (
          /* Default state when no search criteria is entered */
          <div className={styles.noResultsCard}>
            <div className={styles.noResultsMessage}>
              <Info size={18} className={styles.noResultsIcon} />
              <span>Search results were not found, specify the search criteria.</span>
            </div>
          </div>
        ) : searchResults.length === 0 ? (
          /* State when criteria is active but no results found */
          <div className={styles.noResultsCard}>
            <div className={styles.noResultsMessage}>
              <Info size={18} className={styles.noResultsIcon} />
              <span>No results found matching your criteria. Try adjusting your selections.</span>
            </div>
          </div>
        ) : (
          /* Results found state */
          <div>
            <div className={styles.resultsHeader}>
              <h2>We found {searchResults.length} travel options for you</h2>
            </div>
            <div className={styles.resultsGrid}>
              {searchResults.map((item) => {
                if (item.type === "mice") {
                  return (
                    <div key={`mice-${item.id}`} className={styles.resultCard}>
                      <div className={styles.imageArea}>
                        <span className={styles.cardTag}>{item.category}</span>
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                      <div className={styles.cardBody}>
                        <h4>{item.name}</h4>
                        <div className={styles.locationRow}>
                          <MapPin size={14} style={{ color: "var(--primary-green)" }} />
                          <span>{item.city}, Indonesia</span>
                        </div>
                        <div className={styles.specRow}>
                          <div className={styles.specItem}>
                            <Users size={14} />
                            <span>Up to {formatCapacity(item.capacity)} pax</span>
                          </div>
                          <div className={styles.specItem}>
                            <Building2 size={14} />
                            <span>{item.city}</span>
                          </div>
                        </div>
                      </div>
                      <a href={item.link} className={styles.cardFooter}>
                        <span className={styles.footerBtnLabel}>View Venue details</span>
                        <ArrowRight size={16} className={styles.footerBtnArrow} />
                      </a>
                    </div>
                  );
                } else {
                  return (
                    <div key={`adv-${item.id}`} className={styles.resultCard}>
                      <div className={styles.imageArea}>
                        <span className={styles.cardTag}>{item.category}</span>
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                      <div className={styles.cardBody}>
                        <h4>{item.name}</h4>
                        <p className={styles.cardTagline}>{item.tagline}</p>
                        <p className={styles.cardDescription}>
                          {item.description.length > 120
                            ? `${item.description.substring(0, 117)}...`
                            : item.description}
                        </p>
                      </div>
                      <a href={item.link} className={styles.cardFooter}>
                        <span className={styles.footerBtnLabel}>View Activity details</span>
                        <ArrowRight size={16} className={styles.footerBtnArrow} />
                      </a>
                    </div>
                  );
                }
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
