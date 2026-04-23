/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.watchOptions = {
      ...(config.watchOptions ?? {}),
      ignored: [
        // Windows protected folders that can cause Watchpack EINVAL
        "**/System Volume Information/**",
        "**/$RECYCLE.BIN/**",
        "**/Recovery/**",
        "**/Documents and Settings/**",
        // Also ignore node_modules explicitly
        "**/node_modules/**"
      ]
    };
    return config;
  }
};

export default nextConfig;
