import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Providers } from "@/components/Providers";
import { JsonLd } from "@/components/JsonLd";
import { practiceSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Dr M.S. Roussoulle | GP in Shallcross, Chatsworth & Durban",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["GP Shallcross", "doctor Shallcross", "general practitioner Chatsworth", "doctor Durban", "Dr Roussoulle", "chronic disease management Durban", "blood pressure screening Shallcross"],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: site.name,
    url: "/",
    title: "Dr M.S. Roussoulle Medical Practice — Your GP in Shallcross",
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#2b531e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
        <JsonLd data={practiceSchema()} />
      </body>
    </html>
  );
}
