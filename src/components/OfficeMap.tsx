import { siteConfig } from "@/lib/site";

const query = encodeURIComponent(
  `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}`
);

export default function OfficeMap() {
  return (
    <div className="overflow-hidden border border-line bg-page">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-fg">
            Find us
          </p>
          <p className="mt-1 text-sm text-foreground">
            {siteConfig.address.city}, {siteConfig.address.region}
          </p>
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${query}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold uppercase tracking-[0.12em] text-signal-600 transition hover:text-signal-500 dark:text-signal-400"
        >
          Open in Maps
        </a>
      </div>
      <div className="relative aspect-[16/11] w-full bg-surface sm:aspect-[16/10]">
        <iframe
          title={`Spectrunex office map — ${siteConfig.address.city}, ${siteConfig.address.region}`}
          src={`https://maps.google.com/maps?q=${query}&z=12&output=embed`}
          className="absolute inset-0 h-full w-full border-0 grayscale-[20%] contrast-[1.05]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <p className="border-t border-line px-4 py-3 text-xs leading-relaxed text-muted-fg sm:px-5">
        {siteConfig.address.street}
        <br />
        {siteConfig.address.city}, {siteConfig.address.region}{" "}
        {siteConfig.address.postalCode}
      </p>
    </div>
  );
}
