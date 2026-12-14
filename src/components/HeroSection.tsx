"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Play,
  ArrowDown,
  Camera,
  Clock,
  Radio,
  Sparkles,
} from "lucide-react";
import { BRAND } from "@/lib/constants";
import { TopographicalBg } from "@/components/TopographicalBg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
      <TopographicalBg />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Copy + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-7 text-center lg:text-left"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C5E84A]/25 bg-[#1B452E]/70 px-4 py-1.5 text-xs font-bold tracking-widest text-[#C5E84A] uppercase backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5E84A] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5E84A]" />
              </span>
              LIVE ON GOOGLE PLAY • BY {BRAND.companyName}
            </div>

            {/* Headline */}
            <h1 className="font-[family-name:var(--font-plus-jakarta)] text-4xl font-extrabold tracking-tight text-[#F4F6EE] sm:text-5xl lg:text-6xl leading-[1.08]">
              Don&apos;t Just Read the Forecast.{" "}
              <span className="bg-gradient-to-r from-[#C5E84A] via-[#d9f378] to-[#FED813] bg-clip-text text-transparent">
                See the Sky.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mx-auto max-w-xl text-base leading-relaxed text-[#9EB1A2] sm:text-lg lg:mx-0">
              Standard weather apps only show regional satellite estimates.
              WeatherSnap combines real-time global telemetry with{" "}
              <span className="text-[#F4F6EE] font-medium">
                live, in-app camera proof
              </span>{" "}
              from people on the ground—so you know what the sky actually looks
              like outside right now.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href={BRAND.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#C5E84A] px-7 py-3.5 text-base font-bold text-[#09120D] shadow-[0_0_30px_rgba(197,232,74,0.28)] transition-all hover:bg-[#d2f065] hover:scale-[1.02] active:scale-[0.98]"
              >
                <Play className="h-4 w-4 fill-current" />
                Download on Google Play
              </a>
              <a
                href="#live-preview"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-[#14241B]/70 px-6 py-3.5 text-base font-semibold text-[#F4F6EE] backdrop-blur-md transition-all hover:border-[#C5E84A]/40 hover:bg-[#1B452E]/60"
              >
                Try Live Weather Preview
                <ArrowDown className="h-4 w-4 text-[#C5E84A]" />
              </a>
            </div>

            {/* Trust / Spec Micro-Row */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-[#9EB1A2] lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#C5E84A]" />
                Free on Android 7.0+
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Camera className="h-3.5 w-3.5 text-[#38A5FF]" />
                CameraX Live Proof
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#FED813]" />
                48h Rolling Feed
              </span>
            </div>
          </motion.div>

          {/* Right Column: Official Banner Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#165C38]/45 via-[#C5E84A]/15 to-[#38A5FF]/15 blur-2xl"
            />

            {/* Top Glass Telemetry Pill (outside artwork) */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="relative mb-3 inline-flex items-center gap-2 rounded-full botanical-glass px-3.5 py-1.5 shadow-lg"
            >
              <Radio className="h-3.5 w-3.5 text-[#38A5FF] animate-pulse" />
              <span className="text-xs font-semibold text-[#F4F6EE]">
                Live Weather
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-[#C5E84A] whitespace-nowrap">
                24.6°C
              </span>
            </motion.div>

            <div className="relative rounded-3xl border border-[#C5E84A]/25 bg-[#14241B]/90 p-2 sm:p-2.5 shadow-2xl backdrop-blur-md">
              <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl bg-[#09120D]">
                <Image
                  src="/images/weathersnap-banner.png"
                  alt="WeatherSnap: Snap The Weather promotional banner"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Bottom Glass Telemetry Pills (outside artwork) */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="relative mt-3 flex justify-end"
            >
              <div className="botanical-glass inline-flex items-center gap-3 rounded-full px-4 py-2 shadow-lg">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F6EE]">
                  <Camera className="h-3.5 w-3.5 text-[#C5E84A]" />
                  Photo Reports
                </span>
                <span className="h-3 w-px bg-white/15" />
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9EB1A2]">
                  <Clock className="h-3.5 w-3.5 text-[#FED813]" />
                  48h Community Feed
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
