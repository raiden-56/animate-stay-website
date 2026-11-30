import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    // The optimizer refetches remote images from the Node server, which fails
    // behind a TLS-inspecting corporate proxy (UNABLE_TO_GET_ISSUER_CERT_LOCALLY).
    // Unoptimized lets the browser load them directly. Drop this line once the
    // photos are local files in /public, or point NODE_EXTRA_CA_CERTS at the
    // corporate root CA to re-enable optimization.
    unoptimized: true,
  },
};

export default nextConfig;
