"use client";

import { Scene } from "@/components/motion/scene";
import { small } from "@/lib/photo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "Marketplace-Compliant Visuals",
  "Conversion-Focused A+ Stores",
  "End-to-End Growth Support",
];

export default function AboutSection() {
  return (
    <Scene
      id="about"
      enter="diagonal"
      hold
      className="py-28 px-4 sm:px-6 lg:px-8 bg-white flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full" data-enter-zoom>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 w-full flex items-center justify-center">
            <div data-turn className="mat-light w-full max-w-lg">
              <div className="mat-in aspect-[4/3]">
                <img src={small("/photos/h/about-2.webp")} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="absolute -top-7 -left-3 sm:-left-7 rounded-3xl bg-white p-3 shadow-xl shadow-indigo-950/20 border border-slate-100">
                <Image src="/images/logo.jpg" alt="Plastron Logo" width={120} height={90} className="object-contain" />
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-3 w-full text-center">
                <div className="rounded-[20px] bg-white border border-indigo-100 py-4 px-4">
                  <div className="text-3xl font-extrabold text-indigo-600 font-display">
                    500+
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    Brands Scaled
                  </div>
                </div>
                <div className="rounded-[20px] bg-white border border-indigo-100 py-4 px-4">
                  <div className="text-3xl font-extrabold text-slate-900 font-display">
                    11+
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    Core Services
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-4">
              About Plastron
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Crafting High-Converting{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                E-commerce Experiences
              </span>
            </h2>
            <p data-fill className="text-base sm:text-lg text-slate-700 mb-5 leading-relaxed">
              Plastron E-commerce Solution is a leading provider of comprehensive e-commerce services. We specialize in helping brands succeed in the digital marketplace through professional product imaging, optimization, and strategic support.
            </p>
            <p data-fill className="text-base sm:text-lg text-slate-700 mb-7 leading-relaxed">
              With a team of experienced professionals, we deliver innovative solutions that elevate your e-commerce presence across all major platforms. From Amazon to Flipkart, we ensure your products shine.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-slate-900 hover:bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              <span>KNOW MORE</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </Scene>
  );
}
