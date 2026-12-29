"use client";

import { Compass, Camera, Layers, TrendingUp } from "lucide-react";
import { StepsScene } from "@/components/scenes/steps-scene";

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
    <StepsScene
      enter="split"
      hold
      kicker="How We Work"
      title={
        <>
          From Raw Product to{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Best-Seller Listing
          </span>
        </>
      }
      desc="A streamlined 4-step studio pipeline built for speed, consistency, and measurable sales lift."
      steps={steps.map(({ icon: Icon, ...step }, i) => ({
        ...step,
        image: `/photos/h/step-${i + 1}.webp`,
        icon: (
          <span className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center">
            <Icon className="w-6 h-6 text-indigo-600" />
          </span>
        ),
      }))}
    />
  );
}
