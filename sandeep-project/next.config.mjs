/** @type {import('next').NextConfig} */
const nextConfig = {
  // Builds a plain static site into `out/`, which Render serves for us.
  output: "export",
  // The default image optimizer needs a server, which a static site doesn't have.
  images: { unoptimized: true },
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
