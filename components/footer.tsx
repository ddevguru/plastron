"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/#home" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/#services" },
  { name: "Blog", href: "/blog" },
  { name: "Testimonials", href: "/#testimonials" },
  { name: "Contact", href: "/#contact" },
];

const popularServices = [
  { name: "Product Photography", href: "/services/product-photography" },
  { name: "A+ & Brand Store", href: "/services/a-plus-branding" },
  { name: "3D Model & Animations", href: "/services/3d-modeling" },
  { name: "AI Imaging Services", href: "/services/ai-imaging" },
];

export default function Footer() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative bg-[#07091b] text-white pt-16 pb-10 border-t border-white/10 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center font-display font-extrabold text-white shadow-lg shadow-indigo-500/20">
                P
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-white">
                  Plastron E-commerce
                </h3>
                <p className="text-[11px] uppercase tracking-[0.16em] text-indigo-300 font-medium">
                  Solution Studio
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              We help brands grow online with studio-grade product imaging, high-converting A+ listings, and marketplace management across Amazon, Flipkart, and beyond.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4">
              Quick Links
            </h3>
            <div className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-400 hover:text-indigo-300 transition flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-indigo-400/70 group-hover:translate-x-0.5 transition-transform" />
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4">
              Popular Services
            </h3>
            <div className="flex flex-col gap-2.5">
              {popularServices.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="text-sm text-slate-400 hover:text-amber-300 transition flex items-center gap-1.5 group"
                >
                  <span>{svc.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4">
              Company Info
            </h3>
            <div className="flex flex-col gap-3.5 text-sm text-slate-300">
              <a
                href="mailto:plastronecommerecesolution@gmail.com"
                className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-indigo-400/40 transition"
              >
                <Mail className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span className="break-all text-slate-300">
                  plastronecommerecesolution@gmail.com
                </span>
              </a>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-slate-300">Goregaon, Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © <span id="year">{year}</span> Plastron E-commerce Solution. All rights reserved.
          </p>
          <p className="text-slate-500">
            Crafted for modern marketplaces &amp; D2C brands.
          </p>
        </div>
      </div>
    </footer>
  );
}
