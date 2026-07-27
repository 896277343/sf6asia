"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Plus, X } from "lucide-react";
import { InquiryDialog } from "@/components/inquiry/inquiry-dialog";
import { products, type Product } from "@/lib/catalogue-data";
import { getKeySpecEntries } from "@/lib/catalogue-specs";
import { cn } from "@/lib/utils";

const SERVICE_CART_SLUGS = [
  "rfa-modular-sf6-gas-cart",
  "rf051-compact-sf6-gas-recovery",
  "rf151-mid-sf6-gas-handling",
  "rf391-mega-sf6-gas-handling",
];

const quantityOptions = [
  { label: "< 40 kg", value: 30 },
  { label: "100 kg", value: 100 },
  { label: "300 kg", value: 300 },
  { label: "600 kg", value: 600 },
  { label: "> 600 kg", value: 800 },
];

export function ServiceCartSelector() {
  const [quantity, setQuantity] = useState(100);
  const [recoveryVacuum, setRecoveryVacuum] = useState("1");
  const [vacuumUnit, setVacuumUnit] = useState("mbar");
  const [compartmentPressure, setCompartmentPressure] = useState("6");
  const [pressureUnit, setPressureUnit] = useState("bar");
  const [selected, setSelected] = useState<string[]>([]);

  const candidates = useMemo(() => {
    return SERVICE_CART_SLUGS
      .map((slug) => products.find((product) => product.slug === slug))
      .filter((product): product is Product => Boolean(product))
      .sort((a, b) => scoreProduct(b, quantity) - scoreProduct(a, quantity));
  }, [quantity]);

  const selectedProducts = selected
    .map((slug) => candidates.find((product) => product.slug === slug))
    .filter((product): product is Product => Boolean(product));

  function toggleProduct(slug: string) {
    setSelected((current) => {
      if (current.includes(slug)) return current.filter((item) => item !== slug);
      if (current.length >= 3) return current;
      return [...current, slug];
    });
  }

  return (
    <div className="pb-20">
      <header className="py-12 text-center lg:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#20282d]">Find your perfect service cart in three steps</p>
        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-3 gap-3">
          <Step number="1" label="Enter parameters" active />
          <Step number="2" label="Compare up to 3 products" active={selected.length > 0} />
          <Step number="3" label="Choose product" active={selected.length > 0} />
        </div>
      </header>

      <section className="rounded-[7px] border border-[#edf0f2] bg-white p-5 shadow-[0_5px_22px_rgba(32,40,45,0.08)] sm:p-8 lg:p-12">
        <h1 className="text-3xl font-normal tracking-tight text-black">Parameters &amp; Product Selection</h1>
        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(480px,1.15fr)]">
          <div>
            <h2 className="text-2xl font-semibold text-black">Parameters</h2>
            <ParameterLabel>Amount of gas</ParameterLabel>
            <div className="mt-4 flex flex-wrap gap-3">
              {quantityOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setQuantity(option.value)}
                  className={cn(
                    "h-12 rounded-[7px] border px-4 text-sm font-semibold shadow-sm transition",
                    quantity === option.value
                      ? "border-[#515a5f] bg-[#515a5f] text-white"
                      : "border-[#cfd5d9] bg-white text-[#20282d] hover:border-[#515a5f]",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <ParameterLabel>Final recovery vacuum</ParameterLabel>
            <NumberWithUnit value={recoveryVacuum} onValue={setRecoveryVacuum} unit={vacuumUnit} onUnit={setVacuumUnit} units={["mbar", "Pa"]} />
            <p className="mt-2 text-xs text-[#8a949a]">Allowed range: ≥ 1 mbar (100 Pa)</p>

            <ParameterLabel>Gas compartment pressure</ParameterLabel>
            <NumberWithUnit value={compartmentPressure} onValue={setCompartmentPressure} unit={pressureUnit} onUnit={setPressureUnit} units={["bar", "MPa"]} />
            <p className="mt-2 text-xs text-[#8a949a]">Enter the operating pressure of the gas compartment.</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-black">Select Products</h2>
            <p className="mt-4 text-sm text-[#20282d]">Select up to 3 products for comparison</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {candidates.slice(0, 3).map((product) => {
                const active = selected.includes(product.slug);
                return (
                  <article key={product.slug} className={cn("flex min-h-[214px] flex-col items-center rounded-[7px] border px-4 py-6 text-center", active ? "border-[#515a5f] bg-[#f7f8f8]" : "border-[#e2e6e8]")}>
                    <strong className="text-base text-black">{product.article}</strong>
                    <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[#5f686d]">{product.name}</p>
                    <button type="button" onClick={() => toggleProduct(product.slug)} className={cn("mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-[3px] px-5 font-semibold tracking-wide text-white", active ? "bg-[#eb690b]" : "bg-[#515a5f] hover:bg-[#20282d]")}>
                      {active ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5 rounded-full border border-white p-0.5" />}
                      {active ? "Selected" : "Select"}
                    </button>
                    <Link href={`/products/${product.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm text-black hover:text-[#eb690b]">
                      <ArrowUpRight className="h-4 w-4" /> More details
                    </Link>
                  </article>
                );
              })}
            </div>
            {candidates[3] ? (
              <button type="button" onClick={() => toggleProduct(candidates[3].slug)} className={cn("mt-4 flex w-full items-center justify-between rounded-[6px] border p-4 text-left", selected.includes(candidates[3].slug) ? "border-[#515a5f] bg-[#f7f8f8]" : "border-[#e2e6e8]")}>
                <span><strong className="block text-sm text-black">{candidates[3].article}</strong><span className="mt-1 block text-xs text-[#5f686d]">{candidates[3].name}</span></span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold">{selected.includes(candidates[3].slug) ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{selected.includes(candidates[3].slug) ? "Remove" : "Select"}</span>
              </button>
            ) : null}
            {selected.length >= 3 ? <p className="mt-3 text-xs font-semibold text-[#eb690b]">Maximum of three products selected.</p> : null}
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-[7px] border border-[#e2e6e8] bg-white p-5 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a949a]">Step 2</p><h2 className="mt-2 text-3xl font-normal text-black">Product Comparison</h2></div>
          <p className="text-sm text-[#5f686d]">{selectedProducts.length} of 3 selected</p>
        </div>
        {selectedProducts.length ? (
          <div className="mt-7 overflow-x-auto">
            <div className={cn("grid min-w-[760px] border-l border-t border-[#e2e6e8]", selectedProducts.length === 1 ? "grid-cols-1" : selectedProducts.length === 2 ? "grid-cols-2" : "grid-cols-3")}>
              {selectedProducts.map((product) => (
                <article key={product.slug} className="border-b border-r border-[#e2e6e8] p-5">
                  <p className="text-sm font-black text-[#eb690b]">{product.article}</p>
                  <h3 className="mt-1 min-h-14 text-xl font-semibold text-black">{product.name}</h3>
                  <dl className="mt-5">
                    {getKeySpecEntries(product, 7).map(([key, value]) => (
                      <div key={key} className="border-t border-[#edf0f2] py-3"><dt className="text-[11px] font-semibold uppercase tracking-wide text-[#8a949a]">{key}</dt><dd className="mt-1 text-sm font-semibold leading-5 text-[#20282d]">{value}</dd></div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>
        ) : <p className="mt-8 rounded-[5px] bg-[#f4f6f7] p-8 text-center text-sm text-[#5f686d]">Select one to three products above to build the comparison.</p>}
      </section>

      {selectedProducts.length ? (
        <section className="mt-10 rounded-[7px] bg-[#f1f3f4] p-6 sm:p-8 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a949a]">Step 3</p>
          <h2 className="mt-2 text-3xl font-normal text-black">Choose Product</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[#5f686d]">Send the selected product and current selection parameters directly to our inquiry system.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {selectedProducts.map((product) => (
              <div key={product.slug} className="rounded-[6px] border border-[#dde2e5] bg-white p-5">
                <strong className="block text-[#20282d]">{product.article} · {product.name}</strong>
                <InquiryDialog
                  products={[product]}
                  sourcePath={`/tools/service-cart-selector?gas=${quantity}&vacuum=${encodeURIComponent(`${recoveryVacuum}-${vacuumUnit}`)}&pressure=${encodeURIComponent(`${compartmentPressure}-${pressureUnit}`)}`}
                  buttonLabel="Choose & inquire"
                  buttonClassName="mt-5 w-full"
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <p className="mt-7 text-xs leading-6 text-[#7b858b]">The selector provides an initial comparison based on gas quantity and catalogue data. Final configuration must be confirmed against gas condition, recovery endpoint, site power, storage, hoses, processing time, and applicable standards.</p>
    </div>
  );
}

function Step({ number, label, active = false }: { number: string; label: string; active?: boolean }) {
  return <div><div className={cn("font-serif text-5xl", active ? "text-[#7f8a90]" : "text-[#d2d9dd]")}>{number}</div><div className="mt-2 text-sm sm:text-base text-black">{label}</div></div>;
}

function ParameterLabel({ children }: { children: ReactNode }) {
  return <h3 className="mt-10 text-sm font-semibold text-black">{children}</h3>;
}

function NumberWithUnit({ value, onValue, unit, onUnit, units }: { value: string; onValue: (value: string) => void; unit: string; onUnit: (value: string) => void; units: string[] }) {
  return <div className="mt-3 grid grid-cols-[minmax(0,1fr)_176px] gap-3"><input type="number" min="0" step="any" value={value} onChange={(event) => onValue(event.target.value)} className="h-12 rounded-[3px] border border-[#aeb8bd] px-4 outline-none focus:border-[#515a5f]" /><select value={unit} onChange={(event) => onUnit(event.target.value)} className="h-12 rounded-[3px] border border-[#cfd5d9] bg-white px-4 outline-none">{units.map((item) => <option key={item}>{item}</option>)}</select></div>;
}

function scoreProduct(product: Product, quantity: number) {
  if (product.slug === "rfa-modular-sf6-gas-cart") return quantity < 40 ? 100 : quantity <= 100 ? 70 : 20;
  if (product.slug === "rf051-compact-sf6-gas-recovery") return quantity < 40 ? 90 : quantity <= 100 ? 95 : quantity <= 300 ? 55 : 25;
  if (product.slug === "rf151-mid-sf6-gas-handling") return quantity <= 100 ? 75 : quantity <= 300 ? 100 : quantity <= 600 ? 85 : 55;
  if (product.slug === "rf391-mega-sf6-gas-handling") return quantity < 40 ? 35 : quantity <= 100 ? 80 : quantity <= 600 ? 105 : 100;
  return 0;
}
