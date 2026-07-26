import { Section, Container } from "@/components/craft";
import { mainMenu, contentMenu } from "@/menu.config";
import { siteConfig } from "@/site.config";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer>
      <Section className="bg-[#262f33] text-white">
        <Container className="grid gap-12 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div className="flex flex-col gap-6 not-prose">
            <Link href="/">
              <h3 className="sr-only">{siteConfig.site_name}</h3>
              <Image
                src="/logo.svg"
                alt="SF6 Relations logo"
                width={56}
                height={56}
                className="h-14 w-14"
              />
            </Link>
            <p className="max-w-sm text-[#e4e8ec]">{siteConfig.site_description}</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h5 className="text-base font-black">Gas type</h5>
            <Link className="text-[#e4e8ec] hover:text-white" href="/products?gastype=SF6">
              SF6
            </Link>
            <Link className="text-[#e4e8ec] hover:text-white" href="/products?gastype=Hydrogen">
              Hydrogen
            </Link>
            <Link
              className="text-[#e4e8ec] hover:text-white"
              href="/products?gastype=Alternative%20arc%20quenching%20and%20insulating%20gases"
            >
              Alternative gases
            </Link>
            <Link className="text-[#e4e8ec] hover:text-white" href="/products?gastype=Accessories">
              Accessories
            </Link>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h5 className="text-base font-black">Navigation</h5>
            {Object.entries(mainMenu).map(([key, href]) => (
              <Link
                className="text-[#e4e8ec] hover:text-white"
                key={href}
                href={href}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h5 className="text-base font-black">Company</h5>
            {Object.entries(contentMenu).map(([key, href]) => (
              <Link
                className="text-[#e4e8ec] hover:text-white"
                key={href}
                href={href}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Link>
            ))}
          </div>
        </Container>
        <Container className="not-prose flex flex-col justify-between gap-6 border-t border-white/10 text-sm text-[#e4e8ec] md:flex-row md:items-center">
          <p>
            SF6 Relations - No. 101 Yulan Str. High-new Tech Zone Zhengzhou, Henan, China
          </p>
          <p>
            &copy; 2026 {siteConfig.site_name}. All rights reserved.
          </p>
        </Container>
      </Section>
    </footer>
  );
}
