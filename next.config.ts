import type { NextConfig } from "next";
import imageMoves from "./src/content/image-moves.json";

const staticExport = process.env.STATIC_EXPORT === "1";

const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  // The sign-up form shows only once email is connected.
  env: { NEXT_PUBLIC_LETTERS: process.env.RESEND_API_KEY ? "1" : "" },
  // Apex → www is handled in the Vercel domain settings. Do not bounce the other way.
  ...(staticExport
    ? {}
    : {
        poweredByHeader: false,
        async headers() {
          return [{ source: "/:path*", headers: SECURITY_HEADERS }];
        },
        async redirects() {
          return [
            { source: "/collection/object-tailors-tape", destination: "/collection/tailors-tape", permanent: true },
            // The Line is retired: the Collection is the one catalogue, The Looks hold outfits, Campaign holds editorial.
            { source: "/line", destination: "/collection", permanent: true },
            { source: "/line/lookbook", destination: "/pieces", permanent: true },
            { source: "/line/campaign", destination: "/campaign", permanent: true },
            // Pictures renamed with the words people search for.
            ...Object.entries(imageMoves).map(([source, destination]) => ({ source, destination, permanent: true })),
            // The old line register and its lookbook. Three pieces are still sold from their own page.
            { source: "/line/looks/:slug", destination: "/pieces", permanent: true },
            { source: "/line/:ref((?!r010$|r042$|r068$|R010$|R042$|R068$)[^/.]+)", destination: "/collection", permanent: true },
            { source: "/look/studies", destination: "/look/edit", permanent: true },
            { source: "/liga-retro/integrated-jersey", destination: "/liga-retro/look-03", permanent: true },
            { source: "/collection/integrated-denim", destination: "/collection/made-saint-jeans", permanent: true },
            // Archive chapters and capsules were the same twelve looks; one page per look now.
            { source: "/wardrobe/archive", destination: "/wardrobe/capsules", permanent: true },
            // Page slugs only: the chapter photographs still live under /wardrobe/archive/*.webp.
            { source: "/wardrobe/archive/:slug([a-z0-9-]+)", destination: "/wardrobe/capsules/:slug", permanent: true },
            { source: "/shop/1213/:slug", destination: "/shop/ms-runner-1213-:slug", permanent: true },
            { source: "/shop/ms-runner-1223-sacred-light", destination: "/shop/ms-runner-1213-sacred-light", permanent: true },
            { source: "/shop/ms-runner-1101-espresso", destination: "/shop/ms-runner-1213-espresso", permanent: true },
            { source: "/shop/ms-runner-1101-olive", destination: "/shop/ms-runner-1213-olive", permanent: true },
            { source: "/shop/ms-runner-1101-mineral-blue", destination: "/shop/ms-runner-1213-mineral-blue", permanent: true },
            { source: "/shop/ms-runner-1101-midnight", destination: "/shop/ms-runner-1213-midnight", permanent: true },
            { source: "/shop/ms-runner-1101-chestnut", destination: "/shop/ms-runner-1213-chestnut", permanent: true },
            { source: "/shop/ms-runner-1101-graphite", destination: "/shop/ms-runner-1213-graphite", permanent: true },
          ];
        },
      }),
  ...(staticExport
    ? {
        output: "export" as const,
        distDir: ".next-export",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
