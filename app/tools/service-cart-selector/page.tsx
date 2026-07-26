import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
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
    <main className="bg-white">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: "SF6 Service Cart Selection Tool", description: metadata.description, url, applicationCategory: "BusinessApplication", operatingSystem: "Web browser", provider: { "@id": `${siteConfig.site_domain}/#organization` } }} />
      <section className="bg-[#262f33] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10">
          <nav className="flex items-center gap-2 text-sm text-[#d8dde0]"><Link href="/">Home</Link><ChevronRight className="h-4 w-4" /><span>Tools</span><ChevronRight className="h-4 w-4" /><span>Service cart selector</span></nav>
          <p className="mt-8 text-sm font-black uppercase tracking-[0.22em] text-[#eb690b]">SF6 equipment selection tool</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight md:text-5xl">Find a suitable SF6 service cart by gas quantity</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#e4e8ec]">Enter the SF6 gas quantity, primary work, and site priority to compare up to three catalogue products and their available parameters.</p>
        </div>
      </section>
      <section className="py-14 lg:py-20"><div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10"><ServiceCartSelector /></div></section>
    </main>
  );
}
