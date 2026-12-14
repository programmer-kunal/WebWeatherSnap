"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Droplets,
  Wind,
  Gauge,
  Sun,
  CloudRain,
  Cloud,
  Camera,
  Clock,
  Play,
  RefreshCw,
} from "lucide-react";
import {
  BRAND,
  QUICK_CITIES,
  FALLBACK_WEATHER,
  WeatherTelemetry,
  describeWmoCode,
} from "@/lib/constants";

interface GeocodingResult {
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
}

export function LiveWeatherPreview() {
  const [query, setQuery] = useState("");
  const [activeCity, setActiveCity] = useState("New Delhi");
  const [telemetry, setTelemetry] = useState<WeatherTelemetry>(
    FALLBACK_WEATHER["New Delhi"]
  );
  const [loading, setLoading] = useState(false);
  const [errorNote, setErrorNote] = useState<string | null>(null);

  const fetchCityWeather = useCallback(
    async (
      cityName: string,
      coords?: { latitude: number; longitude: number; country?: string }
    ) => {
      setLoading(true);
      setErrorNote(null);

      try {
        let lat = coords?.latitude;
        let lon = coords?.longitude;
        let resolvedName = cityName;
        let resolvedCountry = coords?.country ?? "";

        if (lat === undefined || lon === undefined) {
          const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
              cityName
            )}&count=1&language=en&format=json`
          );
          if (!geoRes.ok) throw new Error("Geocoding failed");
          const geoData = await geoRes.json();
          const first: GeocodingResult | undefined = geoData?.results?.[0];
          if (!first) {
            setErrorNote(`No city matched "${cityName}". Showing previous reading.`);
            setLoading(false);
            return;
          }
          lat = first.latitude;
          lon = first.longitude;
          resolvedName = first.name;
          resolvedCountry = first.country ?? "";
        }

        const wxRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,surface_pressure,wind_speed_10m`
        );
        if (!wxRes.ok) throw new Error("Forecast failed");
        const wxData = await wxRes.json();
        const cur = wxData?.current;
        if (!cur) throw new Error("Missing current telemetry");

        setActiveCity(resolvedName);
        setTelemetry({
          city: resolvedName,
          country: resolvedCountry,
          latitude: lat,
          longitude: lon,
          temperature: Number(cur.temperature_2m),
          humidity: Math.round(Number(cur.relative_humidity_2m)),
          windSpeed: Number(cur.wind_speed_10m),
          pressure: Math.round(Number(cur.surface_pressure)),
          weatherCode: Number(cur.weather_code),
          isFallback: false,
        });
      } catch {
        const fallback =
          FALLBACK_WEATHER[cityName] ?? FALLBACK_WEATHER["New Delhi"];
        setActiveCity(fallback.city);
        setTelemetry(fallback);
        setErrorNote("Live API unreachable — showing cached reference telemetry.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    let cancelled = false;
    const delhi = QUICK_CITIES[0];

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${delhi.latitude}&longitude=${delhi.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,surface_pressure,wind_speed_10m`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Forecast failed");
        return res.json();
      })
      .then((wxData) => {
        if (cancelled) return;
        const cur = wxData?.current;
        if (!cur) return;
        setActiveCity(delhi.name);
        setTelemetry({
          city: delhi.name,
          country: delhi.country,
          latitude: delhi.latitude,
          longitude: delhi.longitude,
          temperature: Number(cur.temperature_2m),
          humidity: Math.round(Number(cur.relative_humidity_2m)),
          windSpeed: Number(cur.wind_speed_10m),
          pressure: Math.round(Number(cur.surface_pressure)),
          weatherCode: Number(cur.weather_code),
          isFallback: false,
        });
      })
      .catch(() => {
        // Initial state already holds New Delhi fallback telemetry
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    void fetchCityWeather(trimmed);
  };

  const condition = describeWmoCode(telemetry.weatherCode);

  const ConditionIcon =
    condition.tone === "sun"
      ? Sun
      : condition.tone === "sky"
        ? CloudRain
        : Cloud;

  const conditionIconColor =
    condition.tone === "sun"
      ? "text-[#FED813]"
      : condition.tone === "sky"
        ? "text-[#38A5FF]"
        : "text-[#9EB1A2]";

  return (
    <section
      id="live-preview"
      className="relative py-20 sm:py-28 border-t border-white/5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#38A5FF]/30 bg-[#1B452E]/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#38A5FF]">
            Interactive Open-Meteo Telemetry
          </span>
          <h2 className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#F4F6EE] sm:text-4xl">
            Test Live Global Weather Telemetry
          </h2>
          <p className="text-base text-[#9EB1A2] sm:text-lg">
            Search any city worldwide to inspect live Open-Meteo readings—just
            like WeatherSnap&apos;s home screen—and see how in-app sky photos turn
            raw numbers into ground truth.
          </p>
        </div>

        {/* Search Bar & Quick Chips */}
        <div className="mx-auto max-w-2xl mb-10 space-y-4">
          <form onSubmit={handleSearch} className="relative flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9EB1A2]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any city (e.g. Bengaluru, Paris, Sydney)..."
                aria-label="Search city for live weather"
                className="w-full rounded-full border border-[#C5E84A]/20 bg-[#14241B] py-3.5 pl-11 pr-4 text-sm text-[#F4F6EE] placeholder:text-[#9EB1A2]/70 focus:border-[#C5E84A] focus:outline-none focus:ring-2 focus:ring-[#C5E84A]/30"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-[#C5E84A] px-6 py-3.5 text-sm font-bold text-[#09120D] transition-all hover:bg-[#d2f065] disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                "Check"
              )}
            </button>
          </form>

          {/* Quick-select city chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {QUICK_CITIES.map((city) => {
              const isSelected =
                activeCity.toLowerCase() === city.name.toLowerCase();
              return (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => {
                    setQuery(city.name);
                    void fetchCityWeather(city.name, {
                      latitude: city.latitude,
                      longitude: city.longitude,
                      country: city.country,
                    });
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#C5E84A] text-[#09120D]"
                      : "border border-white/10 bg-[#14241B] text-[#9EB1A2] hover:border-[#C5E84A]/30 hover:text-[#F4F6EE]"
                  }`}
                >
                  {city.name}
                </button>
              );
            })}
          </div>

          {errorNote && (
            <p className="text-center text-xs text-[#FED813]">{errorNote}</p>
          )}
        </div>

        {/* Two-Column Interactive Dashboard + Ground-Truth Card */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left: Authentic WeatherSnap Mobile Dashboard Card */}
          <motion.div
            key={telemetry.city + telemetry.temperature}
            initial={{ opacity: 0.7, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 botanical-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#165C38]/30 blur-3xl"
            />

            {/* Top bar */}
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9EB1A2]">
                  <MapPin className="h-3.5 w-3.5 text-[#C5E84A]" />
                  {telemetry.country ? `${telemetry.city}, ${telemetry.country}` : telemetry.city}
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B452E] px-2.5 py-0.5 text-[11px] font-semibold text-[#C5E84A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C5E84A]" />
                    {telemetry.isFallback ? "Cached Reference" : "Live Open-Meteo Sync"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#09120D]/80 px-4 py-2">
                <ConditionIcon className={`h-5 w-5 ${conditionIconColor}`} />
                <span className="text-sm font-semibold text-[#F4F6EE]">
                  {condition.label}
                </span>
              </div>
            </div>

            {/* Center Temperature */}
            <div className="relative my-8 flex items-baseline gap-4">
              {loading ? (
                <div className="h-16 w-44 animate-pulse rounded-2xl bg-[#1B452E]/60" />
              ) : (
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-5xl sm:text-6xl font-bold tracking-tight text-[#F4F6EE] whitespace-nowrap">
                  {telemetry.temperature.toFixed(1)}°C
                </span>
              )}
              <span className="text-sm text-[#9EB1A2]">
                Surface observation
              </span>
            </div>

            {/* Bottom 3 Telemetry Metrics */}
            <div className="relative grid grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-white/10 bg-[#09120D]/75 p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#9EB1A2]">
                  <Droplets className="h-3.5 w-3.5 text-[#38A5FF]" />
                  Humidity
                </div>
                <div className="mt-2 font-[family-name:var(--font-jetbrains-mono)] text-lg sm:text-xl font-bold text-[#F4F6EE] whitespace-nowrap">
                  {loading ? "—" : `${telemetry.humidity}%`}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#09120D]/75 p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#9EB1A2]">
                  <Wind className="h-3.5 w-3.5 text-[#C5E84A]" />
                  Wind
                </div>
                <div className="mt-2 font-[family-name:var(--font-jetbrains-mono)] text-lg sm:text-xl font-bold text-[#F4F6EE] whitespace-nowrap">
                  {loading ? "—" : `${telemetry.windSpeed.toFixed(1)} km/h`}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#09120D]/75 p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#9EB1A2]">
                  <Gauge className="h-3.5 w-3.5 text-[#FED813]" />
                  Pressure
                </div>
                <div className="mt-2 font-[family-name:var(--font-jetbrains-mono)] text-lg sm:text-xl font-bold text-[#F4F6EE] whitespace-nowrap">
                  {loading ? "—" : `${telemetry.pressure} hPa`}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: How WeatherSnap Enhances This */}
          <div className="lg:col-span-5 botanical-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-b from-[#14241B] to-[#09120D]">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1B452E] px-3 py-1 text-xs font-bold text-[#C5E84A]">
                <Camera className="h-3.5 w-3.5" />
                How WeatherSnap Enhances This
              </div>

              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#F4F6EE]">
                Pair {telemetry.city}&apos;s{" "}
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#C5E84A] whitespace-nowrap">
                  {telemetry.temperature.toFixed(1)}°C
                </span>{" "}
                with real sky proof
              </h3>

              {/* Simulated Ground-Truth Report Card */}
              <div className="rounded-2xl border border-[#C5E84A]/20 bg-[#0C1710] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F4F6EE]">
                    In-App CameraX Capture
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#FED813]">
                    <Clock className="h-3 w-3" />
                    48h Feed
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#9EB1A2]">
                  &ldquo;{condition.fieldNote}&rdquo;
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-[family-name:var(--font-jetbrains-mono)] text-[#9EB1A2]">
                  <span className="rounded-md bg-[#14241B] px-2 py-1 text-[#C5E84A]">
                    {condition.label}
                  </span>
                  <span className="rounded-md bg-[#14241B] px-2 py-1 whitespace-nowrap">
                    {telemetry.humidity}% RH
                  </span>
                  <span className="rounded-md bg-[#14241B] px-2 py-1 whitespace-nowrap">
                    {telemetry.pressure} hPa
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10">
              <a
                href={BRAND.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C5E84A] px-5 py-3 text-sm font-bold text-[#09120D] transition-all hover:bg-[#d2f065]"
              >
                <Play className="h-4 w-4 fill-current" />
                See {telemetry.city} Community Feed in App
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
