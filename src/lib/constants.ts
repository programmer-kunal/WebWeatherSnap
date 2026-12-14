export const BRAND = {
  productName: "WeatherSnap",
  fullTitle: "WeatherSnap: Snap The Weather",
  tagline: "Live crowd weather & field notes with camera evidence",
  shortTagline: "Snap The Weather",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.kunal.weathersnap",
  companyName: "KAVTORS",
  companyUrl: "https://kavtors.vercel.app/",
  supportEmail: "kavtors7@gmail.com",
  packageId: "com.kunal.weathersnap",
} as const;

export interface QuickCity {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export const QUICK_CITIES: QuickCity[] = [
  { name: "New Delhi", country: "India", latitude: 28.6139, longitude: 77.209 },
  { name: "Mumbai", country: "India", latitude: 19.076, longitude: 72.8777 },
  { name: "London", country: "United Kingdom", latitude: 51.5074, longitude: -0.1278 },
  { name: "Tokyo", country: "Japan", latitude: 35.6762, longitude: 139.6503 },
  { name: "New York", country: "United States", latitude: 40.7128, longitude: -74.006 },
];

export interface WeatherTelemetry {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  temperature: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  weatherCode: number;
  isFallback?: boolean;
}

export const FALLBACK_WEATHER: Record<string, WeatherTelemetry> = {
  "New Delhi": {
    city: "New Delhi",
    country: "India",
    latitude: 28.6139,
    longitude: 77.209,
    temperature: 24.6,
    humidity: 58,
    windSpeed: 11.4,
    pressure: 1013,
    weatherCode: 2,
    isFallback: true,
  },
  Mumbai: {
    city: "Mumbai",
    country: "India",
    latitude: 19.076,
    longitude: 72.8777,
    temperature: 29.2,
    humidity: 74,
    windSpeed: 16.8,
    pressure: 1010,
    weatherCode: 3,
    isFallback: true,
  },
  London: {
    city: "London",
    country: "United Kingdom",
    latitude: 51.5074,
    longitude: -0.1278,
    temperature: 11.8,
    humidity: 81,
    windSpeed: 19.2,
    pressure: 1008,
    weatherCode: 61,
    isFallback: true,
  },
  Tokyo: {
    city: "Tokyo",
    country: "Japan",
    latitude: 35.6762,
    longitude: 139.6503,
    temperature: 16.4,
    humidity: 62,
    windSpeed: 13.5,
    pressure: 1018,
    weatherCode: 1,
    isFallback: true,
  },
  "New York": {
    city: "New York",
    country: "United States",
    latitude: 40.7128,
    longitude: -74.006,
    temperature: 14.2,
    humidity: 66,
    windSpeed: 15.1,
    pressure: 1015,
    weatherCode: 2,
    isFallback: true,
  },
};

export function describeWmoCode(code: number): {
  label: string;
  tone: "sun" | "sky" | "neutral";
  fieldNote: string;
} {
  if (code === 0) {
    return {
      label: "Clear Sky",
      tone: "sun",
      fieldNote:
        "Crisp horizon and unobstructed sunlight — ideal visibility for wide-angle sky captures.",
    };
  }
  if (code === 1 || code === 2) {
    return {
      label: "Partly Cloudy",
      tone: "sun",
      fieldNote:
        "Scattered cumulus drifting overhead; ground-truth photos show real cloud density vs. satellite estimates.",
    };
  }
  if (code === 3) {
    return {
      label: "Overcast",
      tone: "neutral",
      fieldNote:
        "Dense cloud deck lowering ambient light — live camera snaps reveal whether mist or drizzle is forming locally.",
    };
  }
  if (code === 45 || code === 48) {
    return {
      label: "Fog & Mist",
      tone: "neutral",
      fieldNote:
        "Street-level visibility drop that regional satellite grids often miss. Community snaps verify exact road clarity.",
    };
  }
  if (code >= 51 && code <= 67) {
    return {
      label: "Rain & Drizzle",
      tone: "sky",
      fieldNote:
        "Active precipitation on the ground — real-time photo evidence confirms rain intensity block by block.",
    };
  }
  if (code >= 71 && code <= 77) {
    return {
      label: "Snowfall",
      tone: "sky",
      fieldNote:
        "Accumulating snow crystals captured live so commuters can verify surface conditions.",
    };
  }
  if (code >= 80 && code <= 82) {
    return {
      label: "Rain Showers",
      tone: "sky",
      fieldNote:
        "Sudden localized shower passing through — 48h community feed keeps street-level proof strictly current.",
    };
  }
  if (code >= 95) {
    return {
      label: "Thunderstorm",
      tone: "sky",
      fieldNote:
        "Convective storm cells developing — verified live sky photos show dark cloud bases and squall lines.",
    };
  }
  return {
    label: "Variable Sky",
    tone: "neutral",
    fieldNote:
      "Changing atmospheric conditions — snap the sky directly in-app to document local ground truth.",
  };
}
