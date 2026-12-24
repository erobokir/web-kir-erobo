/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/feedback",
        destination:
          "https://docs.google.com/forms/d/e/1FAIpQLSdz1v3kugKjqmNuIbjX-3_3lLBUqkJ0e95b3YBc0RJDog4HUg/viewform",
        permanent: false,
      },
      {
        source: "/discord",
        destination:
          "https://discord.gg/28E5Bwthk",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
