"use client";

import { useState } from "react";
import { Scene } from "@/components/motion/scene";
import { small } from "@/lib/photo";
import { HelpCircle, ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Plastron E-commerce?",
    answer:
      "Plastron E-commerce is a comprehensive solution providing professional product photography, 3D modeling, AI-powered image enhancement, and end-to-end ecommerce support for businesses selling on major marketplaces.",
  },
  {
    question: "How can Plastron improve my product visibility?",
    answer:
      "We create high-quality product visuals, optimize listings for search algorithms, and provide branding solutions that help your products stand out on Amazon, Flipkart, and other platforms.",
  },
  {
    question: "What services does Plastron offer?",
    answer:
      "Our services include product & model photography, graphic designing, videography, AI imaging, 3D modeling & animations, brand store creation, and comprehensive marketplace management.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Most clients see improved conversions within 2-4 weeks of implementing optimized visuals and listings. Long-term growth continues as we refine strategies based on market performance.",
  },
  {
    question: "What platforms do you support?",
    answer:
      "We provide solutions for all major ecommerce platforms including Amazon, Flipkart, Myntra, Ajio, and custom D2C stores. Our services are tailored to each platform's requirements.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Scene
      id="faq"
      enter="split"
      hold
      className="bg-gradient-to-br from-[#1a1b4d] via-[#0e0f31] to-[#080a22] py-28 px-4 sm:px-6 lg:px-8 flex items-center"
    >
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>FAQ</span>
          </span>
          <h2 className="heading block! mb-0 text-white">
            Frequently Asked <span>Questions</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 hidden lg:flex justify-center items-center">
            <div data-turn className="mat w-full max-w-md">
              <div className="mat-in aspect-[4/5] max-h-[58vh] w-full">
                <img src={small("/photos/h/faq.webp")} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-3xl bg-white p-3 shadow-2xl">
                <img src="/images/logo.jpg" alt="Plastron E-commerce" className="w-24 h-24 object-contain" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  data-depth="right"
                  className={`panel rounded-[22px]! overflow-hidden transition-opacity duration-300 ${
                    isOpen ? "" : "bg-none! bg-white/[0.06]! shadow-none! before:opacity-40 hover:bg-white/[0.1]!"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {faq.question}
                    </h3>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-indigo-500 text-white"
                          : "bg-white/10 text-indigo-300"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 border-t border-white/10 pt-4">
                      <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Scene>
  );
}
