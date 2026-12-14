"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Camera,
  Clock,
  BookmarkCheck,
  UserCheck,
} from "lucide-react";

type TabId = "forecasts" | "camera" | "feed" | "offline" | "my-reports";

interface FeatureTab {
  id: TabId;
  label: string;
  icon: typeof Activity;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  screenshot: string;
  screenshotAlt: string;
}

const FEATURE_TABS: FeatureTab[] = [
  {
    id: "forecasts",
    label: "Live Forecasts",
    icon: Activity,
    badge: "Open-Meteo Real-Time",
    title: "Global City Search & Live Telemetry",
    description:
      "Search any city worldwide with instant autocomplete and persistent default city memory. Inspect live temperature, WMO sky condition, humidity, wind speed, and atmospheric pressure.",
    highlights: [
      "Global city search with autocomplete",
      "Persistent default & last-queried city",
      "Temperature (°C), Humidity (%), Wind (km/h), Pressure (hPa)",
    ],
    screenshot: "/screenshots/homeScreen.jpg",
    screenshotAlt: "WeatherSnap Android home screen showing live weather telemetry",
  },
  {
    id: "camera",
    label: "In-App Camera Capture",
    icon: Camera,
    badge: "CameraX Viewfinder",
    title: "Verified Ground-Truth Sky Captures",
    description:
      "WeatherSnap uses a dedicated in-app CameraX viewfinder—never allowing recycled gallery uploads—so every sky photo is authentic and captured in the moment.",
    highlights: [
      "Zero fake or old gallery uploads",
      "Attach concise field notes to every snap",
      "Pinch-to-zoom full-screen sky photo viewer",
    ],
    screenshot: "/screenshots/CreateWeather.jpg",
    screenshotAlt: "WeatherSnap in-app CameraX capture and field note screen",
  },
  {
    id: "feed",
    label: "48h Community Feed",
    icon: Clock,
    badge: "Today & Yesterday",
    title: "Hyper-Fresh Crowd Weather Feed",
    description:
      "Browse city-filtered live sky reports from observers on the ground. Cloud reports automatically roll on a 48-hour window, with one-tap owner deletion in My Reports.",
    highlights: [
      "City-filtered Live Community Reports Feed",
      "Real-time cross-device updates",
      "48-hour rolling window keeps every photo current",
    ],
    screenshot: "/screenshots/AllReports.jpg",
    screenshotAlt: "WeatherSnap 48-hour live community weather reports feed",
  },
  {
    id: "offline",
    label: "Offline Saved Reports",
    icon: BookmarkCheck,
    badge: "Permanent Device Storage",
    title: "Your Personal Offline Weather Journal",
    description:
      "Keep your own permanent field notes and high-resolution sky captures locally on your device—accessible anytime without an internet connection.",
    highlights: [
      "Stored permanently offline on your Android device",
      "Built for travelers, storm watchers & field observers",
      "Zero account walls or cloud lock-in",
    ],
    screenshot: "/screenshots/Reports.jpg",
    screenshotAlt: "WeatherSnap offline saved weather reports journal",
  },
  {
    id: "my-reports",
    label: "My Reports",
    icon: UserCheck,
    badge: "Anonymous Ownership",
    title: "Manage & Delete Your Reports Anytime",
    description:
      "Thanks to zero-friction anonymous UUID sessions, you can review your published community sky reports and delete them in one tap whenever you want.",
    highlights: [
      "One-tap owner deletion from cloud feed",
      "No email, phone number, or password required",
      "Full control over your published sky captures",
    ],
    screenshot: "/screenshots/MyCommunityReports.jpg",
    screenshotAlt: "WeatherSnap My Community Reports management screen",
  },
];

export function AppShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("forecasts");
  const currentFeature =
    FEATURE_TABS.find((t) => t.id === activeTab) ?? FEATURE_TABS[0];

  return (
    <section
      id="features"
      className="relative py-20 sm:py-28 border-t border-white/5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
          <span className="inline-flex items-center rounded-full border border-[#C5E84A]/25 bg-[#1B452E]/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5E84A]">
            Built with Material 3
          </span>
          <h2 className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#F4F6EE] sm:text-4xl">
            Inside the WeatherSnap App
          </h2>
          <p className="text-base text-[#9EB1A2] sm:text-lg">
            Explore every core workflow—from instant global weather telemetry to
            live CameraX sky capture and permanent offline field notes.
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {FEATURE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#C5E84A] text-[#09120D] shadow-[0_0_20px_rgba(197,232,74,0.2)]"
                    : "border border-white/10 bg-[#14241B] text-[#9EB1A2] hover:border-[#C5E84A]/30 hover:text-[#F4F6EE]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Showcase Panel */}
        <div className="botanical-card rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Feature Details */}
            <div className="lg:col-span-7 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFeature.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <span className="inline-flex items-center rounded-full bg-[#1B452E] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C5E84A]">
                    {currentFeature.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-2xl sm:text-3xl font-extrabold text-[#F4F6EE]">
                    {currentFeature.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#9EB1A2]">
                    {currentFeature.description}
                  </p>
                  <ul className="space-y-3 pt-2">
                    {currentFeature.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-[#F4F6EE]"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#C5E84A]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Sleek Android Phone Frame with Real Screenshot */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-[245px] sm:w-[270px] rounded-[2.6rem] border-[6px] border-[#1B452E] bg-[#09120D] p-2 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
                {/* Speaker notch */}
                <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-[#14241B]" />
                <div className="relative aspect-[1220/2712] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#0C1710]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentFeature.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={currentFeature.screenshot}
                        alt={currentFeature.screenshotAlt}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 640px) 245px, 270px"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
