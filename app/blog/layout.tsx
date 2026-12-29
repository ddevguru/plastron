import type React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "E-commerce Blog | Plastron - Product Photography, Marketing & Optimization",
  description:
    "Expert e-commerce tips: product photography, Amazon optimization, marketplace strategies, A+ content, 3D modeling, AI imaging, web development, and digital marketing insights.",
  keywords: [
    "e-commerce blog",
    "product photography",
    "Amazon A+ content",
    "marketplace optimization",
    "product videography",
    "graphic design",
    "3D modeling",
    "AI image enhancement",
    "e-commerce SEO",
    "digital marketing",
  ],
  openGraph: {
    title: "E-commerce Blog | Plastron",
    description: "Learn e-commerce strategies from industry experts",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "E-commerce Blog | Plastron",
    description: "Learn e-commerce strategies from industry experts",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

