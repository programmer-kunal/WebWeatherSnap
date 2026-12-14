"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Clock,
  ShieldCheck,
  HardDrive,
  XCircle,
  CheckCircle2,
} from "lucide-react";

const PILLARS = [
  {
    icon: Camera,
    accent: "text-[#C5E84A]",
    bg: "bg-[#C5E84A]/10 border-[#C5E84A]/20",
    title: "Live In-App Camera Proof",
    description:
      "Powered by a dedicated CameraX viewfinder. Capture verified, real-time sky conditions as they happen—zero fake or recycled gallery uploads.",
  },
  {
    icon: Clock,
    accent: "text-[#FED813]",
    bg: "bg-[#FED813]/10 border-[#FED813]/20",
    title: "Hyper-Fresh 48-Hour Feed",
    description:
      "Weather is ephemeral. Public community reports automatically retain only Today and Yesterday (48-hour rolling window) with real-time cross-device updates.",
  },
  {
    icon: ShieldCheck,
    accent: "text-[#38A5FF]",
    bg: "bg-[#38A5FF]/10 border-[#38A5FF]/20",
    title: "Zero-Friction Anonymous Access",
    description:
      "No account creation walls, no email, no phone number, and no passwords. Open the app, check live weather, and snap reports with anonymous sessions.",
  },
  {
    icon: HardDrive,
    accent: "text-[#C5E84A]",
    bg: "bg-[#1B452E] border-[#C5E84A]/20",
    title: "Offline-First Field Journal",
    description:
      "While the cloud feed stays fresh on a 48-hour cycle, your personal saved weather logs and high-res sky captures stay permanently stored offline on your device.",
  },
];

export function UspSection() {
  return (
    <section
      id="usp"
      className="relative py-20 sm:py-28 border-t border-white/5 bg-[#09120D]/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-14">
          <span className="inline-flex items-center rounded-full border border-[#C5E84A]/25 bg-[#1B452E]/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5E84A]">
            The WeatherSnap Difference
          </span>
          <h2 className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#F4F6EE] sm:text-4xl">
            Why WeatherSnap Is Different
          </h2>
          <p className="text-base text-[#9EB1A2] sm:text-lg">
            Algorithmic models guess from 15 km away. WeatherSnap pairs live
            meteorological telemetry with verified ground-truth sky photos.
          </p>
        </div>

        {/* Split Comparison Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 mb-12">
          {/* Traditional Apps */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-white/10 bg-[#09120D] p-7 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9EB1A2]">
                The Old Way
              </span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-[#9EB1A2]">
                Forecast Only
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold text-[#F4F6EE] mb-5">
              Traditional Weather Apps
            </h3>
            <ul className="space-y-4 text-sm text-[#9EB1A2]">
              {[
                "Rely solely on regional algorithmic satellite models",
                "Miss sudden local cloudbursts, street-level fog, & smog",
                "Generic weather icons with zero visual sky proof",
                "Cluttered with intrusive ads & bloated trackers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9EB1A2]/60" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* WeatherSnap */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative overflow-hidden rounded-3xl border border-[#C5E84A]/35 bg-gradient-to-br from-[#14241B] via-[#14241B] to-[#165C38]/40 p-7 sm:p-8 shadow-[0_0_50px_rgba(22,92,56,0.25)]"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C5E84A]">
                Ground-Truth Weather
              </span>
              <span className="rounded-full bg-[#C5E84A] px-3 py-1 text-xs font-bold text-[#09120D]">
                Telemetry + Camera
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold text-[#F4F6EE] mb-5">
              Weather<span className="text-[#C5E84A]">Snap</span>
            </h3>
            <ul className="space-y-4 text-sm text-[#F4F6EE]">
              {[
                "Live numerical telemetry paired with real-time camera proof",
                "Built-in CameraX capture prevents fake gallery uploads",
                "48-hour rolling feed keeps every sky photo strictly current (Today & Yesterday)",
                "Zero sign-up walls (instant anonymous access) + permanent offline field notes",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C5E84A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* 4 Bento-Grid USP Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="botanical-card rounded-3xl p-6 flex flex-col justify-between transition-colors hover:border-[#C5E84A]/35"
              >
                <div>
                  <div
                    className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${pillar.bg}`}
                  >
                    <Icon className={`h-6 w-6 ${pillar.accent}`} />
                  </div>
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-[#F4F6EE] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9EB1A2]">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
