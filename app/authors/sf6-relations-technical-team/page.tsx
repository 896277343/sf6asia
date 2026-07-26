import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "SF6 Relations Technical Editorial Team",
  description: "Meet the team responsible for maintaining product catalogue structure, technical clarity, source fields, and project-confirmation notices.",
  alternates: { canonical: "/authors/sf6-relations-technical-team" },
};

export default function TechnicalTeamPage() {
  const url = `${siteConfig.site_domain}/authors/sf6-relations-technical-team`;
  return (
    <main className="bg-white py-16 lg:py-20">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", "@id": `${url}#team`, name: "SF6 Relations Technical Editorial Team", url, parentOrganization: { "@id": `${siteConfig.site_domain}/#organization` }, knowsAbout: ["SF6 gas handling equipment", "SF6 gas analysis", "SF6 leak detection", "SF6 density monitoring", "Hydrogen analyzers", "Hydrogen sensors"] }} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-[#eb690b]">Content owner</p>
        <h1 className="mt-5 text-4xl font-black text-[#262f33] md:text-5xl">SF6 Relations Technical Editorial Team</h1>
        <p className="mt-6 text-lg leading-8 text-[#495156]">This organizational team maintains the structure and clarity of the SF6 Relations product catalogue and selection content. It is used instead of assigning technical claims to an unnamed individual.</p>
        <section className="mt-12 border border-[#d2d3d5] bg-[#f7f8f8] p-7">
          <h2 className="text-2xl font-black text-[#262f33]">Editorial responsibilities</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-[#495156]"><li>Maintain product names, groups, applications, images, and available specification fields.</li><li>Separate catalogue facts from project-specific requirements and marketing interpretation.</li><li>Identify information that must be confirmed for the selected model, contract, and destination.</li><li>Correct outdated, inconsistent, or unsupported catalogue content when identified.</li></ul>
        </section>
        <p className="mt-8 leading-8 text-[#495156]">The team page does not claim personal engineering licenses, independent laboratory status, or third-party certification. Product suitability and document availability are confirmed during the technical inquiry.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link className="bg-[#eb690b] px-5 py-3 font-bold text-white" href="/editorial-policy">Review policy</Link><Link className="border border-[#262f33] px-5 py-3 font-bold text-[#262f33]" href="/contact">Report a content issue</Link></div>
      </div>
    </main>
  );
}
