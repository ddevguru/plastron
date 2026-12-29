"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Rocket,
  Handshake,
  Star,
  Heart,
  Target,
  Eye,
  ArrowRight,
  Sparkles,
  Quote,
} from "lucide-react";
import { Scene } from "@/components/motion/scene";
import { AboutIntro } from "@/components/scenes/about-intro";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";

const values = [
  {
    icon: Rocket,
    title: "Innovation",
    desc: "Constantly pushing creative and technical boundaries for modern brands.",
    accent: "from-indigo-500 to-blue-600",
  },
  {
    icon: Handshake,
    title: "Integrity",
    desc: "Transparent partnerships built on clarity, timelines, and measurable ROI.",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "Studio-grade quality across every pixel, listing, and storefront.",
    accent: "from-amber-500 to-orange-500",
  },
  {
    icon: Heart,
    title: "Client Success",
    desc: "Your marketplace growth and conversion lift are our north star.",
    accent: "from-rose-500 to-pink-600",
  },
];

const milestones = [
  { num: "500+", label: "Brands Empowered" },
  { num: "1,000+", label: "Projects Delivered" },
  { num: "11", label: "Specialized Services" },
  { num: "50+", label: "Creative & Tech Experts" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutIntro image="/photos/h/about-1.webp" facts={milestones}>
            <div>
              <div data-intro>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Our Story</span>
              </span>
              </div>
            </div>
            <div>
              <div data-intro>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                About{" "}
                <span className="bg-gradient-to-r from-indigo-300 to-amber-300 bg-clip-text text-transparent">
                  Plastron
                </span>
              </h1>
              </div>
            </div>
            <div>
              <div data-intro>
              <p className="text-lg sm:text-xl text-slate-300 max-w-3xl leading-relaxed mb-12">
                Discover the story, mission, and vision behind Plastron E-commerce Solution — helping ambitious brands stand out and scale across every marketplace.
              </p>
              </div>
            </div>
        </AboutIntro>

        <Scene enter="circle" hold className="py-28 px-4 sm:px-6 lg:px-8 bg-white flex items-center">
          <div className="w-full max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              <div
                className="flex-1 flex justify-center">
                <div data-turn className="relative p-3 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-amber-400/20 shadow-2xl shadow-slate-200/80">
                  <div data-iris className="relative w-72 sm:w-80 h-96 rounded-2xl overflow-hidden bg-slate-100">
                    <Image
                      src="/images/founder.png"
                      alt="Harsh Gala — Founder of Plastron E-commerce Solution"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 left-6 right-6 rounded-2xl bg-white border border-slate-200/80 px-5 py-3 shadow-lg flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Harsh Gala
                      </p>
                      <p className="text-xs text-indigo-600 font-semibold">
                        Founder &amp; Director
                      </p>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-semibold">
                      Plastron
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="flex-1 pt-4 lg:pt-0">
                <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-4">
                  Leadership
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-3">
                  Our Founder
                </h2>
                <p className="text-indigo-600 mb-6 font-bold text-lg">
                  Harsh Gala
                </p>
                <p data-fill className="text-base sm:text-lg text-slate-700 mb-5 leading-relaxed">
                  With a passion for e-commerce excellence and years of industry experience, Harsh Gala founded Plastron E-commerce Solution to revolutionize how brands approach online selling.
                </p>
                <p data-fill className="text-base sm:text-lg text-slate-700 mb-6 leading-relaxed">
                  His vision is to empower businesses of all sizes with professional, innovative solutions that drive real results in the competitive digital marketplace.
                </p>

                <blockquote className="rounded-2xl bg-slate-50 border-l-4 border-indigo-600 p-5 mb-8 text-slate-700 text-sm sm:text-base italic flex gap-3">
                  <Quote className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  <span>
                    &ldquo;Great products deserve presentation that converts — when studio craft meets marketplace strategy, brands scale effortlessly.&rdquo;
                  </span>
                </blockquote>

                <Link href="/#contact" className="btn">
                  <span>Partner With Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Scene>

        <Scene enter="split" hold className="py-28 px-4 sm:px-6 lg:px-8 bg-slate-100 flex items-center">
          <div className="w-full max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div
                data-depth="left"
                className="panel-light p-8 md:p-11">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                  Our Mission
                </h3>
                <p data-fill className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  To empower e-commerce businesses with cutting-edge professional services and strategic support, enabling them to maximize their online presence, increase sales, and build lasting customer relationships across all digital platforms.
                </p>
              </div>

              <div
                data-depth="right"
                className="panel-light p-8 md:p-11">
                <div className="w-12 h-12 rounded-2xl bg-violet-50 border border-violet-100 flex items-center justify-center mb-6">
                  <Eye className="w-6 h-6 text-violet-600" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                  Our Vision
                </h3>
                <p data-fill className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  To become the most trusted and innovative e-commerce solutions provider in Asia, known for delivering exceptional results, fostering long-term partnerships, and continuously pushing the boundaries of what&apos;s possible in digital commerce.
                </p>
              </div>
            </div>
          </div>
        </Scene>

        <Scene enter="diagonal" className="py-28 px-4 sm:px-6 lg:px-8 bg-white flex items-center">
          <div className="w-full max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-4">
                Principles
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900">
                Our Core{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Values
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    data-depth="deal"
                    className="panel-light group text-center p-8">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${val.accent} flex items-center justify-center mx-auto mb-5 shadow-md group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Scene>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
