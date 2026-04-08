import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This line allows your local network IP to access the dev server
  allowedDevOrigins: ['192.168.3.60'],
};

export default nextConfig;
