"use client";

import { CircleCheck, Target, Lightbulb, ArrowRight } from "lucide-react";

interface ServiceDetailFeaturesProps {
  details: string[];
  challenge: string;
  solution: string;
}

export default function ServiceDetailFeatures({
  details,
  challenge,
  solution,
}: ServiceDetailFeaturesProps) {
  return (
    <div className="w-full pt-20 md:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="mb-16 md:mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-3">
                Deliverables Breakdown
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Project{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Highlights
                </span>
              </h2>
            </div>
            <p className="text-sm text-slate-500 font-medium">
              {details.length} key studio deliverables included
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {details.map((detail, idx) => (
              <div
                key={idx}
                data-depth="deal"
                className="panel-light group p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                    <CircleCheck className="w-4 h-4 text-indigo-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-3xl font-mono font-bold text-indigo-200 group-hover:text-indigo-400 transition-colors">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-slate-800 font-semibold leading-relaxed">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-lg items-center justify-center text-indigo-600">
            <ArrowRight className="w-4 h-4" />
          </div>

          <div
            data-depth="left"
            className="panel-light bg-none! bg-orange-50! p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-orange-500/15 border border-orange-300/50 flex items-center justify-center">
                    <Target className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-orange-600 block">
                      Problem Statement
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900">
                      The Challenge
                    </h3>
                  </div>
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
                {challenge}
              </p>
            </div>
          </div>

          <div
            data-depth="right"
            className="panel-light bg-none! bg-emerald-50! p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-300/50 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-600 block">
                      Studio Execution
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900">
                      Our Solution
                    </h3>
                  </div>
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
                {solution}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
