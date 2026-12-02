/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/rapat",
        destination: "https://meet.google.com/pvq-onvj-ria",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
