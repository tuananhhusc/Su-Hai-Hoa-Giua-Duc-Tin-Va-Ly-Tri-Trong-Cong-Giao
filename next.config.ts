import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/Su-Hai-Hoa-Giua-Duc-Tin-Va-Ly-Tri-Trong-Cong-Giao" : "",
  assetPrefix: isProd ? "/Su-Hai-Hoa-Giua-Duc-Tin-Va-Ly-Tri-Trong-Cong-Giao/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
