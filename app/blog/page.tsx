"use client";

import { small } from "@/lib/photo";
import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { blogPosts, type BlogPost } from "@/lib/blog-data";

function BlogHero() {
  return (
    <section className="relative pt-32 pb-24 px-4 overflow-hidden bg-[#080a22]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#080a22] via-indigo-950 to-violet-950" />
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl animate-blob" />
        <div className="absolute bottom-16 right-10 w-72 h-72 bg-violet-500 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-5">
          Plastron Knowledge Hub
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6">
          E-commerce{" "}
          <span className="bg-gradient-to-r from-amber-300 to-yellow-100 bg-clip-text text-transparent">
            Insights
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-300 mb-9 max-w-2xl mx-auto leading-relaxed">
          Master the strategies that transform businesses. Learn from industry experts and grow your online revenue.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#featured-articles"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-indigo-700 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            <span>Featured Articles</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

/** The first three posts appear twice on this page: featured, then in the list with a second photo. */
const photo = (post: BlogPost, featured?: boolean) =>
  !featured && blogPosts.indexOf(post) < 3 ? post.image.replace(".webp", "-b.webp") : post.image;

function BlogCard({
  post,
  featured,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <Link href={`/blog/${post.slug}`} className="block h-full">
        <div
          className={`rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-300 h-full cursor-pointer group border flex flex-col ${
            featured
              ? "bg-white shadow-md border-slate-200/80 hover:border-indigo-300"
              : "bg-white shadow-sm border-slate-200/80 hover:border-indigo-300"
          }`}
        >
          <div className="relative h-56 overflow-hidden bg-slate-100 shrink-0">
            <img
              src={
                (post.image && small(photo(post, featured))) ||
                "/placeholder.svg?height=224&width=400&query=blog-image"
              }
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-4 right-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md">
              {post.category}
            </div>
          </div>

          <div className="p-6 flex flex-col justify-between flex-grow">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="mb-4 flex flex-wrap gap-2">
                {post.keywords.slice(0, 2).map((kw) => (
                  <span
                    key={kw}
                    className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-700 px-2.5 py-1 rounded-md font-medium"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-1.5 font-medium">
                <Clock size={14} className="text-indigo-500" />
                <span>{post.readTime} min read</span>
              </div>
              <span className="font-semibold text-indigo-600">{post.date}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const categories = [
    "All",
    ...Array.from(new Set(blogPosts.map((post) => post.category))),
  ];
  const featuredPosts = blogPosts.slice(0, 3);
  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <BlogHero />

        <section
          id="featured-articles"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white"
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-14 text-center"
            >
              <span className="inline-block px-4 py-1.5 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                Featured Articles
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-slate-900">
                Top{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  E-commerce Insights
                </span>
              </h2>
              <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
                Discover the strategies and insights that transform e-commerce businesses. Learn from industry experts.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  viewport={{ once: true }}
                >
                  <BlogCard post={post} featured />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-8 text-slate-900">
                All{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Blog Articles
                </span>
              </h2>

              <div className="flex flex-wrap gap-3 mb-8">
                {categories.map((cat) => (
                  <motion.button
                    key={cat}
                    whileHover={{ scale: 1.03 }}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/60"
                    }`}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>

              <p className="text-sm font-medium text-slate-500">
                Showing {filteredPosts.length}{" "}
                {selectedCategory === "All" ? "" : `${selectedCategory} `}
                article{filteredPosts.length !== 1 ? "s" : ""}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: (idx % 3) * 0.08 }}
                  viewport={{ once: true }}
                >
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <p className="text-slate-500 text-lg">
                  No articles found in this category.
                </p>
              </motion.div>
            )}
          </div>
        </section>

        <section className="py-20 px-4 bg-gradient-to-r from-[#080a22] via-indigo-950 to-violet-950 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
              Stay Updated with E-commerce Strategies
            </h2>
            <p className="text-base sm:text-lg mb-8 text-slate-300">
              Get exclusive tips, marketplace optimization guides, and growth strategies delivered to your inbox.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>You&apos;re subscribed! Thanks for joining.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-400"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-white text-indigo-700 rounded-full font-bold text-sm sm:text-base shadow-lg hover:bg-indigo-50 transition cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
