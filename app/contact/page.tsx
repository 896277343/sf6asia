import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/site.config";
import { InquiryDialog } from "@/components/inquiry/inquiry-dialog";

export const metadata: Metadata = {
  title: "Contact SF6 Relations",
  description: "Contact SF6 Relations for SF6 and hydrogen equipment selection, technical documentation, quotations, and application support.",
  alternates: { canonical: "/contact" },
};

const inquiryDetails = [
  "Gas type and application",
  "Equipment or switchgear model",
  "Required flow, pressure, range, or capacity",
  "Power supply and destination country",
  "Required quantity and expected delivery schedule",
];

export default function ContactPage() {
  return (
    <main className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-[#eb690b]">Contact</p>
        <h1 className="mt-5 text-4xl font-black text-[#262f33] md:text-5xl">Start a Technical Product Inquiry</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#495156]">Contact our sales and technical support channel for product matching, documentation, quotations, and application questions.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="border border-[#d2d3d5] p-7">
            <Mail className="h-9 w-9 text-[#eb690b]" aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-black text-[#262f33]">Email</h2>
            <p className="mt-4 font-bold text-[#c95608]">{siteConfig.site_email}</p>
          </section>
          <section className="border border-[#d2d3d5] p-7">
            <MapPin className="h-9 w-9 text-[#eb690b]" aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-black text-[#262f33]">Address</h2>
            <address className="mt-4 not-italic leading-8 text-[#495156]">
              {siteConfig.site_address.street}<br />
              {siteConfig.site_address.locality}, {siteConfig.site_address.region}, China
            </address>
          </section>
        </div>
        <section className="mt-12 bg-[#f1f3f4] p-7 md:p-10">
          <h2 className="text-2xl font-black text-[#262f33]">Information That Helps Us Review Your Request</h2>
          <ul className="mt-6 grid list-disc gap-3 pl-5 text-[#495156] md:grid-cols-2">
            {inquiryDetails.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <p className="mt-7 text-sm leading-7 text-[#495156]">Product specifications, standards, documentation, and delivery terms are confirmed for the selected model and destination during the inquiry process.</p>
        </section>
        <div className="mt-10 flex flex-wrap gap-3">
          <InquiryDialog products={[{ name: "Technical product inquiry" }]} sourcePath="/contact" buttonClassName="h-12 rounded-none bg-[#eb690b] px-5 normal-case tracking-normal hover:bg-[#c95608]" />
          <Link className="border border-[#262f33] px-5 py-3 font-bold text-[#262f33]" href="/products">Browse products</Link>
        </div>
      </div>
    </main>
  );
}
