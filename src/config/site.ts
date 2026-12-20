export const siteConfig = {
  name: "Nectorist & co.",
  description:
    "Raw, naturally flavoured honey in Ber, Mustard and Mixed (Rajasthan Multiflora). 250 g, 500 g and 1 kg jars, with nothing added.",
  /** Full public URL, without a trailing slash. Set by the deploy workflow. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  nav: [
    { label: "Shop", href: "/#shop" },
    { label: "Why raw", href: "/#raw" },
    { label: "Hive to jar", href: "/#journey" },
    { label: "FAQ", href: "/#faq" },
  ],
} as const;
