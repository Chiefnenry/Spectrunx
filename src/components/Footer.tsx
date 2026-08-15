import Link from "next/link";
import { Linkedin, Twitter, MapPin } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { siteConfig, services, pillars } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface text-muted-fg">
      <div className="container-page grid grid-cols-1 gap-12 py-16 sm:gap-14 sm:py-20 md:grid-cols-4">
        <div className="md:col-span-1">
          <BrandLogo />
          <p className="mt-5 text-sm leading-relaxed text-muted-fg">
            {siteConfig.tagline} Accelerate compliance and strengthen security
            with one accountable partner.
          </p>
          <div className="mt-7 flex gap-3">
            <a
              href={siteConfig.social.linkedin}
              aria-label="Spectrunex on LinkedIn"
              className="border border-line p-2 text-muted-fg transition hover:border-signal-500 hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.twitter}
              aria-label="Spectrunex on X"
              className="border border-line p-2 text-muted-fg transition hover:border-signal-500 hover:text-foreground"
            >
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-fg">
            Services
          </h3>
          <ul className="mt-5 space-y-3">
            {services.slice(0, 6).map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="text-sm text-muted-fg transition hover:text-signal-600"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-fg">
            Company
          </h3>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/about" className="text-sm text-muted-fg transition hover:text-signal-600">
                About Spectrunex
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-sm text-muted-fg transition hover:text-signal-600">
                All services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-muted-fg transition hover:text-signal-600">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="text-sm text-muted-fg transition hover:text-signal-600">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-sm text-muted-fg transition hover:text-signal-600">
                Terms
              </Link>
            </li>
            {pillars.map((pillar) => (
              <li key={pillar.id}>
                <Link
                  href={`/services#${pillar.id}`}
                  className="text-sm text-muted-fg transition hover:text-signal-600"
                >
                  {pillar.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-fg">
            Reach us
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-muted-fg">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-signal-600" />
              <span>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}, {siteConfig.address.region}{" "}
                {siteConfig.address.postalCode}
              </span>
            </li>
            <li>
              <Link
                href="/contact"
                className="font-semibold text-signal-600 transition hover:text-signal-500"
              >
                Start a conversation →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted-fg md:flex-row">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
