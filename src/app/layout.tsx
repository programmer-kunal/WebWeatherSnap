import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WeatherSnap: Snap The Weather — Live Crowd Weather & Sky Camera | KAVTORS",
  description:
    "Live crowd weather & field notes with camera evidence. WeatherSnap bridges real-time global forecasts with verified in-app sky photography and a hyper-fresh 48-hour community feed.",
  keywords: [
    "WeatherSnap",
    "Snap The Weather",
    "KAVTORS",
    "live weather camera",
    "crowd weather app",
    "Android weather app",
    "sky reports",
    "weather field notes",
  ],
  authors: [{ name: "KAVTORS", url: "https://kavtors.vercel.app/" }],
  icons: {
    icon: "/images/weathersnap-logo.png",
    shortcut: "/images/weathersnap-logo.png",
    apple: "/images/weathersnap-logo.png",
  },
  openGraph: {
    title: "WeatherSnap: Snap The Weather — Live Crowd Weather & Sky Camera",
    description:
      "Don't just read the forecast. See the sky. Real-time weather telemetry paired with live in-app camera proof on Android.",
    type: "website",
    siteName: "WeatherSnap by KAVTORS",
    images: [
      {
        url: "/images/weathersnap-banner.png",
        width: 1200,
        height: 675,
        alt: "WeatherSnap: Snap The Weather by KAVTORS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WeatherSnap: Snap The Weather",
    description:
      "Live crowd weather & field notes with camera evidence. Built by KAVTORS for Android.",
    images: ["/images/weathersnap-banner.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0C1710] text-[#F4F6EE] selection:bg-[#C5E84A] selection:text-[#09120D]">
        {children}
      </body>
    </html>
  );
}
