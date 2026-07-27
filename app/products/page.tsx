import type { Metadata } from "next";
import { CatalogueApp } from "@/components/catalogue/catalogue-app";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { productTopics } from "@/lib/product-topics";

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const hasFilters = Object.keys(await searchParams).length > 0;
  return {
    title: "Find SF6 and Hydrogen Products | SF6 Relations",
    description: "Search and filter SF6 gas handling, hydrogen sensors, hydrogen analyzers, monitoring, regeneration, fittings, and gas safety products.",
    alternates: { canonical: "/products" },
    robots: hasFilters ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default function FinderPage() {
  return (
    <main>
      <section className="bg-[#f1f3f4] py-10">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <nav className="text-sm text-[#495156]">
            <a href="/" className="hover:text-[#eb690b]">Home</a>
            <span className="mx-2 text-[#cbd3da]">/</span>
            <b className="border-l-4 border-[#cbd3da] pl-3 text-[#262f33]">Find product</b>
          </nav>
        </div>
      </section>
      <CatalogueApp />
      <section id="technical-applications" className="scroll-mt-24 border-t border-[#d2d3d5] bg-white py-14">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <h2 className="text-3xl font-black text-[#262f33]">Browse by Technical Application</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#495156]">Use these stable topic pages for selection guidance, comparison factors, FAQs, and related equipment.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {productTopics.map((topic) => (
              <Link key={topic.slug} href={`/solutions/${topic.slug}`} className="group border border-[#d2d3d5] bg-[#f7f8f8] p-5 transition hover:border-[#eb690b] hover:bg-white">
                <h3 className="font-black leading-6 text-[#262f33] group-hover:text-[#c95608]">{topic.shortTitle}</h3>
                <p className="mt-3 text-sm leading-6 text-[#495156]">{topic.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black">Selection guide <ArrowRight className="h-4 w-4 text-[#eb690b]" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
