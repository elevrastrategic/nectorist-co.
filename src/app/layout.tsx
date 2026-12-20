import type { Metadata, Viewport } from "next";
import { DM_Sans, Unbounded } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/config/site";
import { OrderProvider } from "@/features/order/OrderContext";
import { ThemeProvider } from "@/features/theme/ThemeProvider";
import { DEFAULT_THEME, themeInitScript } from "@/features/theme/themes";
import "./globals.css";

const head = Unbounded({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-head", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} | Raw, naturally flavoured honey`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    images: [`${siteConfig.url}/images/hero.jpg`],
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffc83d" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme={DEFAULT_THEME} className={`${head.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <OrderProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </OrderProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
