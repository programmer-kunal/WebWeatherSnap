"use client";

import { motion } from "framer-motion";
import { Search, Camera, Share2 } from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: Search,
    title: "Check Any City Live",
    description:
      "Search globally and get instant real-time temperature, humidity, wind, and atmospheric pressure.",
  },
  {
    step: "02",
    icon: Camera,
    title: "Snap Ground-Truth Proof",
    description:
      "Capture the live sky directly through WeatherSnap's built-in CameraX viewfinder and add field notes.",
  },
  {
    step: "03",
    icon: Share2,
    title: "Share Fresh, Keep Forever",
    description:
      "Publish to the live 48-hour rolling community feed while keeping your own permanent offline log.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-20 sm:py-28 border-t border-white/5 bg-[#09120D]/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-14">
          <span className="inline-flex items-center rounded-full border border-[#C5E84A]/25 bg-[#1B452E]/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5E84A]">
            3-Step Workflow
          </span>
          <h2 className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#F4F6EE] sm:text-4xl">
            How WeatherSnap Works
          </h2>
          <p className="text-base text-[#9EB1A2] sm:text-lg">
            From live atmospheric telemetry to verified sky photography in
            seconds—no sign-ups required.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="botanical-card relative rounded-3xl p-7 sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C5E84A]/25 bg-[#1B452E]">
                    <Icon className="h-6 w-6 text-[#C5E84A]" />
                  </div>
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-2xl font-bold text-[#C5E84A]/35">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#F4F6EE] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9EB1A2]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
