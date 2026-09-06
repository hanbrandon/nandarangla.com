import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      ...[
        "/wp-content/uploads/2023/12/NANDARANG-RESTAURANT-BAR-KOREATOWN-MENU-2024.pdf",
        "/wp-content/uploads/2023/12/NANDARANG-RESTAURANT-BAR-KOREATOWN-DINNER-MENU-2024.pdf",
        "/wp-content/uploads/2023/12/NANDARANG-RESTAURANT-BAR-KOREATOWN-LUNCH-MENU-2024.pdf",
      ].map((source) => ({
        source,
        destination: "/menu.pdf",
        permanent: true,
      })),
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.nandarangla.com",
          },
        ],
        destination: "https://nandarangla.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    const securityHeaders = [
      {
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains; preload",
      },
      {
        key: "Content-Security-Policy",
        value:
          "default-src 'self'; base-uri 'self'; frame-ancestors 'self'; object-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; font-src 'self' data: https:; connect-src 'self' https:; frame-src https:; form-action 'self' https://order.online;",
      },
      {
        key: "X-Frame-Options",
        value: "SAMEORIGIN",
      },
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(self)",
      },
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
