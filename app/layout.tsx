import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { site } from "@/lib/data";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

const title = "Rishabh Singh | Full Stack & GenAI Developer";
const description = "Building intelligent software, from backend systems to AI-powered products. Projects: MockMate, CodeGuard and QueryPilot.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Rishabh Singh" },
  description,
  openGraph: { title, description, type: "website", siteName: "Rishabh Singh" },
  twitter: { card: "summary_large_image" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
        <Nav />
        <main id="main" className="overflow-x-clip">{children}</main>
        <footer className="wrap flex flex-wrap justify-between gap-4 border-t border-line py-8 text-sm text-muted">
          <p>Rishabh Singh, Jalaun, Uttar Pradesh, India</p>
          <a className="link" href="/resume.pdf" target="_blank">View resume</a>
        </footer>
      </body>
    </html>
  );
}
