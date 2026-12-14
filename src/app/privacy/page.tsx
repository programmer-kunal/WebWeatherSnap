import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Camera,
  UserCheck,
  Clock,
  Globe,
  Trash2,
  Mail,
} from "lucide-react";
import { BRAND } from "@/lib/constants";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TopographicalBg } from "@/components/TopographicalBg";

export const metadata: Metadata = {
  title: "Privacy Policy — WeatherSnap: Snap The Weather | KAVTORS",
  description:
    "Privacy Policy for WeatherSnap (com.kunal.weathersnap), developed by KAVTORS. Learn how city queries, camera captures, anonymous sessions, and 48-hour cloud cleanup work.",
};

const TOC = [
  { id: "overview", label: "1. App & Developer Overview" },
  { id: "information-collected", label: "2. Information We Collect & Why" },
  { id: "data-retention", label: "3. Data Retention & 48-Hour Cleanup" },
  { id: "third-party", label: "4. Third-Party Services & Security" },
  { id: "user-control", label: "5. User Control & Deletion Requests" },
  { id: "children-updates", label: "6. Children's Privacy & Updates" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0C1710] text-[#F4F6EE]">
      <Navbar />

      <main className="relative flex-1 py-12 sm:py-16">
        <TopographicalBg />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Sticky Back Link */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#C5E84A]/25 bg-[#14241B]/80 px-4 py-2 text-sm font-semibold text-[#C5E84A] backdrop-blur-md transition-all hover:border-[#C5E84A] hover:bg-[#1B452E]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to WeatherSnap
            </Link>
          </div>

          {/* Page Header */}
          <div className="mb-12 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5E84A]/25 bg-[#1B452E]/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5E84A]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Privacy-First Architecture
            </div>
            <h1 className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#F4F6EE] sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="max-w-2xl text-base text-[#9EB1A2]">
              Effective Date: December 2026 • Applies to{" "}
              <span className="text-[#F4F6EE] font-semibold">
                {BRAND.fullTitle}
              </span>{" "}
              (<code className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#C5E84A]">{BRAND.packageId}</code>) developed by{" "}
              <span className="text-[#F4F6EE] font-semibold">
                {BRAND.companyName}
              </span>
              .
            </p>
          </div>

          {/* Grid: Sticky TOC + Policy Body */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Table of Contents */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 botanical-card rounded-3xl p-6 space-y-4">
                <h2 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold uppercase tracking-wider text-[#C5E84A]">
                  Contents
                </h2>
                <nav className="flex flex-col space-y-2.5">
                  {TOC.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="text-sm text-[#9EB1A2] transition-colors hover:text-[#F4F6EE]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
                <div className="border-t border-white/10 pt-4 text-xs text-[#9EB1A2] space-y-1.5">
                  <p className="font-semibold text-[#F4F6EE]">Need help?</p>
                  <a
                    href={`mailto:${BRAND.supportEmail}`}
                    className="inline-flex items-center gap-1.5 text-[#C5E84A] hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {BRAND.supportEmail}
                  </a>
                </div>
              </div>
            </aside>

            {/* Main Policy Sections */}
            <div className="lg:col-span-8 space-y-8">
              <section
                id="overview"
                className="botanical-card rounded-3xl p-6 sm:p-8 space-y-4 scroll-mt-24"
              >
                <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#F4F6EE]">
                  1. App &amp; Developer Overview
                </h2>
                <p className="text-sm leading-relaxed text-[#9EB1A2]">
                  {BRAND.fullTitle} (Android package{" "}
                  <code className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#C5E84A]">
                    {BRAND.packageId}
                  </code>
                  ) is developed and maintained by{" "}
                  <strong className="text-[#F4F6EE]">{BRAND.companyName}</strong>.
                  WeatherSnap is built to provide live weather telemetry and
                  community-verified sky photography without requiring personal
                  accounts, emails, phone numbers, or passwords.
                </p>
                <p className="text-sm leading-relaxed text-[#9EB1A2]">
                  For any privacy questions or support requests, contact us at{" "}
                  <a
                    href={`mailto:${BRAND.supportEmail}`}
                    className="font-semibold text-[#C5E84A] hover:underline"
                  >
                    {BRAND.supportEmail}
                  </a>
                  .
                </p>
              </section>

              <section
                id="information-collected"
                className="botanical-card rounded-3xl p-6 sm:p-8 space-y-6 scroll-mt-24"
              >
                <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#F4F6EE]">
                  2. Information We Collect &amp; Why
                </h2>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-[#09120D]/80 p-5 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#F4F6EE]">
                      <MapPin className="h-4 w-4 text-[#C5E84A]" />
                      City-Level Location Queries
                    </div>
                    <p className="text-sm leading-relaxed text-[#9EB1A2]">
                      When you search for a city or set a default city,
                      approximate city-level coordinates are used to retrieve
                      live weather forecasts from Open-Meteo and to tag
                      community weather reports with their city. WeatherSnap{" "}
                      <strong className="text-[#F4F6EE]">
                        does not track continuous background GPS location
                      </strong>
                      .
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#09120D]/80 p-5 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#F4F6EE]">
                      <Camera className="h-4 w-4 text-[#38A5FF]" />
                      Camera &amp; User-Submitted Photos / Field Notes
                    </div>
                    <p className="text-sm leading-relaxed text-[#9EB1A2]">
                      Camera permission (
                      <code className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#C5E84A]">
                        android.permission.CAMERA
                      </code>
                      ) is requested strictly when you choose to capture live sky
                      photos inside the app. Photos and field notes you choose
                      to publish appear publicly in the Community Reports feed for
                      that city.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#09120D]/80 p-5 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#F4F6EE]">
                      <UserCheck className="h-4 w-4 text-[#FED813]" />
                      Anonymous User Identifiers
                    </div>
                    <p className="text-sm leading-relaxed text-[#9EB1A2]">
                      WeatherSnap uses zero-friction Anonymous Authentication
                      (an anonymous UUID) so you can publish community reports
                      and delete your own reports without providing an email
                      address, phone number, or password.
                    </p>
                  </div>
                </div>
              </section>

              <section
                id="data-retention"
                className="botanical-card rounded-3xl p-6 sm:p-8 space-y-4 scroll-mt-24"
              >
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-[#FED813]" />
                  <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#F4F6EE]">
                    3. Data Retention &amp; 48-Hour Rolling Cloud Cleanup
                  </h2>
                </div>
                <ul className="space-y-3 text-sm leading-relaxed text-[#9EB1A2] list-disc pl-5">
                  <li>
                    <strong className="text-[#F4F6EE]">
                      Public Cloud Community Feed (48-Hour Window):
                    </strong>{" "}
                    Public community weather reports and their uploaded sky
                    photos are subject to an automated{" "}
                    <strong className="text-[#C5E84A]">
                      48-hour rolling retention window
                    </strong>{" "}
                    (retaining Today and Yesterday). Expired reports and photos
                    are automatically purged from cloud storage and databases.
                  </li>
                  <li>
                    <strong className="text-[#F4F6EE]">
                      Personal Saved Reports (Local Offline Storage):
                    </strong>{" "}
                    Reports you save for personal reference remain stored
                    locally on your Android device via offline storage until you
                    delete them or uninstall the app.
                  </li>
                </ul>
              </section>

              <section
                id="third-party"
                className="botanical-card rounded-3xl p-6 sm:p-8 space-y-4 scroll-mt-24"
              >
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-[#38A5FF]" />
                  <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#F4F6EE]">
                    4. Third-Party Services &amp; Data Security
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#9EB1A2]">
                  WeatherSnap relies on the following trusted infrastructure
                  providers, with all data encrypted in transit over HTTPS/TLS:
                </p>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#9EB1A2] list-disc pl-5">
                  <li>
                    <strong className="text-[#F4F6EE]">Open-Meteo:</strong>{" "}
                    Used for city geocoding and live meteorological forecasts
                    (temperature, humidity, wind speed, pressure, and WMO
                    weather codes).
                  </li>
                  <li>
                    <strong className="text-[#F4F6EE]">Supabase:</strong> Used
                    for anonymous session authentication, the real-time
                    community feed database, and cloud photo storage.
                  </li>
                </ul>
              </section>

              <section
                id="user-control"
                className="botanical-card rounded-3xl p-6 sm:p-8 space-y-4 scroll-mt-24"
              >
                <div className="flex items-center gap-2">
                  <Trash2 className="h-5 w-5 text-[#C5E84A]" />
                  <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#F4F6EE]">
                    5. User Control &amp; Deletion Requests
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#9EB1A2]">
                  You remain in control of your published content. You can
                  delete any community report you published at any time directly
                  inside the app via <strong className="text-[#F4F6EE]">My Reports</strong> with
                  one-tap deletion.
                </p>
                <p className="text-sm leading-relaxed text-[#9EB1A2]">
                  If you need assistance or wish to request manual deletion of
                  any report, email us at{" "}
                  <a
                    href={`mailto:${BRAND.supportEmail}`}
                    className="font-semibold text-[#C5E84A] hover:underline"
                  >
                    {BRAND.supportEmail}
                  </a>
                  .
                </p>
              </section>

              <section
                id="children-updates"
                className="botanical-card rounded-3xl p-6 sm:p-8 space-y-4 scroll-mt-24"
              >
                <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#F4F6EE]">
                  6. Children&apos;s Privacy &amp; Policy Updates
                </h2>
                <p className="text-sm leading-relaxed text-[#9EB1A2]">
                  WeatherSnap is not directed to children under the age of 13,
                  and we do not knowingly collect personally identifiable
                  information from children. If you believe a child has
                  submitted personal information through a community field note,
                  please contact{" "}
                  <a
                    href={`mailto:${BRAND.supportEmail}`}
                    className="font-semibold text-[#C5E84A] hover:underline"
                  >
                    {BRAND.supportEmail}
                  </a>{" "}
                  so we can promptly remove it.
                </p>
                <p className="text-sm leading-relaxed text-[#9EB1A2]">
                  We may update this Privacy Policy from time to time to reflect
                  app improvements or legal requirements. Any updates will be
                  posted on this page with an updated effective date.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
