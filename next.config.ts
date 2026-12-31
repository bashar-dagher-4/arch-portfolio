import type { NextConfig } from "next";
import { securityHeaders } from "./security-headers";

const headers = securityHeaders({
  isDev: process.env.NODE_ENV === "development",
  isHosted: Boolean(process.env.VERCEL),
});

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: "/(.*)", headers }],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
