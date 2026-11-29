import "./globals.css";
import type { Metadata } from "next";
import { Hedvig_Letters_Serif, IBM_Plex_Sans } from "next/font/google";
import type React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const display = Hedvig_Letters_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-display",
});
const sans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmetkurt.me"),
  title: { default: "Ahmet Kurt", template: "%s · Ahmet Kurt" },
  description:
    "Computer Engineering graduate from IZTECH, currently working as a Quality Engineering Analyst at Accenture.",
  openGraph: { title: "Ahmet Kurt", url: "https://ahmetkurt.me", type: "website" },
};

// Runs before first paint so the page never flashes the wrong theme.
// It also points the favicon at the matching light/dark tile.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;var l=document.getElementById('favicon');if(l)l.href='/favicon-'+t+'.svg'}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <link id="favicon" rel="icon" type="image/svg+xml" href="/favicon-light.svg" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-6">
          <Navbar />
          <main className="flex-1 py-12 sm:py-20">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
