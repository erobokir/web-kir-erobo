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
       {
        source: "/kti",
        destination:
          "https://drive.google.com/drive/folders/1N06RNHPeVKFa65qQyyIw_s895dmSZaAn",
        permanent: false,
      },
       {
        source: "/essay",
        destination:
          "https://drive.google.com/drive/folders/1aK-W-XFVJ6PpBKb_z_RIw4U1uAo1FYXy",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
