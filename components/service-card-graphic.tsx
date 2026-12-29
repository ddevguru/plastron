"use client";

import {
  Camera,
  Sparkles,
  Play,
  TrendingUp,
  Zap,
  ShoppingBag,
  Star,
  Code2,
  MousePointer2,
  Box,
  Layers,
  Wand2,
  Clock,
  CheckCircle2,
  Smartphone,
} from "lucide-react";

interface ServiceCardGraphicProps {
  slug: string;
  isHovered: boolean;
}

export default function ServiceCardGraphic({
  slug,
  isHovered,
}: ServiceCardGraphicProps) {
  switch (slug) {
    case "product-photography":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] p-4 flex items-center justify-center">
          {/* Studio spotlight glow */}
          <div
            className={`absolute -top-10 left-1/2 -translate-x-1/2 w-44 h-44 rounded-full bg-amber-400/25 blur-2xl transition-transform duration-500 ${
              isHovered ? "scale-125 opacity-90" : "scale-100 opacity-60"
            }`}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[length:16px_16px]" />

          {/* Viewfinder frame */}
          <div className="relative w-full max-w-[230px] h-32 rounded-xl overflow-hidden border border-white/20 shadow-2xl">
            <img
              src="/photos/h/card-1-sm.webp"
              alt="Studio Setup"
              className={`w-full h-full object-cover transition-transform duration-700 ${
                isHovered ? "scale-110" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/35" />

            {/* Camera focus corner brackets */}
            <span
              className={`absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-amber-400 transition-all duration-300 ${
                isHovered ? "translate-x-1 translate-y-1" : ""
              }`}
            />
            <span
              className={`absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-amber-400 transition-all duration-300 ${
                isHovered ? "-translate-x-1 translate-y-1" : ""
              }`}
            />
            <span
              className={`absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-amber-400 transition-all duration-300 ${
                isHovered ? "translate-x-1 -translate-y-1" : ""
              }`}
            />
            <span
              className={`absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-amber-400 transition-all duration-300 ${
                isHovered ? "-translate-x-1 -translate-y-1" : ""
              }`}
            />

            {/* Top HUD */}
            <div className="absolute top-2 left-3 right-3 flex items-center justify-between text-[9px] font-mono text-white/90">
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                RAW 60MP
              </span>
              <span className="text-amber-300">f/1.8 • ISO 100</span>
            </div>

            {/* Bottom badge */}
            <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-[10px] font-semibold text-white border border-white/15">
                <Camera className="w-3 h-3 text-amber-400" />
                Studio Lit
              </span>
            </div>
          </div>
        </div>
      );

    case "graphic-design":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#2a0a18] via-[#4c0519] to-[#1e1b4b] p-4 flex items-center justify-center">
          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-rose-500/30 rounded-full blur-2xl" />
          <div className="absolute -top-8 -left-8 w-36 h-36 bg-amber-400/20 rounded-full blur-2xl" />

          {/* Artboard card */}
          <div
            className={`relative w-44 h-28 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-3 shadow-2xl transition-transform duration-500 ${
              isHovered ? "-rotate-2 scale-105" : "rotate-0"
            }`}
          >
            {/* Bezier vector curve SVG */}
            <svg viewBox="0 0 160 72" className="w-full h-full overflow-visible">
              <path
                d="M12 56 C 45 10, 110 62, 148 16"
                fill="none"
                stroke="url(#gradDesign)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="12"
                y1="56"
                x2="45"
                y2="10"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <line
                x1="148"
                y1="16"
                x2="110"
                y2="62"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle cx="45" cy="10" r="3.5" fill="#fb7185" />
              <circle cx="110" cy="62" r="3.5" fill="#fbbf24" />
              <rect
                x="8"
                y="52"
                width="8"
                height="8"
                rx="1.5"
                fill="#fff"
                stroke="#f43f5e"
                strokeWidth="2"
              />
              <rect
                x="144"
                y="12"
                width="8"
                height="8"
                rx="1.5"
                fill="#fff"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <defs>
                <linearGradient id="gradDesign" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="50%" stopColor="#f472b6" />
                  <stop offset="100%" stopColor="#fbbf24" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Floating Pantone swatches */}
          <div
            className={`absolute bottom-3 right-3 flex -space-x-1.5 transition-transform duration-500 ${
              isHovered ? "translate-y-[-4px] scale-105" : ""
            }`}
          >
            {["#f43f5e", "#fb923c", "#facc15", "#38bdf8", "#a855f7"].map(
              (c) => (
                <div
                  key={c}
                  className="w-5 h-7 rounded-md border border-white/50 shadow-md"
                  style={{ backgroundColor: c }}
                />
              )
            )}
          </div>

          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10px] font-mono text-rose-100">
            VECTOR • BRAND
          </span>
        </div>
      );

    case "product-videography":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a0d05] via-[#431407] to-[#1e1b4b] p-4 flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/25 rounded-full blur-2xl" />

          {/* Video frame */}
          <div className="relative flex-1 rounded-xl bg-slate-950/75 border border-white/15 overflow-hidden flex items-center justify-center mb-2.5">
            <img
              src="/photos/h/card-2-sm.webp"
              alt="Video Production"
              className={`absolute inset-0 w-full h-full object-cover opacity-55 transition-transform duration-700 ${
                isHovered ? "scale-110" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div
              className={`relative z-10 w-11 h-11 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/40 transition-transform duration-300 ${
                isHovered ? "scale-115" : "scale-100"
              }`}
            >
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
            <span className="absolute top-2 left-2.5 px-2 py-0.5 rounded bg-black/60 text-[9px] font-mono text-orange-200 border border-white/10">
              4K • 60FPS
            </span>
            <span className="absolute bottom-2 right-2.5 text-[9px] font-mono text-white/80">
              00:15 / 00:30
            </span>
          </div>

          {/* Editing timeline track */}
          <div className="relative h-6 rounded-lg bg-black/50 border border-white/10 px-2 flex items-center gap-1.5 overflow-hidden">
            <div className="h-3 w-12 rounded-sm bg-orange-500/80" />
            <div className="h-3 w-16 rounded-sm bg-amber-400/80" />
            <div className="h-3 w-10 rounded-sm bg-indigo-400/80" />
            <div className="h-3 flex-1 rounded-sm bg-emerald-400/60" />
            <div
              className={`absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_#fff] transition-all duration-700 ${
                isHovered ? "left-[72%]" : "left-[32%]"
              }`}
            />
          </div>
        </div>
      );

    case "a-plus-branding":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#022c22] via-[#064e3b] to-[#0f172a] p-4 flex items-center justify-center">
          <div className="absolute -top-6 right-4 w-36 h-36 bg-emerald-400/25 rounded-full blur-2xl" />

          {/* Storefront browser card */}
          <div
            className={`relative w-full max-w-[235px] rounded-xl bg-white shadow-2xl overflow-hidden transition-transform duration-500 ${
              isHovered ? "-translate-y-1 scale-[1.03]" : ""
            }`}
          >
            <div className="h-5 bg-slate-900 px-2.5 flex items-center justify-between">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[8px] font-mono text-emerald-300">
                amazon.in/brand-store
              </span>
            </div>

            <div className="p-2.5 space-y-2">
              <div className="relative h-12 rounded-lg overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-500 flex items-center justify-between px-3 text-white">
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-emerald-100 font-bold">
                    Flagship Store
                  </p>
                  <p className="text-xs font-extrabold">A+ Brand Hero</p>
                </div>
                <ShoppingBag className="w-5 h-5 text-white/80" />
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="rounded-md bg-slate-100 p-1.5 flex flex-col gap-1"
                  >
                    <div className="h-5 rounded bg-gradient-to-br from-emerald-100 to-teal-100" />
                    <div className="flex items-center gap-0.5">
                      <Star className="w-2 h-2 text-amber-400 fill-amber-400" />
                      <span className="text-[8px] font-bold text-slate-600">
                        4.9
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "3d-modeling":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#170936] via-[#2e1065] to-[#0f172a] p-4 flex items-center justify-center">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(167,139,250,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(167,139,250,0.1)_1px,transparent_1px)] bg-[length:22px_22px]" />
          <div
            className={`absolute w-40 h-40 rounded-full bg-violet-500/35 blur-2xl transition-transform duration-500 ${
              isHovered ? "scale-125" : "scale-95"
            }`}
          />

          {/* Isometric 3D geometric SVG artwork */}
          <div
            className={`relative z-10 transition-transform duration-700 ${
              isHovered ? "rotate-12 scale-110" : "rotate-0"
            }`}
          >
            <svg width="118" height="118" viewBox="0 0 120 120">
              <defs>
                <linearGradient id="cubeTop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e9d5ff" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
                <linearGradient id="cubeLeft" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9333ea" />
                  <stop offset="100%" stopColor="#4c1d95" />
                </linearGradient>
                <linearGradient id="cubeRight" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#c084fc" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
              {/* Outer wireframe ring */}
              <ellipse
                cx="60"
                cy="60"
                rx="50"
                ry="22"
                fill="none"
                stroke="rgba(216,180,254,0.45)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                transform="rotate(-22 60 60)"
              />
              {/* Isometric 3D cube */}
              <polygon points="60,20 96,40 60,60 24,40" fill="url(#cubeTop)" />
              <polygon
                points="24,40 60,60 60,100 24,80"
                fill="url(#cubeLeft)"
              />
              <polygon
                points="96,40 60,60 60,100 96,80"
                fill="url(#cubeRight)"
              />
              {/* Highlight edge */}
              <polyline
                points="24,40 60,60 96,40"
                fill="none"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="1.5"
              />
              <line
                x1="60"
                y1="60"
                x2="60"
                y2="100"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-violet-200">
            <Box className="w-3 h-3 text-violet-300" />
            360° RENDER
          </span>
          <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-violet-500/30 border border-violet-300/30 text-[9px] font-mono text-violet-100">
            X • Y • Z
          </span>
        </div>
      );

    case "ai-imaging":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#2d0626] via-[#500724] to-[#1e1b4b] p-4 flex flex-col justify-between">
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full bg-pink-500/30 blur-2xl transition-transform duration-500 ${
              isHovered ? "scale-125" : "scale-100"
            }`}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-500/25 border border-pink-300/30 text-[10px] font-semibold text-pink-100">
              <Sparkles className="w-3 h-3 text-amber-300" />
              AI Scene Gen
            </span>
            <span className="text-[10px] font-mono text-pink-200">4x Upscale</span>
          </div>

          {/* Split enhancement preview */}
          <div className="relative z-10 h-22 rounded-xl overflow-hidden border border-white/20 shadow-xl my-1">
            <img
              src="/photos/h/card-3-sm.webp"
              alt="AI Imaging"
              className="w-full h-full object-cover"
            />
            {/* Shimmer scan divider */}
            <div
              className={`absolute inset-y-0 left-0 bg-slate-950/55 backdrop-grayscale border-r-2 border-pink-400 transition-all duration-700 ${
                isHovered ? "w-[22%]" : "w-[48%]"
              }`}
            >
              <span className="absolute bottom-1.5 left-2 text-[9px] font-mono text-white/80">
                RAW
              </span>
            </div>
            <span className="absolute bottom-1.5 right-2 text-[9px] font-mono px-1.5 py-0.5 rounded bg-pink-600/90 text-white">
              AI ENHANCED
            </span>
          </div>

          {/* Prompt chip */}
          <div className="relative z-10 rounded-lg bg-black/45 border border-white/10 px-2.5 py-1.5 flex items-center gap-2 text-[10px] text-pink-100">
            <Wand2 className="w-3 h-3 text-pink-400 shrink-0" />
            <span className="truncate font-mono">
              &ldquo;Luxury marble podium, soft rim light...&rdquo;
            </span>
          </div>
        </div>
      );

    case "ecommerce-management":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#042f2e] via-[#083344] to-[#0f172a] p-4 flex flex-col justify-between">
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-cyan-400/20 rounded-full blur-2xl" />

          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-cyan-300 font-bold">
                Monthly Revenue
              </p>
              <p className="text-lg font-extrabold text-white font-display">
                +148% Growth
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-bold text-emerald-300">
              <TrendingUp className="w-3 h-3" />
              4.6x ROAS
            </span>
          </div>

          {/* Animated bar + trend visualization */}
          <div className="relative z-10 flex items-end gap-2 h-20 pt-2">
            {[42, 58, 50, 74, 68, 92, 100].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-500 to-emerald-400 transition-all duration-500"
                style={{
                  height: `${isHovered ? Math.min(100, h + 6) : h * 0.85}%`,
                  opacity: 0.65 + i * 0.05,
                }}
              />
            ))}
          </div>
        </div>
      );

    case "ui-ux-design":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#1e103c] via-[#3b0764] to-[#0f172a] p-4 flex items-center justify-center">
          <div className="absolute -left-6 bottom-0 w-36 h-36 bg-purple-500/30 rounded-full blur-2xl" />

          {/* Layered UI cards */}
          <div className="relative w-full max-w-[230px] h-32">
            <div
              className={`absolute left-0 top-2 w-32 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-3 shadow-lg transition-transform duration-500 ${
                isHovered ? "-translate-x-1 -translate-y-1" : ""
              }`}
            >
              <div className="text-lg font-extrabold text-white font-display leading-none mb-1.5">
                Aa
              </div>
              <div className="h-1.5 w-16 rounded bg-purple-300/60 mb-1" />
              <div className="h-1.5 w-12 rounded bg-white/30 mb-2.5" />
              <div className="flex gap-1.5">
                <span className="w-4 h-4 rounded-full bg-purple-400" />
                <span className="w-4 h-4 rounded-full bg-cyan-400" />
                <span className="w-4 h-4 rounded-full bg-amber-300" />
              </div>
            </div>

            <div
              className={`absolute right-0 bottom-1 w-32 rounded-xl bg-white p-3 shadow-2xl transition-transform duration-500 ${
                isHovered ? "translate-x-1 translate-y-[-3px]" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] font-bold text-slate-700">
                  UI Kit
                </span>
                <div className="w-7 h-4 rounded-full bg-purple-600 p-0.5 flex justify-end">
                  <span className="w-3 h-3 rounded-full bg-white" />
                </div>
              </div>
              <div className="h-2 w-full rounded bg-slate-100 mb-1.5" />
              <div className="h-6 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 flex items-center justify-center text-[9px] font-bold text-white">
                Add to Cart
              </div>
            </div>

            <MousePointer2
              className={`absolute left-[54%] top-[48%] w-5 h-5 text-amber-300 fill-amber-300 drop-shadow-md transition-transform duration-500 ${
                isHovered ? "translate-x-2 -translate-y-2 scale-110" : ""
              }`}
            />
          </div>
        </div>
      );

    case "web-development":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#082f49] via-[#0f172a] to-[#1e293b] p-4 flex items-center justify-center">
          <div className="absolute -top-8 right-0 w-40 h-40 bg-sky-400/20 rounded-full blur-2xl" />

          <div
            className={`relative w-full max-w-[240px] rounded-xl bg-[#0b1120] border border-sky-400/25 shadow-2xl overflow-hidden transition-transform duration-500 ${
              isHovered ? "-translate-y-1 scale-[1.02]" : ""
            }`}
          >
            <div className="h-6 bg-slate-900/90 border-b border-white/10 px-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Code2 className="w-3 h-3 text-sky-400" />
                <span className="text-[9px] font-mono text-slate-300">
                  storefront.tsx
                </span>
              </div>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                99 Speed
              </span>
            </div>

            <div className="p-3 font-mono text-[10px] leading-relaxed space-y-1">
              <div>
                <span className="text-sky-400">export</span>{" "}
                <span className="text-violet-400">function</span>{" "}
                <span className="text-amber-300">Storefront</span>() {"{"}
              </div>
              <div className="pl-3 text-slate-300">
                <span className="text-pink-400">return</span> &lt;
                <span className="text-emerald-400">HeroBanner</span>{" "}
                <span className="text-sky-300">fast</span> /&gt;;
              </div>
              <div>{"}"}</div>
            </div>

            <div className="px-3 pb-2.5 flex items-center gap-1.5">
              <span className="h-1.5 flex-1 rounded-full bg-sky-500/80" />
              <span className="h-1.5 w-10 rounded-full bg-emerald-400/80" />
            </div>
          </div>
        </div>
      );

    case "quick-commerce":
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#271802] via-[#451a03] to-[#0f172a] p-4 flex flex-col justify-between">
          <div className="absolute -right-6 -bottom-6 w-40 h-40 bg-amber-400/25 rounded-full blur-2xl" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/35 text-[10px] font-bold text-amber-200">
              <Zap className="w-3 h-3 text-amber-300 fill-amber-300" />
              10-Min Delivery Ready
            </span>
            <Clock className="w-4 h-4 text-amber-300" />
          </div>

          {/* Express route visual */}
          <div className="relative z-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-3">
            <div className="flex items-center justify-between text-[10px] font-semibold text-white mb-2">
              <span>Dark Store Hub</span>
              <span className="text-amber-300 font-mono">08:45 mins</span>
            </div>
            <div className="relative h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-700 ${
                  isHovered ? "w-[92%]" : "w-[68%]"
                }`}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[9px] text-amber-100/90">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Blinkit
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Zepto
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Instamart
              </span>
            </div>
          </div>
        </div>
      );

    case "app-development":
    default:
      return (
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#111827] via-[#1e1b4b] to-[#312e81] p-4 flex items-center justify-center gap-4">
          <div className="absolute top-0 left-1/3 w-36 h-36 bg-indigo-500/30 rounded-full blur-2xl" />

          {/* Phone mockup */}
          <div
            className={`relative z-10 w-24 h-36 rounded-2xl bg-slate-950 border-2 border-indigo-400/50 p-2 shadow-2xl flex flex-col justify-between transition-transform duration-500 ${
              isHovered ? "-rotate-3 scale-105" : ""
            }`}
          >
            <div className="w-8 h-1 rounded-full bg-slate-700 mx-auto" />
            <div className="rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 p-2 text-white">
              <Smartphone className="w-3.5 h-3.5 mb-1" />
              <div className="h-1.5 w-10 rounded bg-white/80 mb-1" />
              <div className="h-1 w-7 rounded bg-white/50" />
            </div>
            <div className="space-y-1">
              <div className="h-2 rounded bg-slate-800" />
              <div className="h-4 rounded bg-cyan-500/80 flex items-center justify-center text-[8px] font-bold text-white">
                Checkout
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-[10px] font-semibold text-white">
              <Layers className="w-3 h-3 text-indigo-300" />
              iOS &amp; Android
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/25 border border-indigo-300/30 text-[10px] font-mono text-indigo-100">
              Native 60 FPS
            </span>
          </div>
        </div>
      );
  }
}

