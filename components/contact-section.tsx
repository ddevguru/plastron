"use client";

import type React from "react";
import { useState } from "react";
import { Scene } from "@/components/motion/scene";
import { small } from "@/lib/photo";
import { CtaScene } from "@/components/scenes/cta-scene";
import {
  ArrowDownCircle,
  Headphones,
  User,
  Mail,
  Phone,
  MessageSquare,
  Send,
  CheckCircle2,
  MapPin,
  Clock,
} from "lucide-react";

const interestOptions = [
  "Product Photography",
  "A+ & Brand Store",
  "3D Modeling",
  "AI Imaging",
  "Store Management",
  "Web / App Dev",
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Product Photography",
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleInterest = (item: string) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <CtaScene
        enter="frame"
        image="/photos/h/contact.webp"
        kicker={
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-6">
            <Headphones className="w-3.5 h-3.5" />
            <span>Contact Us</span>
          </span>
        }
        title={
          <>
            Get in{" "}
            <span className="bg-gradient-to-r from-indigo-300 to-amber-300 bg-clip-text text-transparent">
              Touch
            </span>
          </>
        }
        desc="Ready to elevate your product listings and store presence? Tell us about your brand and goals."
        action={
          <a href="#contact" className="btn">
            <span>Start a Project</span>
            <ArrowDownCircle className="w-5 h-5" />
          </a>
        }
      />
      <Scene id="contact" className="contact bg-white pt-28 pb-20 flex items-center">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="panel-light p-3 lg:p-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-0 items-stretch">
            <div className="lg:col-span-5 panel p-3 flex flex-col gap-3">
              <div className="mat-in min-h-60 flex-1">
                <img
                  src={small("/photos/h/contact-2.webp")}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <a
                  href="mailto:plastronecommerecesolution@gmail.com"
                  className="flex items-center gap-3 p-3.5 rounded-[18px] bg-white/[0.08] border border-white/10 hover:border-indigo-300 transition"
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-indigo-200">Email</p>
                    <p className="text-sm font-medium text-white truncate">
                      plastronecommerecesolution@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3.5 rounded-[18px] bg-white/[0.08] border border-white/10">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-indigo-200">Studio</p>
                    <p className="text-sm font-medium text-white">
                      Goregaon, Mumbai, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-[18px] bg-white/[0.08] border border-white/10">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-indigo-200">
                      Response Time
                    </p>
                    <p className="text-sm font-medium text-white">
                      Within 24 business hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-3 sm:p-6 lg:p-9">
              {submitted && (
                <div className="mb-6 flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <p className="text-sm font-medium">
                    Thank you for your message! Our team will get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Services Interested In
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((option) => {
                      const active = selectedInterests.includes(option);
                      return (
                        <button
                          type="button"
                          key={option}
                          onClick={() => toggleInterest(option)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                            active
                              ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                              : "bg-white border-slate-200 text-slate-600 hover:border-indigo-300"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full pl-4 pr-11 py-3.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition bg-white text-slate-900 placeholder:text-slate-500"
                    />
                    <User className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-4 pr-11 py-3.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition bg-white text-slate-900 placeholder:text-slate-500"
                    />
                    <Mail className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number (Optional)"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-4 pr-11 py-3.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition bg-white text-slate-900 placeholder:text-slate-500"
                  />
                  <Phone className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>

                <div className="relative">
                  <textarea
                    name="message"
                    placeholder="Tell us about your project, products, or marketplace goals..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full pl-4 pr-11 py-3.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition bg-white text-slate-900 placeholder:text-slate-500 resize-none"
                  />
                  <MessageSquare className="w-4 h-4 absolute right-4 top-4 text-slate-400" />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn justify-center w-full sm:w-auto self-start"
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      </Scene>
    </>
  );
}
