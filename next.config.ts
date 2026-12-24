import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Keep the temporary Vercel addresses out of search results.
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    // Short URLs that are convenient for ads, print and text messages.
    return [
      { source: "/quote", destination: "/free-estimate", permanent: false },
      { source: "/get-a-quote", destination: "/free-estimate", permanent: false },
      { source: "/book", destination: "/book-online", permanent: false },
      { source: "/areas", destination: "/service-areas", permanent: true },
      // Areas no longer served. Indexed links land on the service area list instead of a 404.
      { source: "/service-areas/:area(brampton|toronto|milton)/:service*", destination: "/service-areas", permanent: true },
    ];
  },
};

export default nextConfig;
