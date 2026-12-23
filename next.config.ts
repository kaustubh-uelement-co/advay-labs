import type { NextConfig } from "next";

// Old addresses from the current site that now live on another page.
const moved: Record<string, string> = {
  "/technology": "/sqpu256",
  "/development-programme": "/sqpu256",
  "/readiness": "/contact",
  "/company": "/team",
  "/research-tools": "/tvarit",
  "/pricing": "/tvarit",
};

const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default config;
