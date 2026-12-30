"use client";

import { small } from "@/lib/photo";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Scene } from "@/components/motion/scene";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  Play,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";
import { Clip } from "@/components/scenes/devices";
import { Screen } from "@/components/film/screen";
import { clipOf } from "@/lib/projects";
import type { ServiceDefinition, ServiceItemDetail } from "@/lib/services-data";

export default function ServicePortfolio({
  service,
}: {
  service: ServiceDefinition;
}) {
  const real = service.items.some((item) => item.project);
  const pair = service.items.length === 4 || service.items.length === 2;
  const wide = (i: number) => pair || (service.items.length === 5 && i < 2);
  const [previewItem, setPreviewItem] = useState<ServiceItemDetail | null>(null);

  return (
    <>
      <Scene id="portfolio" enter="frame" hold className="bg-white pt-28 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{service.items.length} {real ? "Real Projects" : "Sample Products"}</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900">
                Our{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  {real ? "Projects" : "Sample Products"}
                </span>
              </h2>
              <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">{service.tagline}</p>
            </div>
            <ul className="flex flex-wrap gap-2.5 text-sm font-semibold text-slate-700">
              <li className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100">
                <Clock className="w-4 h-4 text-indigo-600" /> {service.turnaround}
              </li>
              <li className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> 4.9/5 Studio Rating
              </li>
              <li className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Amazon &amp; Flipkart Ready
              </li>
            </ul>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {service.items.map((item, i) => (
              <article
                key={item.id}
                className={`panel-light p-2.5 group relative flex flex-col ${
                  wide(i) ? "lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <div className={`mat-in bg-slate-100 ${wide(i) ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                  {item.project ? (
                    <Screen card project={item.project} poster={clipOf(item.id, 1).replace(/mp4$/, "webp")}>
                      <Clip src={clipOf(item.id, 1)} label={`${item.title}, screen recording`} />
                    </Screen>
                  ) : (
                    <Image
                      src={small(item.image)}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  )}
                  <span className="absolute left-3.5 bottom-3.5 inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white text-slate-900 text-sm font-bold shadow-lg">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </span>
                    {item.project ? "Watch the story" : "How we made it"}
                  </span>
                </div>
                <div className="px-4 pt-5 pb-4 flex-1 flex flex-col">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1.5">{item.categoryTag}</p>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">
                    {/* The whole card opens the product */}
                    <Link href={`/services/${service.slug}/${item.id}`} className="after:absolute after:inset-0 after:rounded-[28px]">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-2">{item.description}</p>
                  <div className="mt-auto flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                      {item.project ? <CheckCircle2 className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />} {item.metric}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="relative z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" /> Quick View
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Scene>

      {/* Product Quick View Modal */}
      {previewItem && createPortal(
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl bg-white overflow-hidden shadow-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewItem(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-6 relative min-h-[280px] md:min-h-[420px] bg-slate-100">
              <Image
                src={previewItem.image}
                alt={previewItem.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                    {previewItem.sku}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                    {previewItem.metric}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                  {previewItem.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {previewItem.description}
                </p>

                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  {previewItem.project ? "What Is Inside" : "Included Deliverables"}
                </p>
                <ul className="space-y-2 mb-6">
                  {previewItem.details.slice(0, 4).map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
                <Link
                  href={`/services/${service.slug}/${previewItem.id}`}
                  onClick={() => setPreviewItem(null)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-slate-900 hover:bg-indigo-600 text-white text-sm font-semibold transition"
                >
                  <span>Open Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/#contact"
                  onClick={() => setPreviewItem(null)}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-slate-200 hover:border-indigo-400 text-slate-700 text-sm font-semibold transition"
                >
                  Book Similar
                </Link>
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
