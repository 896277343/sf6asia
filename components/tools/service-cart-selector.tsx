"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Gauge, RotateCcw, Send } from "lucide-react";
import { products, type Product } from "@/lib/catalogue-data";
import { getKeySpecEntries } from "@/lib/catalogue-specs";
import { buildInquiryUrl } from "@/lib/inquiry-url";

type WorkType = "complete" | "recovery" | "filling" | "regeneration" | "mixed-gas";

const selectionProfiles = {
  complete: {
    label: "Complete gas handling",
    slugs: ["rfa-modular-sf6-gas-cart", "rf051-compact-sf6-gas-recovery", "rf151-mid-sf6-gas-handling", "rf391-mega-sf6-gas-handling"],
  },
  recovery: {
    label: "Recovery and evacuation",
    slugs: ["rfa-modular-sf6-gas-cart", "rf051-compact-sf6-gas-recovery", "rf151-mid-sf6-gas-handling", "rf391-mega-sf6-gas-handling"],
  },
  filling: {
    label: "Evacuation and refilling",
    slugs: ["sf6-gas-filling-cart", "rfa-modular-sf6-gas-cart", "rf151-mid-sf6-gas-handling"],
  },
  regeneration: {
    label: "Recovery and regeneration",
    slugs: ["sf6-regeneration", "rf151-mid-sf6-gas-handling", "rf391-mega-sf6-gas-handling"],
  },
  "mixed-gas": {
    label: "SF6/N2 mixed-gas separation",
    slugs: ["rf151m-mixed-gas-recovery-separation"],
  },
} satisfies Record<WorkType, { label: string; slugs: string[] }>;

export function ServiceCartSelector() {
  const [quantity, setQuantity] = useState(30);
  const [workType, setWorkType] = useState<WorkType>("complete");
  const [sitePriority, setSitePriority] = useState("balanced");

  const recommendations = useMemo(() => {
    const profileProducts = selectionProfiles[workType].slugs
      .map((slug) => products.find((product) => product.slug === slug))
      .filter((product): product is Product => Boolean(product));

    return profileProducts
      .map((product) => ({ product, score: scoreProduct(product, quantity, sitePriority), reason: getReason(product, quantity, workType) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [quantity, sitePriority, workType]);

  const reset = () => {
    setQuantity(30);
    setWorkType("complete");
    setSitePriority("balanced");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[390px_minmax(0,1fr)]">
      <section className="h-fit border border-[#d2d3d5] bg-[#f1f3f4] p-6 lg:sticky lg:top-24">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#eb690b]">Step 1 · Enter requirements</p>
        <h2 className="mt-3 text-2xl font-black text-[#262f33]">Project conditions</h2>

        <label className="mt-7 block">
          <span className="text-sm font-black text-[#262f33]">SF6 gas quantity</span>
          <span className="mt-2 flex items-center border border-[#bfc8ce] bg-white focus-within:border-[#eb690b]">
            <input type="number" min="1" max="2000" step="1" value={quantity} onChange={(event) => setQuantity(clampQuantity(event.target.value))} className="h-14 min-w-0 flex-1 bg-transparent px-4 text-xl font-black text-[#262f33] outline-none" />
            <span className="border-l border-[#d2d3d5] px-4 font-black text-[#495156]">kg</span>
          </span>
          <input aria-label="SF6 gas quantity slider" type="range" min="1" max="500" step="1" value={Math.min(quantity, 500)} onChange={(event) => setQuantity(Number(event.target.value))} className="mt-4 w-full accent-[#eb690b]" />
          <span className="mt-1 flex justify-between text-xs text-[#697278]"><span>1 kg</span><span>500+ kg</span></span>
        </label>

        <label className="mt-6 block">
          <span className="text-sm font-black text-[#262f33]">Primary work</span>
          <select value={workType} onChange={(event) => setWorkType(event.target.value as WorkType)} className="mt-2 h-14 w-full border border-[#bfc8ce] bg-white px-4 font-bold text-[#262f33] outline-none focus:border-[#eb690b]">
            {Object.entries(selectionProfiles).map(([value, profile]) => <option key={value} value={value}>{profile.label}</option>)}
          </select>
        </label>

        <label className="mt-6 block">
          <span className="text-sm font-black text-[#262f33]">Site priority</span>
          <select value={sitePriority} onChange={(event) => setSitePriority(event.target.value)} className="mt-2 h-14 w-full border border-[#bfc8ce] bg-white px-4 font-bold text-[#262f33] outline-none focus:border-[#eb690b]">
            <option value="balanced">Balanced configuration</option>
            <option value="compact">Compact transport and site access</option>
            <option value="capacity">High capacity and processing speed</option>
          </select>
        </label>

        <button type="button" onClick={reset} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 border border-[#262f33] bg-white text-sm font-black uppercase text-[#262f33] hover:bg-[#e7eaec]"><RotateCcw className="h-4 w-4" />Reset</button>
      </section>

      <section>
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#eb690b]">Step 2 · Compare up to 3 products</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><h2 className="text-3xl font-black text-[#262f33]">Recommended equipment</h2><p className="mt-2 text-sm leading-6 text-[#495156]">Initial match for {quantity} kg · {selectionProfiles[workType].label}</p></div>
          <span className="w-fit bg-[#262f33] px-4 py-2 text-sm font-black text-white">{recommendations.length} matches</span>
        </div>

        <div className="mt-7 grid gap-5 xl:grid-cols-3">
          {recommendations.map(({ product, reason }, index) => (
            <article key={product.slug} className="flex min-w-0 flex-col border border-[#d2d3d5] bg-white shadow-[0_8px_24px_rgba(38,47,51,0.07)]">
              <div className="relative aspect-[1.2/1] border-b border-[#d2d3d5] bg-[#f7f8f8]">
                <Image src={product.image} alt={product.name} fill sizes="(max-width: 1280px) 100vw, 33vw" className="object-contain p-5" />
                <span className="absolute left-4 top-4 bg-[#eb690b] px-3 py-2 text-xs font-black uppercase text-white">Match {index + 1}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-black uppercase tracking-wide text-[#eb690b]">{product.article}</p>
                <h3 className="mt-2 text-xl font-black leading-7 text-[#262f33]">{product.name}</h3>
                <p className="mt-4 border-l-4 border-[#a2c037] bg-[#f1f3f4] p-3 text-sm leading-6 text-[#495156]">{reason}</p>
                <dl className="mt-5 grid gap-2">{getKeySpecEntries(product, 7).map(([key, value]) => <div key={key} className="grid grid-cols-[0.8fr_1.2fr] gap-3 border-b border-[#e5e9eb] py-2 text-xs"><dt className="font-black uppercase text-[#697278]">{key}</dt><dd className="break-words font-bold leading-5 text-[#262f33]">{value}</dd></div>)}</dl>
                <ul className="mt-5 grid gap-2">{product.highlights.slice(0, 3).map((highlight) => <li key={highlight} className="flex gap-2 text-xs leading-5 text-[#495156]"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7f9f18]" />{highlight}</li>)}</ul>
                <div className="mt-auto grid gap-2 pt-6">
                  <Link href={`/products/${product.slug}`} className="inline-flex h-11 items-center justify-center gap-2 border border-[#262f33] font-black text-[#262f33] hover:bg-[#f1f3f4]">Product details <ArrowRight className="h-4 w-4" /></Link>
                  <a href={buildInquiryUrl({ product, subject: `Service cart selection for ${quantity} kg SF6`, sourcePath: "/tools/service-cart-selector" })} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 bg-[#eb690b] font-black text-white hover:bg-[#c95608]"><Send className="h-4 w-4" />Send inquiry</a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex gap-3 border-l-4 border-[#eb690b] bg-[#fff7f1] p-5 text-sm leading-7 text-[#495156]"><Gauge className="mt-1 h-5 w-5 shrink-0 text-[#eb690b]" /><p><strong className="text-[#262f33]">Selection notice:</strong> This tool provides an initial catalogue match, not a guaranteed performance calculation. Final selection must confirm compartment volume, operating pressure, recovery endpoint, contamination, power supply, storage method, hoses, site access, standards, and required processing time.</p></div>
      </section>
    </div>
  );
}

function clampQuantity(value: string) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 1;
  return Math.max(1, Math.min(2000, parsed));
}

function scoreProduct(product: Product, quantity: number, priority: string) {
  let score = 50;
  if (product.slug === "rfa-modular-sf6-gas-cart") score += quantity <= 50 ? 45 : quantity <= 100 ? 10 : -20;
  if (product.slug === "rf051-compact-sf6-gas-recovery") score += quantity <= 50 ? 40 : quantity <= 100 ? 15 : -15;
  if (product.slug === "rf151-mid-sf6-gas-handling") score += quantity > 30 && quantity <= 180 ? 42 : quantity <= 300 ? 22 : 5;
  if (product.slug === "rf391-mega-sf6-gas-handling") score += quantity >= 50 && quantity <= 400 ? 48 : quantity > 400 ? 35 : 8;
  if (product.slug === "sf6-gas-filling-cart") score += quantity <= 100 ? 35 : 10;
  if (product.slug === "sf6-regeneration") score += 45;
  if (product.slug === "rf151m-mixed-gas-recovery-separation") score += 50;
  if (priority === "compact" && ["rfa-modular-sf6-gas-cart", "rf051-compact-sf6-gas-recovery"].includes(product.slug)) score += 20;
  if (priority === "capacity" && ["rf151-mid-sf6-gas-handling", "rf391-mega-sf6-gas-handling", "sf6-regeneration"].includes(product.slug)) score += 20;
  return score;
}

function getReason(product: Product, quantity: number, workType: WorkType) {
  if (product.slug === "rfa-modular-sf6-gas-cart") return `Modular option for small compartments; the catalogue positions the RFA series for 0–50 kg gas quantities and transport-sensitive field work.`;
  if (product.slug === "rf051-compact-sf6-gas-recovery") return "Compact recovery platform with configurable control, vacuum pump, and storage-tank options for field maintenance.";
  if (product.slug === "rf151-mid-sf6-gas-handling") return `Medium-capacity platform for broader recovery, evacuation, refilling, and cylinder-handling workflows around a ${quantity} kg project.`;
  if (product.slug === "rf391-mega-sf6-gas-handling") return quantity > 400 ? "Largest catalogue platform. More than 400 kg requires engineering review, batch planning, or a customized system." : "High-capacity platform explicitly positioned for 50–400 kg SF6 handling and large GIS maintenance.";
  if (product.slug === "sf6-regeneration") return "Dedicated recovery and regeneration route when gas purification and verified reuse are primary requirements.";
  if (product.slug === "rf151m-mixed-gas-recovery-separation") return "Dedicated equipment for SF6/N2 mixed-gas recovery, membrane separation, and SF6 reuse.";
  if (workType === "filling") return "Focused evacuation and controlled refilling option when full recovery capacity is not the primary requirement.";
  return product.summary;
}
