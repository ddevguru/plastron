"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { small } from "@/lib/photo";
import { Scene, type SceneBuild } from "@/components/motion/scene";
import { refreshInOrder, scrollToY } from "@/components/motion/gsap";
import { followFocus, sceneTop } from "@/components/scenes/follow-focus";
import ServiceCardGraphic from "@/components/service-card-graphic";

type ServiceCategory =
  | "All"
  | "Visual & 3D"
  | "Marketplace & Growth"
  | "Design & Tech";

const categories: ServiceCategory[] = [
  "All",
  "Visual & 3D",
  "Marketplace & Growth",
  "Design & Tech",
];

const services = [
  {
    slug: "product-photography",
    title: "Product & Model Photography",
    category: "Visual & 3D" as const,
    description:
      "Professional high-quality product visuals for ecommerce platforms.",
    borderColor: "hover:border-amber-400/70",
  },
  {
    slug: "graphic-design",
    title: "Graphic Designing",
    category: "Visual & 3D" as const,
    description: "Creative designs for banners, thumbnails, and brand materials.",
    borderColor: "hover:border-rose-400/70",
  },
  {
    slug: "product-videography",
    title: "Product & Model Videography",
    category: "Visual & 3D" as const,
    description:
      "High-quality video content showcasing products and 3D models.",
    borderColor: "hover:border-orange-400/70",
  },
  {
    slug: "a-plus-branding",
    title: "A+ & Brand Store Creation",
    category: "Marketplace & Growth" as const,
    description:
      "Enhanced content and branded storefronts for Amazon and marketplaces.",
    borderColor: "hover:border-emerald-400/70",
  },
  {
    slug: "3d-modeling",
    title: "3D Model & Animations",
    category: "Visual & 3D" as const,
    description: "Professional 3D modeling and animation services for products.",
    borderColor: "hover:border-violet-400/70",
  },
  {
    slug: "ai-imaging",
    title: "AI Imaging Services",
    category: "Visual & 3D" as const,
    description:
      "AI-powered image enhancement and generation for ecommerce.",
    borderColor: "hover:border-pink-400/70",
  },
  {
    slug: "ecommerce-management",
    title: "E-commerce Store Management",
    category: "Marketplace & Growth" as const,
    description:
      "End-to-end store optimization and daily management services.",
    borderColor: "hover:border-cyan-400/70",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Designing",
    category: "Design & Tech" as const,
    description:
      "Modern and intuitive user interface and experience design.",
    borderColor: "hover:border-purple-400/70",
  },
  {
    slug: "web-development",
    title: "Website Development & Management",
    category: "Design & Tech" as const,
    description: "Custom responsive websites with full management and support.",
    borderColor: "hover:border-sky-400/70",
  },
  {
    slug: "quick-commerce",
    title: "Quick Commerce Onboarding",
    category: "Marketplace & Growth" as const,
    description: "Fast and efficient onboarding for quick commerce platforms.",
    borderColor: "hover:border-yellow-400/70",
  },
  {
    slug: "app-development",
    title: "App Development",
    category: "Design & Tech" as const,
    description: "iOS and Android mobile app development for your business.",
    borderColor: "hover:border-indigo-400/70",
  },
];

const SEG = 0.56; // screens of scroll per service
const FINALE = 0.8;
const deckLength = (count: number) => (count - 1) * SEG + 0.25 + FINALE;
const TINTS = ["#ffffff", "#eef2ff", "#fdf4ff", "#fffbeb", "#ecfeff"];

/**
 * Horizontal deck. The active service stands in front at full size; its neighbours wait
 * behind it, turned away and dimmed. At the end the last service grows until it fills the
 * screen and becomes the way into the next scene.
 */
const build: SceneBuild = ({ tl, root, canvas, length, one, all, onCleanup }) => {
  const cards = all("[data-card]");
  const small = window.innerWidth < 1024;
  const side = small ? 0.86 : 0.6;
  const move = SEG * 0.6;
  // d: distance from the active place. 2 waiting, 1 next, 0 active, -1 previous, -2 gone.
  const pose = (d: number): gsap.TweenVars => ({
    x: () => window.innerWidth * side * d * (Math.abs(d) === 2 ? 0.75 : 1),
    z: -420 * Math.abs(d),
    rotateY: -Math.sign(d) * (small ? 24 : 36),
    opacity: Math.abs(d) === 2 ? 0 : 1,
    zIndex: 10 - Math.abs(d) * 4, // the active card always covers its neighbours
  });

  cards.forEach((card, i) => {
    const img = card.querySelector("img[data-film]");
    const dim = card.querySelector("[data-dim]");
    const copy = card.querySelectorAll("[data-copy]");
    const number = card.querySelector("[data-num]");
    const firstTurn = Math.max(0, i - 2);
    for (let turn = firstTurn; turn <= Math.min(i + 1, cards.length - 2); turn++) {
      const d = i - turn;
      const at = (turn + 1) * SEG - move;
      const immediateRender = turn === firstTurn;
      tl.fromTo(
        card,
        pose(d),
        { ...pose(d - 1), duration: move, ease: "power2.inOut", immediateRender },
        at,
      );
      tl.fromTo(
        dim,
        { opacity: d === 0 ? 0 : 0.6 },
        { opacity: d === 1 ? 0 : 0.6, duration: move, immediateRender },
        at,
      );
    }
    if (i > 0) {
      const at = i * SEG - move;
      tl.fromTo(img, { scale: 1.45, xPercent: 10 }, { scale: 1.06, xPercent: 0, duration: move, ease: "power2.out" }, at)
        .fromTo(number, { xPercent: 60 }, { xPercent: 0, duration: move, ease: "power2.out" }, at)
        .fromTo(
          copy,
          { y: 60, opacity: 0, rotateX: -50, transformPerspective: 700 },
          { y: 0, opacity: 1, rotateX: 0, duration: move * 0.45, stagger: move * 0.05, ease: "power2.out" },
          at + move * 0.45,
        );
    }
    if (i < cards.length - 1) {
      // The copy has left before the next card crosses it.
      tl.fromTo(
        copy,
        { x: 0, autoAlpha: 1 },
        { x: -70, autoAlpha: 0, duration: move * 0.35, ease: "power2.in", immediateRender: false },
        (i + 1) * SEG - move,
      );
    }
  });

  // Finale: the last service opens up to the whole screen.
  const last = cards[cards.length - 1];
  const deck = one("[data-deck]");
  const at = length - FINALE;
  tl.fromTo(
    last,
    { scale: 1, y: 0 },
    {
      scale: () =>
        Math.max(canvas.offsetWidth / last.offsetWidth, canvas.offsetHeight / last.offsetHeight) * 1.04,
      y: () => canvas.offsetHeight / 2 - (deck.offsetTop + last.offsetTop + last.offsetHeight / 2),
      duration: FINALE * 0.85,
      ease: "power2.inOut",
      immediateRender: false,
    },
    at,
  )
    .fromTo(
      last.querySelectorAll("[data-copy], [data-num]"),
      { opacity: 1 },
      { opacity: 0, duration: FINALE * 0.35, immediateRender: false },
      at,
    )
    .fromTo(one("[data-head]"), { y: 0, opacity: 1 }, { y: -90, opacity: 0, duration: FINALE * 0.4, ease: "power2.in" }, at);

  TINTS.forEach((c, i) => {
    if (i === 0) return;
    tl.fromTo(
      one("[data-tint]"),
      { backgroundColor: TINTS[i - 1] },
      { backgroundColor: c, duration: (length / TINTS.length) * 0.7, immediateRender: i === 1 },
      (length / TINTS.length) * i,
    );
  });
  onCleanup(followFocus(root, "[data-card]", (i) => i * SEG + 0.02));
};

export default function ServicesSection({ images }: { images: Record<string, string> }) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const filtered = useRef(false);
  const [near, setNear] = useState(false);

  // Cards waiting behind the active one are not "in view" yet, so load all pictures one screen early.
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "150% 0px" });
    io.observe(document.getElementById("services")!);
    return () => io.disconnect();
  }, []);

  const visibleServices =
    activeCategory === "All"
      ? services
      : services.filter((s) => s.category === activeCategory);

  // A new filter rebuilds the deck: start it from its first card.
  useEffect(() => {
    if (!filtered.current) return;
    const root = document.getElementById("services");
    if (!root || !document.documentElement.classList.contains("motion-on")) return;
    refreshInOrder();
    scrollToY(sceneTop(root) + 2, true);
  }, [activeCategory]);

  return (
    <Scene
      id="services"
      enter="circle"
      hold
      length={deckLength(visibleServices.length)}
      build={build}
      deps={[activeCategory]}
      className="skills bg-white py-24 cine:pt-24 cine:lg:pt-28 cine:pb-8 cine:flex cine:flex-col"
    >
      <div data-tint className="absolute inset-0 bg-white" />
      <div className="absolute inset-0 bg-grid-slate" />

      <div
        data-head
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 cine:lg:grid cine:lg:grid-cols-[auto_minmax(0,1fr)] cine:lg:gap-16 cine:lg:items-end cine:lg:mb-7"
      >
        <div data-enter-zoom className="text-center cine:lg:text-left">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-4 cine:mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Studio Capabilities</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 cine:mb-2 cine:lg:text-7xl cine:lg:leading-[1] cine:lg:mb-0">
            Our{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
        </div>
        <div>
          <p className="text-slate-600 text-base sm:text-lg text-center max-w-2xl mx-auto mb-10 cine:mb-4 cine:max-sm:text-sm cine:lg:text-left cine:lg:mx-0 cine:lg:text-base">
            End-to-end visual production, marketplace growth, and digital engineering crafted to convert shoppers into loyal customers.
          </p>
          {/* Category Filter Bar */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12 cine:mb-4 cine:lg:mb-0 cine:lg:justify-start cine:max-sm:flex-nowrap cine:max-sm:justify-start cine:max-sm:overflow-x-auto cine:max-sm:-mx-4 cine:max-sm:px-4 [scrollbar-width:none]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                filtered.current = true;
                setActiveCategory(cat);
              }}
              className={`shrink-0 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/15"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {cat}
            </button>
          ))}
          </div>
        </div>
      </div>

      <div
        data-deck
        className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 cine:block cine:flex-1 cine:min-h-0 cine:max-w-none cine:p-0 cine:[perspective:1500px] cine:z-20"
      >
        {visibleServices.map((service, idx) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            data-card
            onMouseEnter={() => setHoveredSlug(service.slug)}
            onMouseLeave={() => setHoveredSlug(null)}
            className="group block h-full cine:absolute cine:inset-y-0 cine:left-[7vw] cine:right-[7vw] cine:lg:left-[18vw] cine:lg:right-[18vw] cine:h-auto"
          >
            <div
              className={`service-card ${service.borderColor} relative overflow-hidden bg-white rounded-3xl border border-slate-200/80 p-4 w-full h-full flex flex-col justify-between cine:rounded-[32px] cine:p-2.5 cine:lg:p-3 cine:justify-start cine:lg:flex-row-reverse cine:border-white/25 cine:bg-[linear-gradient(140deg,#2a2f7c,#15174a_45%,#0d0f33)] cine:shadow-2xl cine:shadow-indigo-950/40`}
            >
              <div className="mat-in hidden cine:block h-[46%] shrink-0 cine:lg:h-full cine:lg:w-[58%]">
                <img
                  data-film
                  src={small(images[service.slug])}
                  srcSet={`${small(images[service.slug])} 1100w, ${images[service.slug]} 2400w`}
                  sizes="(max-width: 1024px) 86vw, 40vw"
                  alt=""
                  loading={near ? "eager" : "lazy"}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <span
                data-num
                aria-hidden
                className="hidden cine:lg:block absolute left-9 top-7 font-display font-extrabold text-[5.5vw] leading-none text-white/15"
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div data-dim className="hidden cine:block absolute inset-0 z-10 bg-[#05061a] opacity-0 pointer-events-none" />

              <div className="relative cine:p-5 cine:lg:p-9 cine:lg:flex-1 cine:lg:min-w-0 cine:lg:flex cine:lg:flex-col cine:lg:justify-end">
                <div className="cine:hidden">
                  <ServiceCardGraphic slug={service.slug} isHovered={hoveredSlug === service.slug} />
                </div>

                <div className="px-3 pt-5 cine:p-0">
                  <div data-copy className="flex items-center justify-between mb-2 cine:mb-4">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 cine:bg-white/15 cine:text-white">
                      {service.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 cine:text-amber-300 cine:text-base cine:lg:hidden">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    data-copy
                    className="text-lg md:text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-[color] mb-2 cine:text-white cine:group-hover:text-indigo-200 cine:text-2xl cine:lg:text-[clamp(1.7rem,2.7vw,3.1rem)] cine:leading-[1.08] cine:mb-4"
                  >
                    {service.title}
                  </h3>
                  <p data-copy className="text-slate-600 leading-relaxed text-sm cine:text-slate-200 cine:lg:text-base">
                    {service.description}
                  </p>
                </div>

                <div
                  data-copy
                  className="mx-3 mt-5 pt-3.5 pb-1 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500 cine:mx-0 cine:border-white/20 cine:text-white cine:max-lg:mt-4"
                >
                  <span>See how we work</span>
                  <span className="inline-flex items-center gap-1.5">
                    Explore Portfolio
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Scene>
  );
}
