"use client";

import { fullScreen, small } from "@/lib/photo";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Letterbox, Scene, expandFromFrame, type SceneBuild } from "@/components/motion/scene";
import { gsap } from "@/components/motion/gsap";
import {
  ArrowDownCircle,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

declare global {
  interface Window {
    particlesJS?: (tagId: string, params: Record<string, unknown>) => void;
  }
}

const slides = [
  {
    title: "Product Photography",
    desc: "Studio-grade product imaging engineered to boost marketplace click-throughs and conversions.",
    tag: "Studio Imaging",
    href: "/services/product-photography",
  },
  {
    title: "Marketplace Optimization",
    desc: "Data-backed A+ content, SEO titles, and storefront design across Amazon, Flipkart & more.",
    tag: "Growth & A+ Content",
    href: "/services/a-plus-branding",
  },
  {
    title: "Brand Solutions",
    desc: "Complete e-commerce ecosystem from 3D animations and AI visuals to full store management.",
    tag: "360° Ecosystem",
    href: "/services/3d-modeling",
  },
];

const bgImages = [
  {
    src: "/photos/h/hero-1.webp",
    alt: "Product Photography Studio",
    href: "/services/product-photography",
  },
  {
    src: "/photos/h/hero-2.webp",
    alt: "Marketplace Growth Suite",
    href: "/services/ecommerce-management",
  },
  {
    src: "/photos/h/hero-3.webp",
    alt: "3D Model Rendering",
    href: "/services/3d-modeling",
  },
  {
    src: "/photos/h/hero-4.webp",
    alt: "A+ Brand Storefront",
    href: "/services/a-plus-branding",
  },
  {
    src: "/photos/h/hero-5.webp",
    alt: "AI Imaging Studio",
    href: "/services/ai-imaging",
  },
];

const platforms = [
  "Amazon Brand Store",
  "Flipkart Assured",
  "Myntra Studio",
  "Ajio Marketplace",
  "Blinkit Quick Commerce",
  "Zepto Storefront",
  "Swiggy Instamart",
  "Shopify D2C",
];

const buildHero: SceneBuild = ({ tl, canvas, one, all, chars, onCleanup }) => {
  // Opening shot: plays once, on inner elements the scroll timeline never touches.
  const opening = gsap
    .timeline({ delay: 0.15 })
    .set(all("[data-intro]"), { opacity: 1 })
    .fromTo(one("[data-lens]"), { scale: 1.45 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0)
    .fromTo(
      all("[data-word]").flatMap((w) =>
        w.classList.contains("bg-clip-text") ? [w] : chars(w),
      ),
      { opacity: 0, yPercent: 110, rotateX: -95, transformPerspective: 700 },
      { opacity: 1, yPercent: 0, rotateX: 0, duration: 1.2, stagger: 0.035, ease: "expo.out" },
      0.1,
    )
    .fromTo(
      all("[data-intro]:not(h1)"),
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" },
      0.5,
    );
  onCleanup(() => opening.revert());

  // Scroll: the headline splits and leaves the frame while the camera moves into the picture.
  const lines = all("[data-line]");
  tl.fromTo(lines[0], { xPercent: 0, opacity: 1 }, { xPercent: -140, opacity: 0, duration: 0.7, ease: "power2.in" }, 0)
    .fromTo(lines[1], { xPercent: 0, scale: 1, opacity: 1 }, { xPercent: 60, scale: 1.9, opacity: 0, duration: 0.75, ease: "power2.in" }, 0)
    .fromTo(lines[2], { xPercent: 0, opacity: 1 }, { xPercent: -90, opacity: 0, duration: 0.65, ease: "power2.in" }, 0.08)
    .fromTo(
      all("[data-leave]"),
      { y: 0, opacity: 1 },
      { y: (i) => window.innerHeight * (0.25 + i * 0.08), opacity: 0, duration: 0.5, stagger: 0.03, ease: "power2.in" },
      0,
    )
    .fromTo(one("[data-far]"), { scale: 1 }, { scale: 1.5, duration: 1.1 }, 0)
    .fromTo(one("[data-card]"), { opacity: 1 }, { opacity: 0, duration: 0.25 }, 0.1)
    .fromTo(one("[data-floor]"), { yPercent: 0 }, { yPercent: 100, duration: 0.3 }, 0);
  const full = expandFromFrame(tl, canvas, one("[data-frame]"), one("[data-visual]"), 0, 1);
  tl.fromTo(one("[data-push]"), { scale: 1 }, { scale: 1.5, duration: 1.4 }, full - 0.15)
    .fromTo(one("[data-light]"), { opacity: 0, xPercent: -40 }, { opacity: 1, xPercent: 40, duration: 1.3 }, full - 0.3);
};

export default function HeroSection() {
  const particlesRef = useRef<HTMLDivElement>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/particles.js/2.0.0/particles.min.js";
    script.async = true;
    script.onload = () => {
      if (particlesRef.current && window.particlesJS) {
        try {
          window.particlesJS("particles-js", {
            particles: {
              number: {
                value: 60,
                density: { enable: true, value_area: 900 },
              },
              color: { value: "#a5b4fc" },
              shape: { type: "circle" },
              opacity: {
                value: 0.4,
                random: true,
                anim: {
                  enable: true,
                  speed: 0.3,
                  opacity_min: 0.1,
                  sync: false,
                },
              },
              size: {
                value: 2.4,
                random: true,
                anim: {
                  enable: true,
                  speed: 1,
                  size_min: 0.5,
                  sync: false,
                },
              },
              line_linked: {
                enable: true,
                distance: 150,
                color: "#818cf8",
                opacity: 0.22,
                width: 1,
              },
              move: {
                enable: true,
                speed: 0.55,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
              },
            },
            interactivity: {
              detect_on: "canvas",
              events: {
                onhover: { enable: true, mode: "repulse" },
                onclick: { enable: true, mode: "push" },
                resize: true,
              },
              modes: {
                repulse: { distance: 140, duration: 0.4 },
                push: { particles_nb: 3 },
              },
            },
            retina_detect: true,
          });
        } catch (err) {
          console.warn("Particles.js initialization warning:", err);
        }
      }
    };
    document.body.appendChild(script);
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      // Hold the picture still once the camera starts moving into it.
      if (window.scrollY > 40) return;
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <Scene
      id="home"
      length={1.3}
      hold
      build={buildHero}
      className="home min-h-screen flex flex-col justify-between overflow-hidden pt-24 bg-[#07091b]"
    >
      <div data-far className="absolute inset-0">
      <div data-lens className="absolute inset-0">
      {bgImages.map((img, idx) => (
        <div
          key={img.src}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-[opacity,scale] duration-1000 ${
            idx === bgIndex ? "opacity-60 scale-105" : "opacity-0 scale-100"
          }`}
          style={{
            backgroundImage: `url('${small(img.src)}')`,
          }}
        />
      ))}

      </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#060818]/92 via-[#0b1033]/60 to-[#0b1033]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060818] via-transparent to-[#060818]/45" />
      <div ref={particlesRef} id="particles-js" className="absolute inset-0 z-0" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <div data-leave>
            <div
              data-intro
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-indigo-200 text-xs sm:text-sm font-semibold mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>E-Commerce Visual &amp; Growth Studio</span>
            </div>
            </div>

            <h1
              data-intro
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-extrabold text-white mb-6 tracking-tight leading-[1.04]"
            >
              <span data-line className="block w-fit">
                <span data-word className="inline-block">Plastron</span>
              </span>{" "}
              <span data-line className="block w-fit">
                <span
                  data-word
                  className="inline-block bg-gradient-to-r from-indigo-300 via-violet-300 to-amber-300 bg-clip-text text-transparent"
                >
                  E-commerce
                </span>
              </span>{" "}
              <span data-line className="block w-fit">
                <span data-word className="inline-block">Solution</span>
              </span>
            </h1>

            {/* Interactive 3-pillar switcher */}
            <div data-leave>
            <div data-intro className="flex flex-wrap gap-2 mb-5">
              {slides.map((s, idx) => (
                <button
                  key={s.title}
                  onClick={() => setSlideIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    idx === slideIndex
                      ? "bg-indigo-600/90 border-indigo-400/60 text-white shadow-md shadow-indigo-500/25"
                      : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  0{idx + 1}. {s.title}
                </button>
              ))}
            </div>
            </div>

            <div data-leave>
            <div data-intro>
            <div key={slideIndex} className="animate-slide-in mb-8 max-w-xl">
              <p
                data-motion-off
                className="text-base sm:text-xl text-slate-200 leading-relaxed"
              >
                {slides[slideIndex].desc}
              </p>
            </div>
            </div>
            </div>

            <div data-leave>
            <div data-intro className="flex flex-wrap items-center gap-4">
              <a href="#services" className="btn">
                <span>Explore Services</span>
                <ArrowDownCircle className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold text-base transition-all duration-300"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div data-card data-cam="still">
            <div
              data-intro
              className="mat p-4! backdrop-blur-2xl"
            >
              <div className="absolute -top-8 -right-8 w-36 h-36 bg-indigo-500/30 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />

              {/* Floating conversion lift pill */}
              <div className="absolute -top-4 -left-4 z-20 rounded-2xl bg-white text-slate-900 px-4 py-2.5 shadow-xl border border-slate-100 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-extrabold leading-none text-slate-900">
                    +40% Avg. Lift
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                    Listing Conversion
                  </p>
                </div>
              </div>

              <Link
                href={bgImages[bgIndex].href}
                data-frame
                className="block relative aspect-[4/3] rounded-2xl overflow-hidden mb-5 border border-white/15 group"
              >
                <img
                  src={small(bgImages[bgIndex].src)}
                  alt={bgImages[bgIndex].alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-indigo-600/95 px-3 py-1.5 rounded-full shadow">
                    <span>{bgImages[bgIndex].alt}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-xs font-mono text-slate-200 bg-black/40 px-2.5 py-1 rounded-full">
                    0{bgIndex + 1} / 0{bgImages.length}
                  </span>
                </div>
              </Link>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl bg-white/[0.06] border border-white/10 py-2.5 px-2">
                  <div className="text-base font-extrabold text-white font-display">
                    500+
                  </div>
                  <div className="text-[11px] text-slate-300">Brands</div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 py-2.5 px-2">
                  <div className="text-base font-extrabold text-amber-300 font-display">
                    1000+
                  </div>
                  <div className="text-[11px] text-slate-300">Projects</div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 py-2.5 px-2">
                  <div className="text-base font-extrabold text-indigo-300 font-display">
                    11+
                  </div>
                  <div className="text-[11px] text-slate-300">Services</div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>

      <Letterbox at={0.8} />

      {/* The framed picture, full screen: the camera moves into it on scroll */}
      <div data-visual aria-hidden className="hidden cine:block invisible absolute inset-0 z-20 overflow-hidden pointer-events-none">
        <div data-push className="absolute inset-0">
          <img {...fullScreen(bgImages[bgIndex].src)} alt="" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#060818]/70 via-transparent to-[#060818]/30" />
        <div data-light className="absolute -inset-1/4 mix-blend-soft-light bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.9),transparent_45%)]" />
      </div>

      {/* Bottom Marketplace Trust Marquee */}
      <div data-floor className="relative z-10 border-t border-white/10 bg-black/30 backdrop-blur-md py-4 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-8">
          {[...platforms, ...platforms].map((platform, idx) => (
            <div
              key={`${platform}-${idx}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-300 whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{platform}</span>
              <span className="text-white/20 ml-6">•</span>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}
