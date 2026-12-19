import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Cursor } from "@/components/cursor";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmed Alsakkaf · for AveFold",
  description:
    "Ahmed Alsakkaf, software engineer and product designer. Selected work, experience and why he’s a fit for the AveFold team.",
  applicationName: "Ahmed Alsakkaf",
  authors: [{ name: "Ahmed Alsakkaf", url: "https://www.ahmedalsakkaf.com" }],
  openGraph: {
    title: "Ahmed Alsakkaf · for AveFold",
    description: "Software engineer and product designer. I understand requirements, design, build and ship.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f3f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
};

// Runs before first paint so a saved (or system) dark theme never flashes light.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}var d=document.documentElement;d.dataset.theme=t;d.style.colorScheme=t;var c=t==="dark"?"#0b0b0b":"#f3f3f1";document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute("content",c)})}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
