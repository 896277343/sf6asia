"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import { CheckCircle2, Loader2, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";

type InquiryProduct = {
  article?: string;
  name: string;
  slug?: string;
};

type InquiryDialogProps = {
  products: InquiryProduct[];
  sourcePath: string;
  buttonLabel?: string;
  buttonClassName?: string;
};

export function InquiryDialog({
  products,
  sourcePath,
  buttonLabel = "Send inquiry",
  buttonClassName,
}: InquiryDialogProps) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const productLabel = products.map((product) => [product.article, product.name].filter(Boolean).join(" - ")).join("; ");
  const sourceUrl = new URL(sourcePath, "https://sf6.asia").toString();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setError("");
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          products: productLabel,
          sourceUrl,
        }),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) throw new Error(result.message || "Submission failed. Please try again.");
      setStatus("success");
      form.reset();
    } catch (submissionError) {
      setStatus("error");
      setError(submissionError instanceof Error ? submissionError.message : "Submission failed. Please try again.");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setStatus("idle");
          setOpen(true);
        }}
        className={cn(
          "inline-flex h-[52px] items-center justify-center gap-2 rounded-[4px] bg-[#20282d] px-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-[#4d565b]",
          buttonClassName,
        )}
      >
        <Send className="h-5 w-5" />
        {buttonLabel}
      </button>

      {open ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#11181c]/70 p-4" role="presentation" onMouseDown={() => setOpen(false)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="my-auto w-full max-w-2xl rounded-[6px] bg-white shadow-2xl"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#d8dde0] px-5 py-5 sm:px-7">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#eb690b]">Product inquiry</p>
                <h2 id={titleId} className="mt-2 text-2xl font-black text-[#20282d]">Request product information</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close inquiry form" className="rounded-full p-2 text-[#4d565b] hover:bg-[#eef2f4]">
                <X className="h-5 w-5" />
              </button>
            </div>

            {status === "success" ? (
              <div className="px-6 py-12 text-center sm:px-10">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#7f9f18]" />
                <h3 className="mt-4 text-2xl font-black text-[#20282d]">Inquiry submitted</h3>
                <p className="mt-2 text-sm leading-6 text-[#4d565b]">Thank you. Our team will reply to your email as soon as possible.</p>
                <button type="button" onClick={() => setOpen(false)} className="mt-7 h-11 rounded-[4px] bg-[#20282d] px-7 font-black text-white">Close</button>
              </div>
            ) : (
              <form onSubmit={submitInquiry} className="grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-7">
                <label className="block">
                  <span className="mb-2 block text-sm font-black text-[#20282d]">Name <span className="text-[#eb690b]">*</span></span>
                  <input name="name" required minLength={2} maxLength={30} autoComplete="name" className="h-12 w-full rounded-[3px] border border-[#bfc8ce] px-4 outline-none focus:border-[#eb690b]" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-black text-[#20282d]">Contact email <span className="text-[#eb690b]">*</span></span>
                  <input name="email" type="email" required autoComplete="email" className="h-12 w-full rounded-[3px] border border-[#bfc8ce] px-4 outline-none focus:border-[#eb690b]" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm font-black text-[#20282d]">Current product</span>
                  <input value={productLabel} readOnly className="h-12 w-full rounded-[3px] border border-[#d8dde0] bg-[#f1f3f4] px-4 font-semibold text-[#4d565b]" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm font-black text-[#20282d]">Message <span className="text-[#eb690b]">*</span></span>
                  <textarea name="message" required minLength={5} maxLength={2000} defaultValue={`Please send specifications, quotation, delivery time, and configuration options for ${productLabel}.`} rows={5} className="w-full rounded-[3px] border border-[#bfc8ce] px-4 py-3 outline-none focus:border-[#eb690b]" />
                </label>
                {status === "error" ? <p className="sm:col-span-2 rounded-[3px] bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
                <button disabled={status === "submitting"} type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-[4px] bg-[#eb690b] px-7 font-black uppercase tracking-wide text-white hover:bg-[#c95608] disabled:cursor-wait disabled:opacity-70 sm:col-span-2">
                  {status === "submitting" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                  {status === "submitting" ? "Submitting" : "Submit inquiry"}
                </button>
              </form>
            )}
          </section>
        </div>
      ) : null}
    </>
  );
}
