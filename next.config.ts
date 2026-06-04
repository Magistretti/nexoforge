import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Usa los certificados TLS del sistema al resolver recursos en build
    // (p. ej. next/font/google). Evita fallos de build "Failed to fetch Inter
    // from Google Fonts" en entornos detras de un proxy TLS / CA propia.
    turbopackUseSystemTlsCerts: true,
  },
};

export default nextConfig;
