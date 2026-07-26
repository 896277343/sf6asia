import type { Metadata } from "next";
import { ServiceCartSelector } from "@/components/tools/service-cart-selector";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "SF6 Service Cart Selection Tool",
  description: "Enter SF6 gas quantity and project requirements to compare suitable Relations service carts and their catalogue parameters.",
  alternates: { canonical: "/tools/service-cart-selector" },
};

export default function ServiceCartSelectorPage() {
  const url = `${siteConfig.site_domain}/tools/service-cart-selector`;
  return (
    <main className="bg-[#fbfcfc]">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: "SF6 Service Cart Selection Tool", description: metadata.description, url, applicationCategory: "BusinessApplication", operatingSystem: "Web browser", provider: { "@id": `${siteConfig.site_domain}/#organization` } }} />
      <section><div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10"><ServiceCartSelector /></div></section>
    </main>
  );
}
