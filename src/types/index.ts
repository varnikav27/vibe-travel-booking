export interface UserVibe {
  age: number;
  gender: 'male' | 'female' | 'other';
  preferredDestinationType: 'beaches' | 'mountains';
}

export interface TripPlan {
  destination: string;
  startDate: Date | null;
  endDate: Date | null;
  companions: 'solo' | 'partner' | 'family' | 'friends';
  vibes: string[];
}

export interface TripRecommendation {
  title: string;
  description: string;
  activities: string[];
  accommodation: string;
  transportation: string;
  budget: string | {
    flights?: string;
    accommodation?: string;
    activities?: string;
    food?: string;
    'food & drinks'?: string;
    transportation?: string;
    total_estimate?: string;
    [key: string]: string | undefined;
  };
  highlights: string[];
}

// Packing List Types
export interface PackingItem {
  item: string;
  tip: string;
}

export interface ShopItem {
  name: string;
  description: string;
  price: string;
}

export interface PackingRecommendation {
  clothing: {
    "Daytime Wear": PackingItem[];
    "Evening Outfits": PackingItem[];
    "Activity-Specific": PackingItem[];
  };
  essentials: PackingItem[];
  shopTheLook: ShopItem[];
}