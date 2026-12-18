// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
// }

// module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // iOS universal links: Apple expects the association file (no extension) as JSON.
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets-test.elred.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "assets-pretest.elred.io",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;
