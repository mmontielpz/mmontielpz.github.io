import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { networkInterfaces } from "node:os";

export default function nextConfig(phase: string): NextConfig {
  const config: NextConfig = { output: "export", trailingSlash: true };

  if (phase === PHASE_DEVELOPMENT_SERVER) {
    // Local interface addresses let LAN previews load Next.js development assets.
    const localNetworkHosts = Object.values(networkInterfaces())
      .flatMap((addresses) => addresses ?? [])
      .filter((address) => address.family === "IPv4" && !address.internal)
      .map((address) => address.address);
    config.allowedDevOrigins = [
      "127.0.0.1",
      ...localNetworkHosts,
      ...(process.env.AICA005_DEV_ORIGINS?.split(",").map((origin) => origin.trim()).filter(Boolean) ?? []),
    ];
  }

  return config;
}
