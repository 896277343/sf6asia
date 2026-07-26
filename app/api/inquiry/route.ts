import { NextResponse } from "next/server";

type InquiryRequest = {
  name?: string;
  email?: string;
  message?: string;
  products?: string;
  sourceUrl?: string;
};

export async function POST(request: Request) {
  const endpoint = process.env.INQUIRY_ENDPOINT || "https://inquiry.sf6sf6.com/updata.php";

  const body = (await request.json()) as InquiryRequest;
  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const productLabel = body.products?.trim() || "General product inquiry";

  if (name.length < 2 || name.length > 30 || !email || message.length < 5 || message.length > 2000) {
    return NextResponse.json({ message: "Please check the required fields." }, { status: 400 });
  }

  const payload = new FormData();
  payload.set("name", name);
  payload.set("email", email);
  payload.set("content", message);
  payload.set("products", productLabel);
  payload.set("title", `Product inquiry: ${productLabel}`);
  payload.set("referer", body.sourceUrl || "https://sf6.asia/products");
  payload.set("from_company", "SF6 Relations / sf6.asia");
  payload.set("return_msg", "Thank you. Your inquiry has been submitted successfully.");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json", "X-Requested-With": "XMLHttpRequest" },
      body: payload,
      cache: "no-store",
    });
    const result = (await response.json()) as { code?: number };
    if (!response.ok || result.code !== 1) throw new Error("Upstream submission failed");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ message: "Inquiry submission failed. Please try again." }, { status: 502 });
  }
}
