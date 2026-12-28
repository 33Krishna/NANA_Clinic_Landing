/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://nana-clinic-prateek.vercel.app/api/:path*",
      },
    ];
  },
};

export default nextConfig;
