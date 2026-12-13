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

// Keep the config object visible to GitHub Pages during its setup step.
if (isProd) await writeSitemap();

export default nextConfig;
