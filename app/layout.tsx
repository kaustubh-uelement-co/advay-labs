import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MetalGradients from "@/components/MetalGradients";
import { LIVE_SITE } from "@/lib/site";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: { default: "Advay Labs website redesign concept", template: "%s | Advay Labs redesign concept" },
  description: "Unofficial redesign concept for the Advay Labs website.",
  // Keep the concept out of search results. Remove this only if Advay Labs adopts the site.
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#17181a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <MetalGradients />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="note">
          Unofficial redesign concept. The live site is <a href={LIVE_SITE}>advaylabs.com</a>.
        </div>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
