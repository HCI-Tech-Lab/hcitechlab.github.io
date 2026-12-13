import { writeSitemap } from "./scripts/sitemap.mjs";

/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Disable default image optimization
  },
  output: 'export'
};

export default async function config(phase) {
  if (phase === "phase-production-build") await writeSitemap();
  return nextConfig;
}
