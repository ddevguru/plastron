"use client";

import { Compass, Camera, Layers, TrendingUp } from "lucide-react";
import { Scene } from "@/components/motion/scene";
import { small } from "@/lib/photo";

const steps = [
  {
    num: "01",
    title: "Discovery & Audit",
    desc: "We analyze your catalog, category benchmarks, and marketplace conversion gaps.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Studio & 3D Production",
    desc: "High-precision shoots, 3D modeling, and AI staging tailored to your brand tone.",
    icon: Camera,
  },
  {
    num: "03",
    title: "A+ & Listing Build",
    desc: "Keyword-rich titles, infographic stacks, and cohesive Brand Storefront architecture.",
    icon: Layers,
  },
  {
    num: "04",
    title: "Launch & Scale",
    desc: "Continuous A/B testing, ad creative refreshes, and marketplace performance tracking.",
    icon: TrendingUp,
  },
];

export default function WorkflowSection() {
  return (
    <Scene id="how-we-work" enter="split" hold className="bg-slate-50 pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="w-full max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-indigo-600 mb-3">How We Work</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
            From Raw Product to{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Best-Seller Listing
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            A streamlined 4-step studio pipeline built for speed, consistency, and measurable sales lift.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {steps.map(({ num, title, desc, icon: Icon }, i) => (
            <li key={num} data-depth="rise" className="panel-light p-2.5">
              <div className="mat-in aspect-[16/10] lg:aspect-[4/3]">
                <img src={small(`/photos/h/step-${i + 1}.webp`)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="px-3 pt-5 pb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-indigo-600" />
                  </span>
                  <span className="font-display text-4xl font-extrabold text-indigo-200">{num}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1.5">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Scene>
  );
}
