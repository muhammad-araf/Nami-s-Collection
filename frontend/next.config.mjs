/** @type {import('next').NextConfig} */
const nextConfig = {
  // Mongoose is loaded by the API route handlers; keep it external so
  // Next.js does not try to bundle its native/optional dependencies.
  serverExternalPackages: ["mongoose"],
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
  }
};

export default nextConfig;
