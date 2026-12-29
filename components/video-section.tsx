"use client";

import { fullScreen, small } from "@/lib/photo";
import { useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Letterbox, Scene, charsIn, imageWipes, type SceneBuild } from "@/components/motion/scene";
import { ScrollTrigger, scrollToY } from "@/components/motion/gsap";
import { sceneTop } from "@/components/scenes/follow-focus";
import { Play, X, Film, Sparkles, ArrowRight } from "lucide-react";

const showcaseTabs = [
  {
    id: "studio",
    label: "Studio Shoots",
    title: "High-Resolution Studio & Lifestyle Shoots",
    desc: "Color-accurate lighting, macro detail shots, and lifestyle compositions tailored for Amazon & Flipkart guidelines.",
    image: "/photos/h/show-1.webp",
    href: "/services/product-photography",
  },
  {
    id: "3d",
    label: "3D & Motion",
    title: "Interactive 3D Models & Product Animations",
    desc: "Photorealistic 3D renders, exploded-view feature animations, and 360° interactive product reveals.",
    image: "/photos/h/show-2.webp",
    href: "/services/3d-modeling",
  },
  {
    id: "store",
    label: "A+ Brand Stores",
    title: "Conversion-Engineered A+ Content & Stores",
    desc: "Modular Amazon Brand Stores and A+ visual storytelling blocks that increase dwell time and average order value.",
    image: "/photos/h/show-3.webp",
    href: "/services/a-plus-branding",
  },
  {
    id: "ai",
    label: "AI Imaging",
    title: "AI-Powered Scene & Background Generation",
    desc: "Scale seasonal campaigns rapidly with studio-consistent AI backgrounds and creative product staging.",
    image: "/photos/h/show-4.webp",
    href: "/services/ai-imaging",
  },
];

const SEG = 1;

export default function VideoSection() {
  const [activeTab, setActiveTab] = useState(showcaseTabs[0]);
  const [showModal, setShowModal] = useState(false);
  const rootRef = useRef<HTMLElement | null>(null);

  // Four full-screen shots wipe into each other; the copy follows whichever is on screen.
  const build = useMemo<SceneBuild>(
    () =>
      ({ tl, root, one, all, chars }) => {
        rootRef.current = root;
        imageWipes(tl, all("[data-shot]"), SEG);
        charsIn(tl, chars(one("h2")), 0, 0.5);
        // Moving key light across the set.
        tl.fromTo(
          one("[data-light]"),
          { xPercent: -45, yPercent: -20, scale: 0.8 },
          { xPercent: 45, yPercent: 20, scale: 1.4, duration: showcaseTabs.length * SEG },
          0,
        );
        all("[data-shot-title]").forEach((title, i) => {
          const at = i * SEG;
          if (i > 0) charsIn(tl, chars(title), at - 0.1, 0.4);
          if (i < showcaseTabs.length - 1) {
            tl.fromTo(
              title,
              { xPercent: 0, autoAlpha: 1 },
              { xPercent: -30, autoAlpha: 0, duration: 0.25, ease: "power2.in", immediateRender: false },
              at + SEG - 0.36,
            );
          }
        });
        ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: () => `+=${showcaseTabs.length * SEG * window.innerHeight}`,
          onUpdate: (self) => {
            const pos = self.progress * showcaseTabs.length + 0.05;
            setActiveTab(showcaseTabs[Math.min(showcaseTabs.length - 1, Math.floor(pos))]);
          },
        });
      },
    [],
  );

  const selectTab = (tab: (typeof showcaseTabs)[number]) => {
    const root = rootRef.current;
    if (root?.querySelector(".pin-spacer")) {
      scrollToY(sceneTop(root) + (showcaseTabs.indexOf(tab) * SEG + 0.25) * window.innerHeight);
    } else {
      setActiveTab(tab);
    }
  };

  return (
    <Scene
      enter="frame"
      hold
      length={showcaseTabs.length * SEG}
      build={build}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#080a22] via-[#0e0f31] to-[#1a1b4d] overflow-hidden cine:flex cine:items-end cine:lg:items-center cine:py-0 cine:pt-24 cine:pb-8"
    >
      {/* Full-screen product shots */}
      <div aria-hidden className="hidden cine:block absolute inset-0">
        <div data-cam="pan" className="absolute inset-0">
        {showcaseTabs.map((tab) => (
          <div key={tab.id} data-shot className="absolute inset-0 overflow-hidden">
            <img {...fullScreen(tab.image)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        ))}
        </div>
        <div
          data-light
          className="absolute -inset-1/4 mix-blend-soft-light bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,1),transparent_40%)]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05061a] via-[#05061a]/50 to-transparent lg:bg-gradient-to-r lg:from-[#05061a]/90 lg:via-[#05061a]/40 lg:to-transparent" />
      </div>
      <Letterbox at={0} />
      <div className="absolute top-0 right-1/4 cine:hidden w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 cine:hidden w-80 h-80 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-6xl cine:max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="flex-1 text-white cine:lg:max-w-[52%]" data-enter-zoom>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-5">
            <Film className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Studio Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 leading-tight cine:lg:text-6xl cine:lg:leading-[1.04]">
            Bring your <span className="text-indigo-400">brand</span> to{" "}
            <span className="text-amber-400">the front row</span>
          </h2>
          <div aria-hidden className="hidden cine:grid mb-3">
            {showcaseTabs.map((tab) => (
              <div
                key={tab.id}
                data-shot-title
                className="[grid-area:1/1] font-display font-extrabold tracking-tight text-xl lg:text-3xl text-amber-300"
              >
                {tab.title}
              </div>
            ))}
          </div>
          <p className="text-base sm:text-lg text-slate-200 mb-6 leading-relaxed max-w-xl cine:min-h-[4.9em] sm:cine:min-h-[3.3em]">
            {activeTab.desc}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {showcaseTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => selectTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  activeTab.id === tab.id
                    ? "bg-indigo-600 border-indigo-400/60 text-white shadow-md shadow-indigo-500/20"
                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-3.5 group cursor-pointer"
            >
              <div className="w-13 h-13 rounded-full bg-white/10 border-2 border-indigo-400/70 flex items-center justify-center group-hover:bg-indigo-500 group-hover:border-indigo-500 group-hover:scale-105 transition-all duration-300 shadow-lg shadow-indigo-500/20">
                <Play className="w-5 h-5 text-white fill-white ml-0.5" />
              </div>
              <div className="text-left">
                <span className="block text-sm font-bold tracking-wide text-indigo-300 group-hover:text-white transition">
                  OPEN FULL SHOWCASE
                </span>
                <span className="block text-xs text-slate-400">
                  4 studio pillars preview
                </span>
              </div>
            </button>

            <Link
              href={activeTab.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 transition"
            >
              <span>Explore {activeTab.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="flex-1 w-full cine:hidden">
          <div
            onClick={() => setShowModal(true)}
            className="relative group cursor-pointer mat-in aspect-video"
          >
            <img
              src={small(activeTab.image)}
              loading="lazy"
              alt={activeTab.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-600 transition-all duration-300 shadow-xl">
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">{activeTab.title}</span>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm shrink-0 ml-2">
                {activeTab.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      {showModal && createPortal(
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl bg-[#0e1133] border border-white/15 p-6 sm:p-8 shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold">
                Plastron Studio Capabilities Showcase
              </h3>
              <button
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {showcaseTabs.map((card) => (
                <Link
                  key={card.id}
                  href={card.href}
                  onClick={() => setShowModal(false)}
                  className="relative rounded-2xl overflow-hidden aspect-video border border-white/10 group"
                >
                  <img
                    src={small(card.image)}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end justify-between p-3.5">
                    <span className="text-sm font-semibold">{card.label}</span>
                    <ArrowRight className="w-4 h-4 text-amber-400" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </Scene>
  );
}
