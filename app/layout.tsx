import type React from "react";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import MotionProvider from "@/components/motion/motion-provider";
import "./globals.css";

// Runs before first paint: marks the document as motion-enabled so that content which
// will be animated is hidden until the motion layer has set it up. Skipped for users who
// prefer reduced motion. If the motion layer never boots, the class is removed after 4s
// so content can never stay hidden.
const motionBootScript = `(function(){try{var d=document.documentElement;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion-on");setTimeout(function(){if(!window.__motionReady)d.classList.remove("motion-on")},4000)}catch(e){}})();`;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Plastron E-commerce Solution | Product Imaging & Marketplace Optimization",
  description:
    "Professional product imaging, marketplace optimization, and ecommerce solutions across Amazon, Flipkart, and more.",
  generator: "v0.app",
  keywords: [
    "ecommerce",
    "product photography",
    "marketplace",
    "Amazon",
    "Flipkart",
    "product optimization",
    "3D modeling",
    "graphic design",
    "videography",
    "app development",
    "UI/UX design",
    "web development",
  ],
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900 selection:bg-indigo-500/20 selection:text-indigo-950">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
