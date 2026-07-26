import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Editorial and Technical Review Policy",
  description: "How SF6 Relations reviews product catalogue facts, selection guidance, standards references, corrections, and project-specific claims.",
  alternates: { canonical: "/editorial-policy" },
};

const steps = [
  ["Source-field review", "Product identity, group, application, images, highlights, and specifications are checked against the maintained catalogue dataset."],
  ["Technical-clarity review", "Units, terminology, selection factors, and workflow descriptions are checked for internal consistency and clear industrial meaning."],
  ["Claim boundary", "Model-specific performance, standards, certificates, project results, and destination compliance are only stated when supported; otherwise they are marked for confirmation."],
  ["Correction and maintenance", "Reported inconsistencies are reviewed and corrected in the catalogue source and affected pages. Material revisions are checked before deployment."],
] as const;

export default function EditorialPolicyPage() {
  return (
    <main className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-[#eb690b]">Trust and transparency</p>
        <h1 className="mt-5 text-4xl font-black text-[#262f33] md:text-5xl">Editorial and Technical Review Policy</h1>
        <p className="mt-6 max-w-4xl text-lg leading-8 text-[#495156]">Our goal is to make product information useful for initial technical selection without presenting unverified project-specific details as universal facts.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">{steps.map(([title, body], index) => <section key={title} className="border border-[#d2d3d5] p-7"><span className="text-sm font-black text-[#eb690b]">0{index + 1}</span><h2 className="mt-3 text-xl font-black text-[#262f33]">{title}</h2><p className="mt-3 leading-7 text-[#495156]">{body}</p></section>)}</div>
        <section className="mt-12 bg-[#f1f3f4] p-7"><h2 className="text-2xl font-black text-[#262f33]">What requires project confirmation</h2><p className="mt-4 leading-8 text-[#495156]">Final model configuration, performance under site conditions, applicable standards, declarations, inspection and calibration documents, hazardous-area suitability, commissioning, training, delivery, and warranty scope must be confirmed for the contract and destination.</p></section>
        <p className="mt-8 leading-8 text-[#495156]">Content is maintained by the <Link className="font-bold underline" href="/authors/sf6-relations-technical-team">SF6 Relations Technical Editorial Team</Link>. Corrections can be submitted through the <Link className="font-bold underline" href="/contact">contact page</Link>.</p>
      </div>
    </main>
  );
}
