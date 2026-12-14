"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Camera,
  Clock,
  BookmarkCheck,
  MapPin,
  Droplets,
  Wind,
  Gauge,
  Sun,
  Trash2,
  Maximize2,
  WifiOff,
} from "lucide-react";

type TabId = "forecasts" | "camera" | "feed" | "offline";

interface FeatureTab {
  id: TabId;
  label: string;
  icon: typeof Activity;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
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
      "My Reports management with one-tap deletion",
    ],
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
  },
];

function PhoneMockupScreen({ activeTab }: { activeTab: TabId }) {
  if (activeTab === "forecasts") {
    return (
      <div className="flex h-full flex-col justify-between p-4 bg-[#0C1710]">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[#9EB1A2]">
            <span className="inline-flex items-center gap-1 text-[#F4F6EE] font-semibold">
              <MapPin className="h-3.5 w-3.5 text-[#C5E84A]" />
              New Delhi, IN
            </span>
            <span className="rounded-full bg-[#1B452E] px-2 py-0.5 text-[10px] font-bold text-[#C5E84A]">
              LIVE
            </span>
          </div>

          <div className="rounded-2xl border border-[#C5E84A]/20 bg-[#14241B] p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-[family-name:var(--font-jetbrains-mono)] text-3xl font-bold text-[#F4F6EE] whitespace-nowrap">
                  24.6°C
                </div>
                <div className="text-xs text-[#9EB1A2] mt-0.5">Partly Cloudy</div>
              </div>
              <Sun className="h-9 w-9 text-[#FED813]" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-[#09120D] p-2">
                <Droplets className="mx-auto h-3.5 w-3.5 text-[#38A5FF]" />
                <div className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-[#F4F6EE]">
                  58%
                </div>
              </div>
              <div className="rounded-xl bg-[#09120D] p-2">
                <Wind className="mx-auto h-3.5 w-3.5 text-[#C5E84A]" />
                <div className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-[#F4F6EE]">
                  11.4
                </div>
              </div>
              <div className="rounded-xl bg-[#09120D] p-2">
                <Gauge className="mx-auto h-3.5 w-3.5 text-[#FED813]" />
                <div className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-[#F4F6EE]">
                  1013
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#14241B]/70 p-3 text-center">
          <p className="text-[11px] text-[#9EB1A2]">
            Tap <span className="text-[#C5E84A] font-semibold">Snap Sky</span> to attach live camera proof
          </p>
        </div>
      </div>
    );
  }

  if (activeTab === "camera") {
    return (
      <div className="relative flex h-full flex-col justify-between p-4 bg-gradient-to-b from-[#165C38]/50 via-[#0C1710] to-[#09120D]">
        <div className="flex items-center justify-between text-[11px]">
          <span className="rounded-full bg-[#09120D]/80 px-2.5 py-1 font-bold text-[#C5E84A]">
            CameraX • Live Only
          </span>
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#F4F6EE]">
            24.6°C
          </span>
        </div>

        {/* Viewfinder Reticle */}
        <div className="relative mx-auto my-auto flex h-44 w-full items-center justify-center rounded-2xl border border-[#C5E84A]/40 bg-gradient-to-tr from-[#1B452E]/60 to-[#38A5FF]/20">
          <div className="absolute top-2 left-2 h-4 w-4 border-t-2 border-l-2 border-[#C5E84A] rounded-tl" />
          <div className="absolute top-2 right-2 h-4 w-4 border-t-2 border-r-2 border-[#C5E84A] rounded-tr" />
          <div className="absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-[#C5E84A] rounded-bl" />
          <div className="absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-[#C5E84A] rounded-br" />
          <div className="text-center space-y-1 px-4">
            <Camera className="mx-auto h-7 w-7 text-[#C5E84A]" />
            <p className="text-[11px] font-medium text-[#F4F6EE]">
              Live Sky Viewfinder
            </p>
            <p className="text-[10px] text-[#9EB1A2]">
              Gallery uploads disabled for proof integrity
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C5E84A] bg-[#C5E84A]/20">
            <div className="h-8 w-8 rounded-full bg-[#C5E84A]" />
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === "feed") {
    return (
      <div className="flex h-full flex-col gap-3 p-4 bg-[#0C1710]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#F4F6EE]">
            Community Feed • 48h
          </span>
          <span className="rounded-full bg-[#1B452E] px-2 py-0.5 text-[10px] font-semibold text-[#FED813]">
            Today
          </span>
        </div>

        <div className="rounded-2xl border border-[#C5E84A]/20 bg-[#14241B] p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#F4F6EE]">New Delhi</span>
            <span className="text-[#9EB1A2]">14m ago</span>
          </div>
          <div className="flex h-20 items-center justify-between rounded-xl bg-gradient-to-r from-[#165C38]/50 to-[#38A5FF]/25 px-3">
            <span className="text-[11px] font-medium text-[#F4F6EE]">
              Clear horizon after breeze
            </span>
            <Maximize2 className="h-4 w-4 text-[#C5E84A]" />
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#9EB1A2]">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#C5E84A]">
              24.6°C • 58% RH
            </span>
            <span className="inline-flex items-center gap-1 text-[#9EB1A2]">
              <Trash2 className="h-3 w-3" /> My Report
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#14241B]/70 p-3 space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#F4F6EE]">Mumbai</span>
            <span className="text-[#9EB1A2]">Yesterday</span>
          </div>
          <p className="text-[11px] text-[#9EB1A2]">
            Coastal cloud deck rolling in from the west.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-3 p-4 bg-[#0C1710]">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#F4F6EE]">
          Saved Field Notes
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#1B452E] px-2 py-0.5 text-[10px] font-semibold text-[#C5E84A]">
          <WifiOff className="h-3 w-3" /> Offline
        </span>
      </div>

      {[
        { city: "Leh, Ladakh", temp: "8.2°C", note: "Crisp high-altitude blue sky" },
        { city: "Munnar, Kerala", temp: "19.4°C", note: "Morning valley mist" },
        { city: "New Delhi", temp: "24.6°C", note: "Golden-hour cumulus" },
      ].map((entry) => (
        <div
          key={entry.city}
          className="rounded-2xl border border-white/10 bg-[#14241B] p-3 flex items-center justify-between"
        >
          <div>
            <div className="text-xs font-bold text-[#F4F6EE]">{entry.city}</div>
            <div className="text-[11px] text-[#9EB1A2]">{entry.note}</div>
          </div>
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-[#C5E84A] whitespace-nowrap">
            {entry.temp}
          </span>
        </div>
      ))}
    </div>
  );
}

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

            {/* Right: Android Phone Mockup Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-[270px] sm:w-[290px] rounded-[2.6rem] border-[6px] border-[#1B452E] bg-[#09120D] p-2 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
                {/* Speaker notch */}
                <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-[#14241B]" />
                <div className="h-[400px] overflow-hidden rounded-[2rem] border border-white/10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="h-full"
                    >
                      <PhoneMockupScreen activeTab={activeTab} />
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
