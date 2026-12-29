"use client";

import { StepsScene } from "@/components/scenes/steps-scene";

const steps = [
  {
    num: "01",
    phase: "Phase 1",
    title: "Discovery & Planning",
    desc:
      "We conduct thorough research and planning to understand your goals, target audience, and unique requirements.",
  },
  {
    num: "02",
    phase: "Phase 2",
    title: "Creative Execution",
    desc:
      "Our team brings ideas to life with meticulous attention to detail and professional craftsmanship.",
  },
  {
    num: "03",
    phase: "Phase 3",
    title: "Refinement & Optimization",
    desc:
      "We iterate based on feedback and optimize every element to ensure maximum impact and quality.",
  },
  {
    num: "04",
    phase: "Phase 4",
    title: "Delivery & Support",
    desc:
      "Final deliverables are provided with full documentation and ongoing support for your success.",
  },
];

export default function ServiceDetailProcess() {
  return (
    <StepsScene
      dark
      enter="split"
      hold
      steps={steps}
      kicker="Execution Pipeline"
      title={
        <>
          Our{" "}
          <span className="bg-gradient-to-r from-indigo-300 to-amber-300 bg-clip-text text-transparent">
            Process
          </span>
        </>
      }
      desc="A structured approach that ensures quality, creativity, and results at every stage of your project."
    />
  );
}
