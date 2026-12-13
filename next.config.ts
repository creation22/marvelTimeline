import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Pages are prerendered, so there is no per-request nonce and Next's inline
 * bootstrap scripts need 'unsafe-inline'. Everything else is same-origin only.
 * Development also needs eval, the HMR socket and the analytics debug script.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // TMDB is the poster fallback in SafeNeoImage
  "img-src 'self' data: https://image.tmdb.org",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  /* Hide the floating Next.js "N" / Dev Tools indicator in development */
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Only our own artwork goes through the optimizer. No remotePatterns on purpose:
    // TMDB images are user-uploaded, so they must not be fetched and decoded server-side.
    localPatterns: [{ pathname: "/images/**", search: "" }],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Canonical timeline is /
      { source: "/timeline", destination: "/", permanent: false },
      // Old / unused routes from earlier app shells → live pages
      { source: "/movies", destination: "/", permanent: false },
      { source: "/movies/:path*", destination: "/", permanent: false },
      { source: "/watch-guide", destination: "/", permanent: false },
      { source: "/dashboard", destination: "/", permanent: false },
      { source: "/admin", destination: "/", permanent: false },
      { source: "/events", destination: "/", permanent: false },
      { source: "/events/:path*", destination: "/", permanent: false },
      { source: "/locations", destination: "/characters", permanent: false },
      { source: "/locations/:path*", destination: "/characters", permanent: false },
      { source: "/organizations", destination: "/characters", permanent: false },
      { source: "/organizations/:path*", destination: "/characters", permanent: false },
      { source: "/infinity-stones", destination: "/", permanent: false },
      { source: "/infinity-stones/:path*", destination: "/", permanent: false },
      { source: "/multiverse", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
