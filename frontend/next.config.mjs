/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Only for local testing behind a proxy that resolves public hosts to
    // private IPs; leave unset in production.
    dangerouslyAllowLocalIP: process.env.NEXT_IMAGE_ALLOW_LOCAL_IP === "true",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:5000/api/:path*"
      }
    ];
  }
};

export default nextConfig;
