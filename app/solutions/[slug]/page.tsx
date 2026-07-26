import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { getProductTopic, getProductsForTopic, productTopics } from "@/lib/product-topics";
import { siteConfig } from "@/site.config";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return productTopics.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const topic = getProductTopic((await params).slug);
  if (!topic) return {};
  return {
    title: topic.title,
    description: topic.description,
    alternates: { canonical: `/solutions/${topic.slug}` },
    openGraph: { title: topic.title, description: topic.description, url: `/solutions/${topic.slug}`, type: "website" },
  };
}

export default async function ProductTopicPage({ params }: PageProps) {
  const topic = getProductTopic((await params).slug);
  if (!topic) notFound();
  const topicProducts = getProductsForTopic(topic);
  const url = `${siteConfig.site_domain}/solutions/${topic.slug}`;
  const schema = [
    { "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${url}#page`, name: topic.title, description: topic.description, url, isPartOf: { "@id": `${siteConfig.site_domain}/#website` }, mainEntity: { "@type": "ItemList", itemListElement: topicProducts.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: `${siteConfig.site_domain}/products/${product.slug}` })) } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: topic.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.site_domain }, { "@type": "ListItem", position: 2, name: "Solutions", item: `${siteConfig.site_domain}/products` }, { "@type": "ListItem", position: 3, name: topic.shortTitle, item: url }] },
  ];

  return (
    <main className="bg-white">
      <JsonLd data={schema} />
      <section className="bg-[#262f33] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <nav className="flex items-center gap-2 text-sm text-[#d8dde0]"><Link href="/">Home</Link><ChevronRight className="h-4 w-4" /><Link href="/products">Products</Link><ChevronRight className="h-4 w-4" /><span>{topic.shortTitle}</span></nav>
          <h1 className="mt-7 max-w-4xl text-4xl font-black leading-tight md:text-5xl">{topic.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#e4e8ec]">{topic.description}</p>
        </div>
      </section>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-4xl space-y-4 text-base leading-8 text-[#495156]">{topic.intro.map((p) => <p key={p}>{p}</p>)}</div>
          <h2 className="mt-12 text-3xl font-black text-[#262f33]">Selection factors</h2>
          <div className="mt-6 overflow-x-auto border border-[#d2d3d5]">
            <table className="min-w-full text-left text-sm"><thead className="bg-[#262f33] text-white"><tr><th className="px-5 py-4">Factor</th><th className="px-5 py-4">What to confirm</th></tr></thead><tbody>{topic.selection.map(([factor, detail]) => <tr key={factor} className="border-t border-[#d2d3d5]"><th className="px-5 py-4 text-[#262f33]">{factor}</th><td className="px-5 py-4 leading-7 text-[#495156]">{detail}</td></tr>)}</tbody></table>
          </div>
          <h2 className="mt-14 text-3xl font-black text-[#262f33]">Related products</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{topicProducts.map((product) => <Link key={product.slug} href={`/products/${product.slug}`} className="group border border-[#d2d3d5] bg-white p-4 transition hover:border-[#eb690b] hover:shadow-lg"><div className="relative aspect-square bg-[#f7f8f8]"><Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-contain p-3" /></div><p className="mt-4 text-xs font-black uppercase tracking-wide text-[#eb690b]">{product.article}</p><h3 className="mt-2 font-black leading-6 text-[#262f33] group-hover:text-[#c95608]">{product.name}</h3><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold">View product <ArrowRight className="h-4 w-4" /></span></Link>)}</div>
          <h2 className="mt-14 text-3xl font-black text-[#262f33]">Frequently asked questions</h2>
          <div className="mt-6 grid gap-4">{topic.faqs.map(([question, answer]) => <details key={question} className="group border border-[#d2d3d5] p-5"><summary className="cursor-pointer list-none font-black text-[#262f33]">{question}</summary><p className="mt-4 leading-7 text-[#495156]">{answer}</p></details>)}</div>
          <aside className="mt-12 border-l-4 border-[#eb690b] bg-[#f1f3f4] p-6"><div className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#7f9f18]" /><p className="leading-7 text-[#495156]">Standards, certificates, test records, and configuration availability vary by model and destination. List required documents in your inquiry and confirm them in writing before purchase.</p></div></aside>
        </div>
      </section>
    </main>
  );
}
