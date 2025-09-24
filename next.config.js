/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",

  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },

  async redirects() {
    return [
      {
        source: "/encyclopedia/:path*",
        destination: "/",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/encyclopedia/:path*",
          destination: "/",
        },
      ],
    };
  },
};

module.exports = nextConfig;
