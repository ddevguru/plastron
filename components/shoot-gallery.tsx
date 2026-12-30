"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import type { ShootBrand } from "@/lib/shoots";
import type { CatalogueRow } from "@/lib/shoots-data";

export type GalleryBrand = Pick<ShootBrand, "slug" | "name" | "kind" | "site"> & {
  total: number;
  rows: CatalogueRow[];
};

const PAGE = 24;
const src = (slug: string, row: CatalogueRow) => `/shoots/${slug}/${row[0]}.webp`;

const chip = (on: boolean) =>
  `px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
    on ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
  }`;

/**
 * Products of a client shoot. With several brands: a tab per brand, a few products each and a
 * link to the full shoot. With one brand: the whole catalogue, by category.
 */
export function ShootGallery({ brands }: { brands: GalleryBrand[] }) {
  const [tab, setTab] = useState(0);
  const [category, setCategory] = useState("All");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);

  const brand = brands[tab];
  const single = brands.length === 1;
  const model = brand.kind === "Model Shoot";
  const categories = ["All", ...new Set(brand.rows.map((row) => row[2]))];
  const rows = category === "All" ? brand.rows : brand.rows.filter((row) => row[2] === category);
  const visible = rows.slice(0, shown);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <div className="flex flex-wrap gap-2.5 mb-8">
        {single
          ? categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === category}
                onClick={() => {
                  setCategory(c);
                  setShown(PAGE);
                }}
                className={chip(c === category)}
              >
                {c}
              </button>
            ))
          : brands.map((b, i) => (
              <button key={b.slug} type="button" aria-pressed={i === tab} onClick={() => setTab(i)} className={chip(i === tab)}>
                {b.kind}: {b.name}
              </button>
            ))}
      </div>

      <ul
        data-shoot-grid
        className={`grid gap-4 lg:gap-5 grid-cols-2 sm:grid-cols-3 ${model ? "lg:grid-cols-6" : "lg:grid-cols-4 xl:grid-cols-6"}`}
      >
        {visible.map((row, i) => (
          <li key={`${brand.slug}-${row[0]}`}>
            <button type="button" onClick={() => setOpen(i)} className="panel-light group w-full h-full p-2 text-left flex flex-col cursor-pointer">
              <span className={`mat-in block w-full bg-white ${model ? "aspect-[2/3]" : "aspect-square"}`}>
                <img
                  src={src(brand.slug, row)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ${model ? "" : "p-2.5"}`}
                />
              </span>
              <span className="block px-2 pt-3 pb-2 text-sm font-semibold leading-snug text-slate-800 group-hover:text-indigo-600 transition-colors">
                {row[1]}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        {single ? (
          shown < rows.length && (
            <button type="button" onClick={() => setShown((n) => n + PAGE)} className="btn">
              Show more ({rows.length - shown} left)
            </button>
          )
        ) : (
          <Link href={`/shoots/${brand.slug}`} className="btn">
            <span>
              Watch the {brand.name} shoot and see all {brand.total}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {open !== null &&
        createPortal(
          <Viewer
            brand={brand}
            row={visible[open]}
            onClose={close}
            onStep={(by) => setOpen((open + by + visible.length) % visible.length)}
          />,
          document.body,
        )}
    </>
  );
}

const STAGES = ["Dark set", "Light on", "Final picture"];

/** One product, developing from the dark set to the finished picture. */
function Viewer({ brand, row, onClose, onStep }: { brand: GalleryBrand; row: CatalogueRow; onClose: () => void; onStep: (by: number) => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const step = useRef(onStep);
  step.current = onStep;

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    dialog.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step.current(1);
      if (e.key === "ArrowLeft") step.current(-1);
      if (e.key !== "Tab") return;
      // Keep the focus inside the dialog.
      const items = dialog.current!.querySelectorAll<HTMLElement>("button, a");
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === items[0] || document.activeElement === dialog.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      before?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const picture = src(brand.slug, row);
  const image = "absolute inset-0 w-full h-full object-contain bg-white";
  const arrow = "w-11 h-11 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-center transition-colors cursor-pointer";

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4" onClick={onClose}>
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label={row[1]}
        tabIndex={-1}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92svh] overflow-y-auto rounded-3xl bg-white text-slate-900 grid md:grid-cols-[1.1fr_1fr] outline-none"
      >
        <div className="film relative h-[46svh] md:h-[min(78svh,640px)] overflow-hidden bg-white" data-playing="true">
          <div key={picture} className="film-shown absolute inset-0">
            <img src={picture} alt={row[1]} className={image} style={{ filter: "brightness(0.18) saturate(0.5)" }} />
            <div className="film-sweep absolute inset-0" style={{ animationDelay: "0.7s" }}>
              <img src={picture} alt="" className={image} style={{ filter: "brightness(0.6) saturate(0.8)" }} />
            </div>
            <div className="film-sweep absolute inset-0" style={{ animationDelay: "2.1s" }}>
              <img src={picture} alt="" className={image} />
            </div>
            <span className="film-scan" style={{ animationDelay: "0.7s" }} />
            <span className="film-scan" style={{ animationDelay: "2.1s" }} />
            <span className="film-flash" style={{ animationDelay: "2.1s" }} />
          </div>
        </div>
        <div className="p-6 sm:p-8 flex flex-col">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-3">
            {brand.name} · {brand.kind}
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2">{row[1]}</h3>
          <p className="text-slate-600 mb-6">{row[2]}</p>
          <ol className="flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
            {STAGES.map((stage, i) => (
              <li key={stage} className="px-3.5 py-1.5 rounded-full bg-slate-100">
                <span className="text-indigo-600 mr-1.5">{i + 1}</span>
                {stage}
              </li>
            ))}
          </ol>
          <div className="mt-8 md:mt-auto flex flex-wrap gap-3">
            <Link href="/#contact" onClick={onClose} className="btn">
              Book a Similar Shoot
            </Link>
            <a
              href={`https://${brand.site}/products/${row[3]}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-200 hover:border-indigo-400 text-sm font-semibold transition-colors"
            >
              View on {brand.site}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <div className="mt-6 flex gap-2.5">
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous product" className={arrow}>
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button type="button" onClick={() => onStep(1)} aria-label="Next product" className={arrow}>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900 hover:bg-indigo-600 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
