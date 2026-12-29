"use client";

import { small } from "@/lib/photo";
import { Scene, charsIn, type Enter, type SceneBuild } from "@/components/motion/scene";

/** One photo, the four formats the studio delivers. `r` is width / height. */
const formats = [
  { label: "16:9", r: 16 / 9, title: "Brand Store & A+ Banner", note: "Wide shots for storefronts" },
  { label: "1:1", r: 1, title: "Marketplace Main Image", note: "Square crops for listings" },
  { label: "4:5", r: 4 / 5, title: "Social & Web Feed", note: "Tall crops for scrolling feeds" },
  { label: "9:16", r: 9 / 16, title: "Social & Marketplace Reels", note: "Full-height frames for phones" },
];

const platforms = ["Amazon", "Flipkart", "Myntra", "Ajio", "Shopify D2C"];

const SEG = 0.55;
const START = 0.6; // the opening pull-back
const FINALE = START + formats.length * SEG;

/**
 * One full-screen product shot is cropped live into every format. The picture never moves:
 * only the crop window does. At the end the four crops stand next to each other.
 */
const build: SceneBuild = ({ tl, canvas, one, all, chars }) => {
  const rect = (i: number) => {
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    const wide = w >= 1024;
    const boxW = wide ? w * 0.54 : w * 0.88;
    const boxH = wide ? h * 0.7 : h * 0.44;
    const height = Math.min(boxH, boxW / formats[i].r);
    const width = height * formats[i].r;
    const cx = wide ? w * 0.67 : w / 2;
    const cy = wide ? h * 0.53 : h * 0.36;
    return { l: cx - width / 2, t: cy - height / 2, width, height, w, h };
  };
  const inset = (i: number) => {
    const b = rect(i);
    return `inset(${b.t}px ${b.w - b.l - b.width}px ${b.h - b.t - b.height}px ${b.l}px round 26px)`;
  };
  const shot = one("[data-crop]");
  const photo = one("[data-crop] img");
  const marks = all("[data-mark]");
  const rows = all("[data-format]");
  // Move the middle of the photo to the middle of the crop, just large enough to fill it.
  const place = (i: number) => ({
    scale: () => { const b = rect(i); return Math.max(b.width / photo.offsetWidth, b.height / photo.offsetHeight) * 1.02; },
    x: () => { const b = rect(i); return b.l + b.width / 2 - b.w / 2; },
    y: () => { const b = rect(i); return b.t + b.height / 2 - b.h / 2; },
  });

  const moveMarks = (i: number, at: number, duration: number) =>
    marks.forEach((m, k) => {
      const at2 = (j: number) => ({
        x: () => { const b = rect(j); return k % 2 ? b.l + b.width - 14 : b.l - 14; },
        y: () => { const b = rect(j); return k > 1 ? b.t + b.height - 14 : b.t - 14; },
      });
      if (i === 0) tl.fromTo(m, { ...at2(0), opacity: 0, scale: 3 }, { ...at2(0), opacity: 1, scale: 1, duration }, at);
      else tl.fromTo(m, at2(i - 1), { ...at2(i), duration, ease: "power2.inOut", immediateRender: false }, at);
    });

  tl.fromTo(shot, { clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: () => inset(0), duration: START, ease: "power2.inOut" }, 0)
    .fromTo(photo, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 1.25 }, { ...place(0), duration: START, ease: "power2.inOut" }, 0)
    .fromTo(one("[data-copy]"), { xPercent: -30, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.35, ease: "power2.out" }, START - 0.3);
  charsIn(tl, chars(one("h2")), START - 0.3, 0.45);
  moveMarks(0, START - 0.12, 0.2);

  formats.forEach((_, i) => {
    const at = START + i * SEG;
    const turn = SEG * 0.55;
    if (i > 0) {
      tl.fromTo(shot, { clipPath: () => inset(i - 1) }, { clipPath: () => inset(i), duration: turn, ease: "power2.inOut", immediateRender: false }, at - turn / 2)
        .fromTo(photo, { ...place(i - 1) }, { ...place(i), duration: turn, ease: "power2.inOut", immediateRender: false }, at - turn / 2)
        .fromTo(rows[i - 1], { opacity: 1, x: 0 }, { opacity: 0.35, x: 0, duration: turn, immediateRender: false }, at - turn / 2);
      moveMarks(i, at - turn / 2, turn);
    }
    tl.fromTo(rows[i], { opacity: 0.35, x: 0 }, { opacity: 1, x: 14, duration: turn, immediateRender: true }, at - turn / 2);
    tl.fromTo(rows[i].querySelector("[data-line]"), { scaleX: 0 }, { scaleX: 1, duration: SEG }, at);
  });

  // Finale: the crop window becomes the whole set.
  tl.to([shot, ...marks], { autoAlpha: 0, duration: 0.12 }, FINALE)
    .fromTo(rows.slice(0, 3), { opacity: 0.35 }, { opacity: 1, duration: 0.3, immediateRender: false }, FINALE)
    .fromTo(
      all("[data-final]"),
      { opacity: 0, scale: 0.5, rotateY: (i) => (i - 1.5) * -40, z: -500, transformPerspective: 1300 },
      { opacity: 1, scale: 1, rotateY: 0, z: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" },
      FINALE,
    );
};

export function CropScene({ enter, hold }: { enter?: Enter; hold?: boolean }) {
  const image = "/photos/h/crop.webp";
  const photo = {
    src: small(image),
    srcSet: `${small(image)} 1100w, ${image} 2400w`,
    alt: "",
    loading: "lazy" as const,
  };
  return (
    <Scene
      id="formats"
      enter={enter}
      hold={hold}
      length={FINALE + 0.75}
      build={build}
      className="bg-[radial-gradient(circle_at_70%_40%,#3a1d5c,#14123f_50%,#080a22)] text-white py-20 px-4 sm:px-6 lg:px-8 cine:p-0"
    >
      <div data-crop aria-hidden className="hidden cine:block absolute inset-0 z-10">
        {/* Whole 3:2 photo, always larger than the screen */}
        <img {...photo} sizes="100vw" className="absolute left-1/2 top-1/2 max-w-none w-[max(100vw,150vh)] h-[max(66.7vw,100vh)] object-cover" />
      </div>
      {["border-l-2 border-t-2", "border-r-2 border-t-2", "border-l-2 border-b-2", "border-r-2 border-b-2"].map((c) => (
        <span key={c} data-mark aria-hidden className={`hidden cine:block absolute left-0 top-0 z-20 w-7 h-7 border-amber-300 ${c}`} />
      ))}

      <div className="relative max-w-7xl mx-auto grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] items-center cine:absolute cine:inset-0 cine:z-20 cine:max-w-none cine:block cine:pointer-events-none">
        <div data-copy className="cine:absolute cine:inset-x-4 cine:bottom-[5vh] cine:lg:right-auto cine:lg:left-[6vw] cine:lg:w-[27vw] cine:lg:inset-y-0 cine:lg:flex cine:lg:flex-col cine:lg:justify-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-[1.05] mb-4 cine:max-lg:text-2xl cine:max-lg:mb-2 cine:lg:text-[clamp(2.2rem,3.7vw,4rem)] cine:lg:mb-8">
            One shot, cropped for{" "}
            <span className="bg-gradient-to-r from-indigo-300 to-amber-300 bg-clip-text text-transparent">every shelf</span>
          </h2>
          <ul className="grid gap-1">
            {formats.map((f) => (
              <li key={f.label} data-format className="grid grid-cols-[3.6rem_1fr] items-center py-2 lg:py-3 cine:max-lg:py-1.5">
                <span className="font-mono text-lg lg:text-xl font-bold text-amber-300">{f.label}</span>
                <span>
                  <span className="block font-bold cine:lg:text-lg">{f.title}</span>
                  <span className="block text-sm text-slate-300 cine:max-lg:hidden">{f.note}</span>
                </span>
                <span aria-hidden className="col-span-2 mt-2 h-px bg-white/15">
                  <span data-line className="block h-px origin-left bg-gradient-to-r from-indigo-300 to-amber-300" />
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-300 cine:max-lg:hidden">{platforms.join("  /  ")}</p>
        </div>

        {/* The finished set: 16:9 over 1:1 and 4:5, with 9:16 as tall as both rows */}
        <div className="[--h:min(80vw,30rem)] cine:[--h:min(46vh,66vw)] cine:lg:[--h:min(76vh,40vw)] flex items-center justify-center gap-2 lg:gap-4 cine:absolute cine:inset-x-3 cine:top-[9vh] cine:h-[52vh] cine:lg:h-auto cine:lg:top-[6vh] cine:lg:left-[36vw] cine:lg:right-[3vw] cine:lg:bottom-0">
          <div className="w-[calc(var(--h)*0.85)] grid gap-2 lg:gap-4">
            <Crop index={0} photo={photo} />
            <div className="flex gap-2 lg:gap-4">
              <div className="basis-0" style={{ flexGrow: 1 }}><Crop index={1} photo={photo} /></div>
              <div className="basis-0" style={{ flexGrow: 0.8 }}><Crop index={2} photo={photo} /></div>
            </div>
          </div>
          <div className="w-[calc(var(--h)*0.545)]"><Crop index={3} photo={photo} /></div>
        </div>
      </div>
    </Scene>
  );
}

function Crop({ index, photo }: { index: number; photo: { src: string; srcSet: string; alt: string; loading: "lazy" } }) {
  const f = formats[index];
  return (
    <div data-final className="mat p-1.5! lg:p-2! rounded-2xl! lg:rounded-3xl!">
      <div className="mat-in rounded-xl! lg:rounded-2xl!" style={{ aspectRatio: f.r }}>
        <img {...photo} sizes="30vw" className="absolute inset-0 w-full h-full object-cover" />
        <span className="absolute left-2 bottom-2 lg:left-3 lg:bottom-3 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[11px] lg:text-xs font-bold text-slate-900">{f.label}</span>
      </div>
    </div>
  );
}
