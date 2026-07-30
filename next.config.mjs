/** @type {import('next').NextConfig} */
const nextConfig = {
  // Explicitly set Turbopack root to this project's directory
  // to avoid ambiguity from multiple lockfiles in parent directories
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ireijsahoadkedxruyor.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;

