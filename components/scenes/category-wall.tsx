"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { small } from "@/lib/photo";
import { Scene, type Enter, type SceneBuild } from "@/components/motion/scene";
import { followFocus } from "@/components/scenes/follow-focus";

export interface WallTile {
  image: string;
  label: string;
  href: string;
}

const LENGTH = 1.7;

/**
 * The camera starts inside the title at the centre of a wall of products, then pulls back
 * while the pictures land around it from outside the screen.
 */
const build: SceneBuild = ({ tl, root, canvas, one, all, onCleanup }) => {
  const wall = one("[data-wall]");
  tl.fromTo(
    wall,
    { scale: 2.1, rotateX: 26, rotateZ: -7, transformPerspective: 1500 },
    { scale: 1, rotateX: 0, rotateZ: 0, duration: 1.15, ease: "power2.out" },
    0,
  );
  const cx = canvas.offsetWidth / 2;
  const cy = canvas.offsetHeight / 2;
  all("[data-tile]").forEach((tile, i) => {
    const dx = tile.offsetLeft + tile.offsetWidth / 2 - cx;
    const dy = tile.offsetTop + tile.offsetHeight / 2 - cy;
    const at = 0.1 + (i % 5) * 0.07;
    tl.fromTo(
      tile,
      { x: dx * 1.5, y: dy * 1.7, z: 420, rotateY: dx > 0 ? -50 : 50, opacity: 0, transformPerspective: 1200 },
      { x: 0, y: 0, z: 0, rotateY: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      at,
    ).fromTo(tile.querySelector("img"), { scale: 1.6 }, { scale: 1, duration: 1.1, ease: "power2.out" }, at);
  });
  onCleanup(followFocus(root, "[data-tile]", () => LENGTH - 0.3));
};

export function CategoryWall({ tiles, enter, hold }: { tiles: WallTile[]; enter?: Enter; hold?: boolean }) {
  const tile = (t: WallTile) => (
    <Link
      key={t.href}
      href={t.href}
      data-tile
      className="mat-light group block p-1.5! lg:p-2! rounded-2xl! lg:rounded-3xl! min-h-40 cine:min-h-0"
    >
      <span className="mat-in block h-full rounded-xl! lg:rounded-2xl!">
        <img
          src={small(t.image)}
          alt={t.label}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute left-1.5 bottom-1.5 lg:left-2.5 lg:bottom-2.5 max-w-[calc(100%-0.75rem)] inline-flex items-center gap-1 rounded-lg lg:rounded-full bg-white/95 px-2 py-1 leading-tight lg:px-3 lg:py-1.5 text-[10px] lg:text-xs font-bold text-slate-900 shadow group-hover:bg-indigo-600 group-hover:text-white transition-colors">
          <span className="lg:truncate">{t.label}</span>
          <ArrowUpRight className="w-3 h-3 shrink-0 max-lg:hidden" />
        </span>
      </span>
    </Link>
  );
  return (
    <Scene
      id="categories"
      enter={enter}
      hold={hold}
      length={LENGTH}
      build={build}
      className="bg-[radial-gradient(circle_at_50%_50%,#ffffff,#e6e9ff)] py-20 px-4 cine:p-0"
    >
      <div
        data-wall
        className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4 cine:max-w-none cine:absolute cine:inset-0 cine:p-3 cine:pt-20 cine:lg:p-5 cine:lg:pt-20 cine:grid-cols-3 cine:lg:grid-cols-5 cine:auto-rows-fr"
      >
        {tiles.slice(0, 6).map(tile)}
        <div className="col-span-full lg:col-span-3 order-first cine:order-none flex flex-col items-center justify-center text-center px-3 py-6 cine:py-0">
          <h2 className="font-extrabold text-slate-900 text-4xl cine:text-[clamp(1.7rem,4.3vw,4.6rem)] leading-[1.02]">
            Studio-ready for{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">every category</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm lg:text-lg">Pick a category to open its case study.</p>
        </div>
        {tiles.slice(6).map(tile)}
      </div>
    </Scene>
  );
}
