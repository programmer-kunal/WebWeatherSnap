import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail, Play } from "lucide-react";
import { BRAND } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09120D] text-[#F4F6EE]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-[#C5E84A]/25 bg-[#14241B]">
                <Image
                  src="/images/weathersnap-logo.png"
                  alt="WeatherSnap logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold tracking-tight">
                <span className="text-[#F4F6EE]">Weather</span>
                <span className="text-[#C5E84A]">Snap</span>
              </span>
            </Link>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C5E84A]">
              From {BRAND.companyName}
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-[#9EB1A2]">
              {BRAND.tagline}. Real-time meteorological telemetry paired with
              verified in-app sky photography on Android.
            </p>
          </div>

          {/* Column 2: Product */}
          <div className="space-y-4">
            <h3 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold uppercase tracking-wider text-[#F4F6EE]">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm text-[#9EB1A2]">
              <li>
                <Link
                  href="/#usp"
                  className="transition-colors hover:text-[#C5E84A]"
                >
                  Why WeatherSnap
                </Link>
              </li>
              <li>
                <Link
                  href="/#live-preview"
                  className="transition-colors hover:text-[#C5E84A]"
                >
                  Live Preview
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="transition-colors hover:text-[#C5E84A]"
                >
                  Features
                </Link>
              </li>
              <li>
                <a
                  href={BRAND.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#C5E84A] transition-colors hover:text-[#d9f378]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Get on Google Play
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Legal */}
          <div className="space-y-4">
            <h3 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold uppercase tracking-wider text-[#F4F6EE]">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-[#9EB1A2]">
              <li>
                <a
                  href={BRAND.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C5E84A]"
                >
                  KAVTORS Website
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-[#C5E84A]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.supportEmail}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C5E84A]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Contact Support ({BRAND.supportEmail})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9EB1A2] sm:flex-row">
          <p>© 2026 {BRAND.companyName}. All rights reserved.</p>
          <p>Android 7.0+ • Free on Google Play • Built for Ground-Truth Weather</p>
        </div>
      </div>
    </footer>
  );
}
