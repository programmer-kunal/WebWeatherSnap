import Image from "next/image";
import { Play, ExternalLink, Mail } from "lucide-react";
import { BRAND } from "@/lib/constants";

export function CtaAndBrand() {
  return (
    <section className="relative py-20 sm:py-28 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Full-Width Emerald Gradient CTA Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#C5E84A]/25 bg-gradient-to-br from-[#165C38] via-[#14241B] to-[#09120D] p-8 sm:p-12 lg:p-16 text-center shadow-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#C5E84A]/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl space-y-6">
            <div className="mx-auto relative h-16 w-16 overflow-hidden rounded-2xl border border-[#C5E84A]/30 bg-[#0C1710] shadow-lg">
              <Image
                src="/images/weathersnap-logo.png"
                alt="WeatherSnap app icon"
                fill
                className="object-cover"
              />
            </div>

            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#F4F6EE] sm:text-4xl lg:text-5xl">
              Ready to Snap the Weather?
            </h2>

            <p className="text-base leading-relaxed text-[#9EB1A2] sm:text-lg">
              Join observers sharing real-time sky proof and field notes. Free
              on Android 7.0+ with zero sign-up walls.
            </p>

            <div className="pt-2">
              <a
                href={BRAND.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C5E84A] px-8 py-4 text-base font-bold text-[#09120D] shadow-[0_0_30px_rgba(197,232,74,0.3)] transition-all hover:bg-[#d2f065] hover:scale-[1.02] active:scale-[0.98]"
              >
                <Play className="h-4 w-4 fill-current" />
                Download on Google Play
              </a>
            </div>
          </div>
        </div>

        {/* Crafted by KAVTORS Spotlight Card */}
        <div className="botanical-card rounded-3xl p-6 sm:p-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C5E84A]">
              Crafted by {BRAND.companyName}
            </span>
            <h3 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#F4F6EE]">
              Built with precision by KAVTORS
            </h3>
            <p className="text-sm text-[#9EB1A2]">
              Explore more software from KAVTORS or reach out directly for
              support and feedback.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C5E84A]/30 bg-[#1B452E]/60 px-5 py-2.5 text-sm font-semibold text-[#F4F6EE] transition-colors hover:border-[#C5E84A] hover:text-[#C5E84A]"
            >
              Visit KAVTORS
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${BRAND.supportEmail}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#09120D] px-5 py-2.5 text-sm font-semibold text-[#9EB1A2] transition-colors hover:border-white/25 hover:text-[#F4F6EE]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C5E84A]" />
              {BRAND.supportEmail}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
