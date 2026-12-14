/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export a fully static site (plain HTML/CSS/JS) so it runs on any host,
  // including Nindohost shared hosting. Output lands in ./out
  output: "export",

  // No Next.js image server on static hosting — serve images as-is.
  images: { unoptimized: true },

  // Emit /shop/index.html, /shop/love-set-red-wine/index.html, etc. so pretty
  // URLs work on a static host without server rewrites.
  trailingSlash: true,
};

export default nextConfig;
