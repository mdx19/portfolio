import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono, Noto_Sans, Noto_Sans_Gujarati } from "next/font/google";
import { shareImage, site, siteUrl } from "@/content/site";
import { Motion } from "@/components/Motion";
import { PageTransition } from "@/components/PageTransition";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

// Fonts are downloaded at build time and served from this site, so there is no
// runtime request to Google and the build output stays self-contained.
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});
const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });
// Only the hello uses this: one word in Gujarati script. Subset to gujarati so
// it carries no Latin weight the site does not need.
const helloLatin = Noto_Sans({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-hello",
});
const gujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: "400",
  display: "swap",
  variable: "--font-gujarati",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: "%s — Madhav Chotaliya" },
  description: site.description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.ogDescription,
    siteName: site.name,
    locale: "en_IN",
    url: siteUrl,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.ogDescription,
    images: [shareImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f1" },
    { media: "(prefers-color-scheme: dark)", color: "#08090a" },
  ],
  colorScheme: "dark light",
};

/**
 * Runs before the first paint so the saved theme is on <html> before anything
 * renders. Without it the page paints dark and then flips. Kept inline and
 * tiny on purpose: a separate request would arrive too late.
 */
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var t=s==="light"||s==="dark"?s:(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable} ${gujarati.variable} ${helloLatin.variable} motion-ok`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before the first paint so the saved theme is already on <html>.
            The toggle re-asserts it after hydration. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="page" id="top">
          <SiteHeader />
          <PageTransition>{children}</PageTransition>
          <SiteFooter />
          <Motion />
        </div>
      </body>
    </html>
  );
}
