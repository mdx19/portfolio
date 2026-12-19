/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: `npm run build` writes a fully static site to out/.
  // No Node server needed, so it can be hosted on Vercel, GitHub Pages,
  // Netlify, or any bucket that serves files.
  output: "export",
  // Directory-style URLs (/about/ -> /about/index.html) so static hosts that
  // do not rewrite extensionless paths still serve every route.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
