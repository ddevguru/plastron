import { ExpandHero } from "@/components/scenes/expand-hero";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Sparkles,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

interface ServiceDetailHeroProps {
  title: string;
  description: string;
  image: string;
  serviceTitle: string;
  serviceSlug: string;
  sku: string;
  categoryTag: string;
  metric: string;
  turnaround: string;
  specs: string[];
}

export default function ServiceDetailHero({
  title,
  description,
  image,
  serviceTitle,
  serviceSlug,
  sku,
  categoryTag,
  metric,
  turnaround,
  specs,
}: ServiceDetailHeroProps) {
  return (
    <ExpandHero
      image={image || "/placeholder.svg"}
      title={title}
      overlay={
        <>
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    Delivery: {turnaround}
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-indigo-600/90 text-xs font-bold text-white shadow">
                    Case Study
                  </span>
        </>
      }
    >
            <div>
              <div data-intro>
            <Link
              href={`/services/${serviceSlug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:text-white mb-6 transition group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to {serviceTitle}</span>
            </Link>
              </div>
            </div>
            <div>
              <div data-intro>
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono font-semibold text-indigo-200">
                {sku}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 text-xs font-bold text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                {categoryTag}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs font-bold text-emerald-300">
                <TrendingUp className="w-3.5 h-3.5" />
                {metric}
              </span>
            </div>
              </div>
            </div>
            <div>
              <div data-intro>
            <p className="text-xs sm:text-sm font-bold text-indigo-300 uppercase tracking-[0.18em] mb-3">
              {serviceTitle}
            </p>
              </div>
            </div>
            <div>
              <div data-intro>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 leading-[1.08] tracking-tight">
              {title}
            </h1>
              </div>
            </div>
            <div>
              <div data-intro>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-7 max-w-xl">
              {description}
            </p>
              </div>
            </div>
            <div>
              <div data-intro>
            <div className="flex flex-wrap gap-2 mb-8">
              {specs.map((spec) => (
                <span
                  key={spec}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.07] border border-white/10 text-xs font-medium text-slate-200"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                  {spec}
                </span>
              ))}
            </div>
              </div>
            </div>
            <div>
              <div data-intro>
            <div className="flex flex-wrap gap-4">
              <Link href="/#contact" className="btn">
                <span>Request Similar Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#highlights"
                className="inline-flex items-center border border-white/25 hover:border-white text-white px-7 py-3.5 rounded-full font-semibold transition-colors bg-white/5 hover:bg-white/10"
              >
                Project Breakdown
              </a>
            </div>
              </div>
            </div>
    </ExpandHero>
  );
}
