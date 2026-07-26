type SiteConfig = {
  site_domain: string;
  site_name: string;
  site_description: string;
  site_email: string;
  site_address: {
    street: string;
    locality: string;
    region: string;
    country: string;
  };
};

export const siteConfig: SiteConfig = {
  site_name: "SF6 Relations",
  site_description:
    "SF6 and hydrogen equipment catalogue & inquiry application for gas handling, detection, analysis, monitoring, regeneration, sensors, and purification.",
  site_domain: "https://sf6.asia",
  site_email: "sales@sf6relations.com",
  site_address: {
    street: "No. 101 Yulan Str., High-new Tech Zone",
    locality: "Zhengzhou",
    region: "Henan",
    country: "CN",
  },
};
