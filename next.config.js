/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "standalone",
  // The game moved to the homepage and went from four islands to three; keep old links working.
  async redirects() {
    return [
      { source: "/play", destination: "/", permanent: true },
      { source: "/play/data", destination: "/play/career", permanent: true },
      { source: "/play/builder", destination: "/play/who", permanent: true },
      { source: "/play/sales", destination: "/play/prosper", permanent: true },
    ];
  },
};

module.exports = nextConfig;
