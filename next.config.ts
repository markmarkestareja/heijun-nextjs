import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep URLs from the old PHP site (heijunhotelsup.com) working after the switch.
  async redirects() {
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/index", destination: "/", permanent: true },
      { source: "/about.php", destination: "/about", permanent: true },
      { source: "/contact.php", destination: "/contact", permanent: true },
      // The branch pages were removed; send their old URLs to the contact page.
      { source: "/locations/:path*", destination: "/contact", permanent: true },
      // Dispensers now live only under Housekeeping.
      {
        source: "/product/lobby-products/hotel-dispensers",
        destination: "/product/housekeeping/hotel-dispensers",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
