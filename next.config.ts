import type { NextConfig } from "next";

const wordpressHostname = process.env.WORDPRESS_HOSTNAME;
const wordpressUrl = process.env.WORDPRESS_URL;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      ...(wordpressHostname
        ? [
            {
              protocol: "https" as const,
              hostname: wordpressHostname,
              port: "",
              pathname: "/**",
            },
          ]
        : []),
      {
        protocol: "https",
        hostname: "www.sf6relations.com",
        port: "",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "www.sf6relations.com",
        port: "",
        pathname: "/wp-content/**",
      },
    ],
  },
  async redirects() {
    const redirects: NonNullable<Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>> = [
      {
        source: "/productcatalogue/finder",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/productcatalogue/article/:slug",
        destination: "/products/:slug",
        permanent: true,
      },
    ];

    if (wordpressUrl) redirects.push(
      {
        source: "/admin",
        destination: `${wordpressUrl}/wp-admin`,
        permanent: true,
      },
    );

    return redirects;
  },
};

export default nextConfig;
