"use client";

import { Scene } from "@/components/motion/scene";
import { MessageSquareQuote, Star, StarHalf, Quote, TrendingUp } from "lucide-react";

const testimonials = [
  {
    avatar: "A",
    name: "Aman S.",
    role: "Top-rated Amazon Seller",
    metric: "+42% Conversion Lift",
    content:
      "Sharper images and optimized listings boosted our conversions within weeks. A reliable growth partner for any serious seller.",
    rating: 5,
    stars: 5,
  },
  {
    avatar: "P",
    name: "Priya K.",
    role: "D2C Brand Owner",
    metric: "3.2x Storefront Growth",
    content:
      "Clean visuals, consistent marketplace support, and clear reporting helped our brand stand out on Flipkart and scale faster.",
    rating: 4.8,
    stars: 4.5,
  },
  {
    avatar: "R",
    name: "Rahul M.",
    role: "Founder, D2C Startup",
    metric: "End-to-End Scale",
    content:
      "End‑to‑end support—from catalog setup to ads—helped us establish a strong ecommerce presence and grow sales sustainably.",
    rating: 5,
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <Scene
      id="testimonials"
      enter="circle"
      hold
      className="testimonials bg-gradient-to-br from-[#080a22] via-[#0e0f31] to-[#1a1b4d] py-28 flex items-center"
    >
      <div data-drift="260" className="absolute -top-24 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-4">
            <MessageSquareQuote className="w-3.5 h-3.5 text-amber-400" />
            <span>Client Stories</span>
          </span>
          <h2 className="heading block! mb-4 text-white">
            Client <span>Testimonials</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Brands that partner with Plastron E-commerce Solution see sharper visuals, better listings, and more consistent growth across marketplaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {testimonials.map((item, idx) => (
            <div
              key={item.name}
              data-depth="deal"
              className={`panel p-3 flex flex-col ${idx === 1 ? "md:-mt-6 md:mb-6" : ""}`}
            >
              <div className="rounded-[20px] bg-gradient-to-br from-indigo-500/45 via-violet-500/25 to-amber-400/15 px-6 py-5 flex items-center justify-between gap-4">
                <span className="font-display font-extrabold text-2xl lg:text-[1.7rem] leading-tight text-white">{item.metric}</span>
                <TrendingUp className="w-6 h-6 shrink-0 text-amber-300" />
              </div>

              <div className="relative px-5 pt-7 pb-6 flex-1">
                <Quote className="absolute top-5 right-5 w-14 h-14 text-indigo-300/15 fill-indigo-300/10" />
                <p className="relative text-base lg:text-lg text-slate-100 leading-relaxed">
                  &ldquo;{item.content}&rdquo;
                </p>
              </div>

              <div className="px-5 flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center text-white font-display font-bold text-lg">
                  {item.avatar}
                </div>
                <div className="flex flex-col">
                  <h4 className="text-lg font-bold text-white">{item.name}</h4>
                  <p className="text-xs font-medium text-indigo-200">{item.role}</p>
                </div>
              </div>

              <div className="mx-5 mb-3 flex justify-between items-center pt-4 border-t border-white/10">
                <div className="flex items-center gap-1.5">
                  {[...Array(Math.floor(item.stars))].map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                  {item.stars % 1 !== 0 && (
                    <StarHalf className="w-4 h-4 text-amber-400 fill-amber-400" />
                  )}
                  <span className="ml-2 text-xs font-semibold text-slate-300">
                    {item.rating} rating
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Verified
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}
