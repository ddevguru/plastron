"use client";

import { small } from "@/lib/photo";
import type React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { blogPosts, type BlogPost } from "@/lib/blog-data";

function renderInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function BlogPostClient({ post }: { post?: BlogPost }) {
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setReadProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <div className="fixed top-20 left-0 right-0 z-40 h-1 bg-slate-100">
        <div
          className="h-full bg-gradient-to-r from-indigo-600 via-violet-500 to-amber-400 transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <main className="pt-24 bg-white">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Articles</span>
          </Link>

          <div className="mb-8">
            <span className="inline-block bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">
              <span className="font-semibold text-slate-700">{post.author}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-indigo-500" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-indigo-500" />
                {post.readTime} min read
              </span>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 mb-12">
            <img
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              className="w-full h-72 sm:h-96 object-cover"
            />
          </div>

          <div className="max-w-none text-slate-700">
            {post.content
              .trim()
              .split("\n\n")
              .map((block, idx) => {
                const trimmed = block.trim();
                if (!trimmed) return null;

                if (trimmed.startsWith("#")) {
                  const level = trimmed.match(/^#+/)?.[0].length || 1;
                  const text = trimmed.replace(/^#+\s/, "");
                  switch (level) {
                    case 1:
                      return (
                        <h2
                          key={idx}
                          className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-10 mb-4"
                        >
                          {text}
                        </h2>
                      );
                    case 2:
                      return (
                        <h2
                          key={idx}
                          className="text-xl sm:text-2xl font-bold text-slate-900 mt-8 mb-3"
                        >
                          {text}
                        </h2>
                      );
                    default:
                      return (
                        <h3
                          key={idx}
                          className="text-lg sm:text-xl font-bold text-slate-800 mt-6 mb-2.5"
                        >
                          {text}
                        </h3>
                      );
                  }
                }

                if (trimmed.startsWith("- ")) {
                  return (
                    <ul
                      key={idx}
                      className="list-disc pl-6 mb-5 space-y-2 text-slate-700 leading-relaxed"
                    >
                      {trimmed.split("\n").map((item, itemIdx) => (
                        <li key={itemIdx}>
                          {renderInlineBold(item.replace(/^- /, ""))}
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (/^\d+\.\s/.test(trimmed)) {
                  return (
                    <ol
                      key={idx}
                      className="list-decimal pl-6 mb-5 space-y-2 text-slate-700 leading-relaxed"
                    >
                      {trimmed.split("\n").map((item, itemIdx) => (
                        <li key={itemIdx}>
                          {renderInlineBold(item.replace(/^\d+\.\s/, ""))}
                        </li>
                      ))}
                    </ol>
                  );
                }

                return (
                  <p key={idx} className="mb-5 text-base sm:text-lg leading-relaxed">
                    {renderInlineBold(trimmed)}
                  </p>
                );
              })}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex items-center gap-2 mb-3 text-sm font-bold text-slate-700">
              <Tag className="w-4 h-4 text-indigo-600" />
              <span>Keywords</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.keywords.map((kw) => (
                <span
                  key={kw}
                  className="text-xs font-medium px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section className="bg-slate-50 border-t border-slate-200/70 py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((related) => (
                  <Link key={related.id} href={`/blog/${related.slug}`}>
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer overflow-hidden h-full">
                      <img
                        src={(related.image && small(related.image)) || "/placeholder.svg"}
                        alt={related.title}
                        className="w-full h-40 object-cover"
                      />
                      <div className="p-5">
                        <h3 className="font-bold text-slate-900 hover:text-indigo-600 line-clamp-2 mb-2">
                          {related.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">
                          {related.readTime} min read
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
