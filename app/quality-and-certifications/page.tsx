import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Quality and Technical Documentation",
  description: "Review the SF6 Relations process for application confirmation, product specifications, quality documentation, inspection, and support.",
  alternates: { canonical: "/quality-and-certifications" },
};

const process = [
  ["1", "Application review", "We review the gas type, operating conditions, capacity, measuring requirement, and intended use."],
  ["2", "Specification confirmation", "The selected model, configuration, accessories, utilities, and relevant technical parameters are confirmed."],
  ["3", "Documentation review", "Available manuals, drawings, data sheets, test information, and compliance documents are identified for the product."],
  ["4", "Order and support scope", "Inspection, commissioning, training, spare parts, and after-sales requirements are agreed according to project scope."],
] as const;

export default function QualityPage() {
  return (
    <main className="bg-white">
      <section className="bg-[#262f33] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#eb690b]">Quality and documentation</p>
          <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">Confirming the Right Product and Evidence for Each Project</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#e4e8ec]">Quality requirements depend on the product model, application, destination, and contract. Our process puts those requirements into the technical review before an order is finalized.</p>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <h2 className="text-3xl font-black text-[#262f33]">Technical Review Process</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {process.map(([number, title, body]) => (
              <article key={number} className="border border-[#d2d3d5] p-7">
                <div className="flex h-10 w-10 items-center justify-center bg-[#eb690b] text-lg font-black text-white">{number}</div>
                <h3 className="mt-5 text-xl font-black text-[#262f33]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#495156]">{body}</p>
              </article>
            ))}
          </div>
          <aside className="mt-12 border-l-4 border-[#eb690b] bg-[#f1f3f4] p-7">
            <h2 className="text-2xl font-black text-[#262f33]">Standards and Certificates</h2>
            <p className="mt-4 leading-8 text-[#495156]">Standards, declarations, inspection records, and certificate availability vary by product, model, configuration, and destination market. Required documents should be listed in the inquiry and confirmed in writing before purchase.</p>
          </aside>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link className="bg-[#eb690b] px-5 py-3 font-bold text-white" href="/contact">Discuss documentation requirements</Link>
            <Link className="border border-[#262f33] px-5 py-3 font-bold text-[#262f33]" href="/products">Browse products</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
