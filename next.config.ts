import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // Match common card widths and the capped desktop hero, without upscaling
    // smaller photographs just to reach the default 640/1920px candidates.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 400, 480, 560],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048, 3840],
  },
};
export default config;
