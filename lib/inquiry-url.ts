const INQUIRY_SYSTEM_URL = "https://sf6inswitchgear.com/products/sf6-leak-detector";

type InquiryProduct = {
  article?: string;
  name: string;
  slug?: string;
};

type InquiryUrlOptions = {
  product?: InquiryProduct;
  products?: InquiryProduct[];
  subject?: string;
  sourcePath?: string;
};

export function buildInquiryUrl({ product, products, subject, sourcePath }: InquiryUrlOptions = {}) {
  const selectedProducts = products?.length ? products : product ? [product] : [];
  const productLabel = selectedProducts
    .map((item) => [item.article, item.name].filter(Boolean).join(" - "))
    .join("; ");
  const message = selectedProducts.length
    ? `I'm interested in ${productLabel}. Please send product details, pricing, configuration options, and delivery information.\n\nApplication:\nQuantity:\nGas conditions:\nDestination country:`
    : `${subject ?? "Product inquiry"}. Please send product details, pricing, configuration options, and delivery information.\n\nApplication:\nQuantity:\nGas conditions:\nDestination country:`;
  const source = new URL(sourcePath ?? "/contact", "https://sf6.asia").toString();
  const url = new URL(INQUIRY_SYSTEM_URL);

  if (productLabel) url.searchParams.set("product", productLabel);
  if (selectedProducts[0]?.article) url.searchParams.set("model", selectedProducts[0].article);
  if (selectedProducts.length > 1) url.searchParams.set("products", productLabel);
  url.searchParams.set("subject", subject ?? "SF6 Relations product inquiry");
  url.searchParams.set("message", message);
  url.searchParams.set("source", source);
  url.searchParams.set("utm_source", "sf6.asia");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "product_inquiry");
  url.hash = "inquiry";

  return url.toString();
}
