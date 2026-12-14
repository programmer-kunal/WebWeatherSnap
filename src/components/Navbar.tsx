"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Play, ExternalLink } from "lucide-react";
import { BRAND } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Why WeatherSnap", href: "/#usp" },
  { label: "Live Demo", href: "/#live-preview" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Privacy", href: "/privacy" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0C1710]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Two-tone wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5E84A] rounded-lg"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-[#C5E84A]/25 bg-[#14241B] shadow-sm">
            <Image
              src="/images/weathersnap-logo.png"
              alt="WeatherSnap logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold tracking-tight">
            <span className="text-[#F4F6EE]">Weather</span>
            <span className="text-[#C5E84A]">Snap</span>
          </span>
        </Link>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#9EB1A2] transition-colors hover:text-[#F4F6EE] focus:outline-none focus-visible:text-[#C5E84A]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Play Store CTA + KAVTORS attribution */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={BRAND.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#9EB1A2] transition-colors hover:text-[#C5E84A]"
          >
            by {BRAND.companyName}
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={BRAND.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#C5E84A] px-4 py-2 text-sm font-bold text-[#09120D] shadow-[0_0_20px_rgba(197,232,74,0.22)] transition-all hover:bg-[#d2f065] hover:scale-[1.02] active:scale-[0.98]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Get on Google Play
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-[#14241B] p-2 text-[#F4F6EE] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5E84A]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#09120D]/95 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 sm:px-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#F4F6EE] transition-colors hover:bg-[#14241B] hover:text-[#C5E84A]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-4">
              <a
                href={BRAND.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C5E84A] px-5 py-3 text-sm font-bold text-[#09120D]"
              >
                <Play className="h-4 w-4 fill-current" />
                Get on Google Play
              </a>
              <a
                href={BRAND.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#9EB1A2] hover:text-[#F4F6EE]"
              >
                From {BRAND.companyName}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
