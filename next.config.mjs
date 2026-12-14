/** @type {import('next').NextConfig} */

// When building the GitHub Pages client-preview (badro99.github.io/athletica/),
// set GITHUB_PAGES=true so every asset, image and link is prefixed with the
// repo subpath. The normal build (Nindohost / Kiwi Commerce, served at the
// domain root) leaves these unset and is completely unaffected.
const basePath = process.env.GITHUB_PAGES === "true" ? "/athletica" : "";

const nextConfig = {
  // Export a fully static site (plain HTML/CSS/JS) so it runs on any host,
  // including Nindohost shared hosting. Output lands in ./out
  output: "export",

  // No Next.js image server on static hosting — serve images as-is.
  images: { unoptimized: true },

  // Emit /shop/index.html, /shop/love-set-red-wine/index.html, etc. so pretty
  // URLs work on a static host without server rewrites.
  trailingSlash: true,

  // Subpath prefix for the GitHub Pages preview only (empty otherwise).
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;
