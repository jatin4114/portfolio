import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Cursor } from "@/components/cursor";

const geist = Geist({ variable: "--font-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});
const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
});

const title = "Jatin Panghal | Software Development Engineer";
const description =
  "Software development engineer building agentic AI, reliable APIs and polished, motion-rich interfaces.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Jatin Panghal" },
  description,
  keywords: [
    "software engineer",
    "agentic AI",
    "genAI",
    "frontend",
    "portfolio",
    "API design",
    "Next.js",
    "Three.js",
  ],
  metadataBase: new URL("https://jatinpanghal.com"),
  openGraph: {
    title,
    description,
    url: "https://jatinpanghal.com",
    siteName: "Jatin Panghal",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07070a" },
    { media: "(prefers-color-scheme: light)", color: "#f2f0ea" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(sessionStorage.getItem("introSeen")){document.documentElement.classList.add("intro-seen")}}catch(e){}',
          }}
        />
        <style>{`.intro-seen .intro-overlay{display:none!important}`}</style>
      </head>
      <body
        className={`${geist.variable} ${geistMono.variable} ${bricolage.variable} ${instrumentSerif.variable} grain antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          themes={["dark", "light"]}
        >
          <SmoothScroll>{children}</SmoothScroll>
          <Cursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
