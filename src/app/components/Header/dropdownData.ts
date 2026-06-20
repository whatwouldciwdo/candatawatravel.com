import {
  Waves, Sparkles, Lightbulb, CheckCircle, Sun,
  MapPin, Compass, Trees, Gem, Calendar, Building2,
  Ship, Utensils, Leaf, Palette, Heart,
  Mail, User
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type DropdownKey = "why" | "where" | "what" | "about";

export interface DropdownItem {
  title: string;
  icon: LucideIcon;
  href: string;
}

export const dropdownData: Record<DropdownKey, DropdownItem[]> = {
  why: [
    { title: "By the Tropical Seas",  icon: Waves,       href: "#seas"    },
    { title: "Culture and heritage",  icon: Sparkles,    href: "#culture" },
    { title: "Ideas & innovations",   icon: Lightbulb,   href: "#ideas"   },
    { title: "Key facts",             icon: CheckCircle, href: "#facts"   },
    { title: "Country of 2 seasons",  icon: Sun,         href: "#seasons" },
  ],
  where: [
    { title: "Top sites",           icon: MapPin,    href: "#sites"    },
    { title: "Islands & Provinces", icon: Compass,   href: "#regions"  },
    { title: "Tropical Nature",     icon: Trees,     href: "#nature"   },
    { title: "Hidden paradises",    icon: Gem,       href: "#gems"     },
    { title: "Cultural highlights", icon: Calendar,  href: "#festivals"},
    { title: "Heritage cities",     icon: Building2, href: "#cities"   },
  ],
  what: [
    { title: "Adventure & Sailing",   icon: Ship,    href: "/adventures"  },
    { title: "Culinary journeys",     icon: Utensils, href: "#culinary"  },
    { title: "Ecotourism & Wildlife", icon: Leaf,    href: "#ecotourism" },
    { title: "History, culture, art", icon: Palette, href: "#history"    },
    { title: "Wellness & Retreats",   icon: Heart,   href: "#wellness"   },
  ],
  about: [
    { title: "Contacts",    icon: Mail, href: "#contacts" },
    { title: "Who we are?", icon: User, href: "/about-candatawa-travel/who-we-are" },
  ]
};
