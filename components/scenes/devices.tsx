"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Silent looping clip. Downloads only when it comes near the screen and plays only while
 * it is visible (and its chapter is `active`). With reduced motion it waits for the visitor.
 */
export function Clip({
  src,
  label,
  active = true,
  className = "",
}: {
  src: string;
  label: string;
  active?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && active) void video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "10%" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [active]);

  return (
    <video
      ref={ref}
      src={src}
      poster={src.replace(/\.mp4$/, ".webp")}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className={`block w-full h-full object-cover ${className}`}
    />
  );
}

/** Phone body. Size it with a width class; the screen keeps the shape of the recordings. */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[13%/6.3%] bg-gradient-to-br from-[#5b6078] via-[#14162a] to-[#3a3f5c] p-[2.6%] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.85)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[11.5%/5.6%] bg-black aspect-[382/792]">{children}</div>
      <span aria-hidden className="absolute right-[-1.2%] top-[24%] h-[10%] w-[1.4%] rounded-r bg-[#4a4f6b]" />
    </div>
  );
}

/** Browser window with an address bar. */
export function BrowserFrame({
  address,
  children,
  className = "",
  ratio = "aspect-[1280/800]",
}: {
  address?: string;
  children: ReactNode;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={`rounded-xl lg:rounded-2xl overflow-hidden bg-[#11132e] border border-white/15 shadow-[0_50px_120px_-20px_rgba(0,0,0,0.85)] ${className}`}
    >
      <div className="flex items-center gap-1.5 px-3 h-7 lg:h-9 bg-[#1b1e42]">
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        {address && (
          <span className="mx-auto max-w-[70%] truncate px-4 py-0.5 rounded-full bg-black/30 text-[10px] lg:text-xs font-mono text-slate-300">
            {address}
          </span>
        )}
      </div>
      <div className={`relative overflow-hidden bg-black ${ratio}`}>{children}</div>
    </div>
  );
}
