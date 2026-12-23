import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MetalGradients from "@/components/MetalGradients";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: { default: "Advay Labs — Superconducting Quantum Hardware", template: "%s | Advay Labs" },
  description:
    "Advay Labs is developing SQPU256, a 256-qubit superconducting quantum processor and integrated hardware-software stack in India.",
  openGraph: {
    title: "Advay Labs — Superconducting Quantum Hardware",
    description:
      "Advay Labs is developing SQPU256, a 256-qubit superconducting quantum processor and integrated hardware-software stack in India.",
    type: "website",
    siteName: "Advay Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Advay Labs — Superconducting Quantum Hardware",
    description:
      "Advay Labs is developing SQPU256, a 256-qubit superconducting quantum processor and integrated hardware-software stack in India.",
  },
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
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
