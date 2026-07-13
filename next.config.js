/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'sajjadalam.dev' },
    ],
  },
};

module.exports = nextConfig;
