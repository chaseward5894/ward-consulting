import type { NextConfig } from "next";

// Fonts are self-hosted by next/font and the contact form posts to our own API.
// Inline scripts and styles are allowed because Next.js uses them for hydration
// and the JSON-LD block.
//
// The only third parties are Google Analytics 4 and the Meta Pixel, allowed by
// exact host per each platform's own CSP guidance:
// - GA4 without Google Ads features:
//   https://developers.google.com/tag-platform/security/guides/csp#google_analytics
// - Meta Pixel scripts load from connect.facebook.net and events go to www.facebook.com/tr:
//   https://developers.facebook.com/docs/meta-pixel/advanced/#content-security-policy
// Linking Google Ads later needs the extra hosts in Google's "Google Ads" table.
const googleAnalytics = {
  script: ["https://www.googletagmanager.com"],
  img: ["https://www.googletagmanager.com", "https://*.google-analytics.com"],
  connect: ["https://www.googletagmanager.com", "https://*.google-analytics.com", "https://*.google.com"],
};
const metaPixel = {
  script: ["https://connect.facebook.net"],
  img: ["https://www.facebook.com"],
  connect: ["https://www.facebook.com"],
};

const contentSecurityPolicy = [
  "default-src 'self'",
  ["script-src 'self' 'unsafe-inline'", ...googleAnalytics.script, ...metaPixel.script].join(" "),
  "style-src 'self' 'unsafe-inline'",
  ["img-src 'self' data: blob:", ...googleAnalytics.img, ...metaPixel.img].join(" "),
  "font-src 'self'",
  ["connect-src 'self'", ...googleAnalytics.connect, ...metaPixel.connect].join(" "),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // The dev server needs eval for hot reloading, so the policy applies to production builds only
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
      // Demo videos and posters rarely change; rename the file when replacing one
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
