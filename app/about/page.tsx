import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Factory, Gauge, SearchCheck } from "lucide-react";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "About SF6 Relations",
  description:
    "Learn how SF6 Relations supports equipment selection for SF6 gas handling, analysis, monitoring, recovery, and hydrogen applications.",
  alternates: { canonical: "/about" },
};

const capabilities = [
  ["Application-led selection", "Browse equipment by gas type, maintenance task, measuring requirement, and installation scenario.", SearchCheck],
  ["Comparable technical data", "Review practical parameters such as flow, recovery speed, vacuum level, measuring range, and response time.", Gauge],
  ["Industrial product scope", "Explore gas handling, analysis, leak detection, monitoring, purification, regeneration, filling, and connection equipment.", Factory],
] as const;

export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="bg-[#262f33] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#eb690b]">About SF6 Relations</p>
          <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">Technical product discovery for SF6 and hydrogen gas systems</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#e4e8ec]">
            SF6 Relations provides a product catalogue and inquiry channel for industrial gas handling, measurement,
            detection, monitoring, recovery, purification, and supporting equipment.
          </p>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <h2 className="text-3xl font-black text-[#262f33]">How we help technical buyers</h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#495156]">
            The site helps utilities, switchgear and GIS teams, maintenance providers, and industrial hydrogen users
            identify suitable equipment before starting a technical inquiry.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {capabilities.map(([title, body, Icon]) => (
              <article key={title} className="border border-[#d2d3d5] bg-[#f1f3f4] p-6">
                <Icon className="h-9 w-9 text-[#eb690b]" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-black text-[#262f33]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#495156]">{body}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-6 border-t border-[#d2d3d5] pt-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-black text-[#262f33]">Company contact</h2>
              <address className="mt-4 not-italic leading-8 text-[#495156]">
                {siteConfig.site_address.street}<br />
                {siteConfig.site_address.locality}, {siteConfig.site_address.region}, China
              </address>
            </div>
            <div className="flex flex-wrap items-start gap-3 md:justify-end">
              <Link className="inline-flex items-center gap-2 bg-[#eb690b] px-5 py-3 font-bold text-white" href="/products">Browse products <ArrowRight className="h-4 w-4" /></Link>
              <Link className="inline-flex items-center gap-2 border border-[#262f33] px-5 py-3 font-bold text-[#262f33]" href="/contact">Contact us <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
