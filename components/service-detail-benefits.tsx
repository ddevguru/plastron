"use client";

import { Scene } from "@/components/motion/scene";
import { Zap, Users, TrendingUp, Shield } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "High-Impact Results",
    description:
      "Deliver exceptional quality that drives measurable business outcomes and customer satisfaction.",
    accent: "from-amber-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Work with experienced professionals who understand your industry and deliver outstanding results.",
    accent: "from-indigo-500 to-violet-600",
  },
  {
    icon: TrendingUp,
    title: "Proven Track Record",
    description:
      "Our portfolio speaks for itself with successful projects across diverse industries and markets.",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    icon: Shield,
    title: "Professional Support",
    description:
      "Dedicated support throughout the process and beyond to ensure your complete satisfaction.",
    accent: "from-sky-500 to-blue-600",
  },
];

export default function ServiceDetailBenefits() {
  return (
    <Scene enter="circle" hold className="bg-white py-28 flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-3">
            The Plastron Advantage
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
            Why Work With Us?
          </h2>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
            We combine creativity, technical expertise, and strategic thinking to deliver solutions that exceed expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                data-depth="deal"
                className="panel-light group p-7">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${benefit.accent} flex items-center justify-center mb-10 shadow-md group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Scene>
  );
}
