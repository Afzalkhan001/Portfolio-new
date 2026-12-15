/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // renamed projects — keep old links working
      { source: "/work/shortly", destination: "/work/dailymattr-newsletter", permanent: true },
      { source: "/work/pixagent", destination: "/work/pixie", permanent: true },
    ];
  },
};

export default nextConfig;
