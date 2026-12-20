export const siteConfig = {
  name: "Nectorist & co.",
  description:
    "Raw, naturally flavoured honey in Ber, Mustard and Mixed (Rajasthan Multiflora). 250 g, 500 g and 1 kg jars, with nothing added.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { label: "Shop", href: "/#shop" },
    { label: "Why raw", href: "/#raw" },
    { label: "Hive to jar", href: "/#journey" },
    { label: "FAQ", href: "/#faq" },
  ],
} as const;
