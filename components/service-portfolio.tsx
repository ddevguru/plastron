"use client";

import { small } from "@/lib/photo";
import { useState } from "react";
import { createPortal } from "react-dom";
import { FilmStrip } from "@/components/scenes/film-strip";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import type { ServiceDefinition, ServiceItemDetail } from "@/lib/services-data";

export default function ServicePortfolio({
  service,
}: {
  service: ServiceDefinition;
}) {
  const [selectedTag, setSelectedTag] = useState("All");
  const [previewItem, setPreviewItem] = useState<ServiceItemDetail | null>(null);

  const items = service.items;

  if (!service.hasProductCatalog) {
    return (
      <FilmStrip
        id="portfolio"
        cta="Full Case Study"
        intro={
          <>
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-3">
              Selected Works
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white cine:text-[clamp(2.6rem,8vw,7.5rem)] cine:leading-[1]">
              Our Portfolio
            </h2>
          </>
        }
        slides={items.map((item) => ({
          image: item.image || "/placeholder.svg",
          title: item.title,
          desc: item.description,
          kicker: item.categoryTag,
          meta: [item.metric],
          href: `/services/${service.slug}/${item.id}`,
        }))}
      />
    );
  }

  const tags = ["All", ...Array.from(new Set(items.map((i) => i.categoryTag)))];
  const filteredItems =
    selectedTag === "All"
      ? items
      : items.filter((i) => i.categoryTag === selectedTag);

  return (
    <section
      id="portfolio"
      className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Crafted Products &amp; Deliverables</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              {service.title}{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Showcase
              </span>
            </h2>
            <p className="text-slate-600 text-base mt-2 max-w-2xl">
              Explore ready-to-deploy product visuals, deliverables, and real project specs crafted by our studio team.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedTag === tag
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div data-hscroll>
        <div data-hscroll-track className="flex w-max gap-6 md:gap-7 pt-2 pb-8">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className="group shrink-0 w-[80vw] md:w-[44vw] lg:w-[400px] panel-light p-2.5 hover:-translate-y-1.5 transition-[translate] duration-300 flex flex-col justify-between">
              <div>
                <div className="mat-in h-72 bg-slate-100">
                  <Image
                    src={small(item.image) || "/placeholder.svg"}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-[11px] font-mono font-semibold text-white">
                      {item.sku}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/90 text-[11px] font-bold text-white shadow">
                      <TrendingUp className="w-3 h-3" />
                      {item.metric}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-slate-900 text-[11px] font-bold shadow">
                      {item.categoryTag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-600/95 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                <div className="px-4 pt-5 pb-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" />
                      {item.turnaround}
                    </span>
                    <span className="font-medium text-indigo-600">
                      Marketplace Ready
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.specs.map((spec) => (
                      <span
                        key={spec}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/70"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 py-3.5 rounded-[20px] bg-indigo-50/70 flex items-center justify-between">
                <Link
                  href="/#contact"
                  className="text-xs font-semibold text-slate-600 hover:text-indigo-600 transition"
                >
                  Request Similar
                </Link>
                <Link
                  href={`/services/${service.slug}/${item.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition group/link"
                >
                  <span>Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>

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
                  Included Deliverables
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
    </section>
  );
}
