import "./globals.css";

import { Inter as FontSans } from "next/font/google";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Analytics } from "@vercel/analytics/react";

import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";

import type { Metadata } from "next";

const font = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "SF6 Gas Handling & Hydrogen Equipment | SF6 Relations",
    template: "%s | SF6 Relations",
  },
  description:
    "SF6 and hydrogen gas equipment catalogue for product search, technical review, favorites, and inquiry workflows.",
  metadataBase: new URL(siteConfig.site_domain),
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: siteConfig.site_name,
    url: siteConfig.site_domain,
    title: "SF6 Gas Handling & Hydrogen Equipment | SF6 Relations",
    description: siteConfig.site_description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={cn("min-h-screen font-sans antialiased", font.variable)}>
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${siteConfig.site_domain}/#organization`,
              name: siteConfig.site_name,
              url: siteConfig.site_domain,
              logo: `${siteConfig.site_domain}/logo.svg`,
              email: siteConfig.site_email,
              address: {
                "@type": "PostalAddress",
                streetAddress: siteConfig.site_address.street,
                addressLocality: siteConfig.site_address.locality,
                addressRegion: siteConfig.site_address.region,
                addressCountry: siteConfig.site_address.country,
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "sales and technical support",
                  email: siteConfig.site_email,
                  availableLanguage: ["English", "Chinese"],
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${siteConfig.site_domain}/#website`,
              name: siteConfig.site_name,
              url: siteConfig.site_domain,
              publisher: { "@id": `${siteConfig.site_domain}/#organization` },
              inLanguage: "en",
            },
          ]}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Nav />
          {children}
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
