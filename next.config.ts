import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker/local images need standalone. Vercel injects an adapter
  // (`Applying modifyConfig from Vercel`); standalone + that adapter
  // fails the build after compile (missing next-server.js.nft.json).
  output: process.env.VERCEL ? undefined : "standalone",
  // Serve images directly. The built-in optimizer cache is unreliable on the
  // external drive used for local dev, and the product shots are small already.
  images: { unoptimized: true },
};

export default nextConfig;
