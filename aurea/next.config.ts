import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Salida autocontenida para desplegar como sitio (server.js + node_modules trazados).
  output: "standalone",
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
