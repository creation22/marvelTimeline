import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SponsorPopupGate } from "@/components/sponsor/SponsorPopupGate";
import { getTimelineItems } from "@/lib/data";
import { DEFAULT_SHARE_IMAGE, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

// Both are variable fonts: leaving `weight` out loads one file per family
// covering every weight, instead of a separate file per listed weight.
const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME}: MCU Watch Order`,
  description: `${SITE_NAME}: chronological MCU films, series, and specials. Tick what you've watched, saved on your device.`,
  // No canonical here: every page sets its own, and the 404 page must not claim to be the home page.
  // Lets Google show posters and portraits at full size beside results
  robots: { "max-image-preview": "large" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${SITE_NAME}: MCU Watch Order`,
    description: SITE_TAGLINE,
    siteName: SITE_NAME,
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME}: MCU Watch Order`,
    description: SITE_TAGLINE,
    images: [DEFAULT_SHARE_IMAGE],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${space.variable} ${mono.variable}`}>
      <body className="overflow-x-hidden">
        {children}
        <SponsorPopupGate titles={getTimelineItems().length} />
        <Analytics />
      </body>
    </html>
  );
}
