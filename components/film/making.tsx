import type { CSSProperties, ReactNode } from "react";
import { Bell, Check, Plus, ShoppingBag } from "lucide-react";
import type { Craft, Shot as Film } from "@/lib/films";
import { ambient, fullScreen, small } from "@/lib/photo";
import { BrowserFrame, Phone } from "@/components/scenes/devices";

/** The three stages every piece goes through, per craft. */
const STAGES: Record<Craft, [string, string, string]> = {
  photo: ["Set the light", "Shape & focus", "Retouch & deliver"],
  design: ["Line work", "Layout", "Final colour"],
  video: ["Raw footage", "Edit", "Colour grade"],
  model: ["Wireframe", "Clay model", "Final render"],
  ai: ["Rough scene", "Refine", "Match the light"],
  store: ["Hero banner", "Story modules", "Comparison"],
  listing: ["Catalog", "Listing page", "Ads & stock"],
  interface: ["Wireframe", "Components", "Final screen"],
  quick: ["Packshot", "App tile", "In the basket"],
  web: ["Code", "Build", "Live page"],
  app: ["Screens", "Checkout", "Notifications"],
};

/** Seconds between two stages. */
const STEP = 2.1;
const at = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

/** The making-of scene: the product passes through the stages of our work on screen. */
export function Making({ craft, photos, name, studio, backdrop }: NonNullable<Film["making"]>) {
  const [product] = photos;
  const onScreen = craft in FILTERS;
  return (
    <div className="absolute inset-0">
      {onScreen ? (
        <Stages craft={craft as ImageCraft} photo={product} studio={studio} />
      ) : (
        <>
          <img src={ambient(backdrop ?? product)} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#080a22]/55" />
          <div className="absolute inset-x-0 top-[14.75rem] bottom-[44%] lg:top-28 lg:bottom-32 lg:left-[47%] lg:right-[4%] flex items-center justify-center lg:justify-start">
            <Screen craft={craft as ScreenCraft} photos={photos} name={name} />
          </div>
        </>
      )}
      <ol className={`absolute z-10 inset-x-2 ${studio ? "top-[54%]" : "top-[12.25rem]"} flex justify-center gap-1.5 lg:left-auto lg:right-8 lg:top-28 lg:flex-col lg:items-end lg:gap-2`}>
        {STAGES[craft].map((stage, i) => (
          <li
            key={stage}
            className="film-stage inline-flex items-center gap-1.5 lg:gap-2 px-2.5 py-1.5 lg:px-4 lg:py-2 rounded-full bg-[#0c0e33]/85 border border-white/25 text-[11px] lg:text-sm whitespace-nowrap font-semibold text-white"
            style={at(0.4 + i * STEP)}
          >
            <Check className="w-3.5 h-3.5 text-emerald-300" />
            {stage}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Pictures: the same photo, one stage at a time ---------- */

type ImageCraft = "photo" | "design" | "video" | "model" | "ai";

const FILTERS: Record<ImageCraft, [string, string]> = {
  photo: ["brightness(0.2) saturate(0.4)", "brightness(0.6) saturate(0.8)"],
  design: ["none", "grayscale(1) sepia(0.25) contrast(0.85) brightness(1.1)"],
  video: ["saturate(0.15) contrast(0.7) brightness(0.8)", "saturate(0.6) contrast(0.85)"],
  model: ["none", "grayscale(1) contrast(0.85) brightness(1.1)"],
  ai: ["saturate(1.5)", "blur(14px) saturate(1.3)"],
};

function Stages({ craft, photo, studio }: { craft: ImageCraft; photo: string; studio?: boolean }) {
  const drawn = craft === "design" || craft === "model";
  const first = drawn ? photo.replace(/\.webp$/, "-line.webp") : craft === "ai" ? ambient(photo) : small(photo);
  const full = "absolute inset-0 w-full h-full object-cover";
  return (
    <div className={`${studio ? "film-studio" : "film-aside"} overflow-hidden`}>
      <div className="film-push absolute inset-0">
        <img src={first} alt="" className={full} style={{ filter: FILTERS[craft][0] }} />
        <div className="film-sweep absolute inset-0" style={at(STEP)}>
          <img src={small(photo)} alt="" className={full} style={{ filter: FILTERS[craft][1] }} />
        </div>
        <div className="film-sweep absolute inset-0" style={at(STEP * 2)}>
          <img {...fullScreen(photo)} alt="" className={full} />
        </div>
      </div>
      {[1, 2].map((i) => (
        <span key={i} className="film-scan" style={at(STEP * i)} />
      ))}
      {craft === "photo" && <span className="film-flash" style={at(STEP * 2)} />}
      {(craft === "photo" || craft === "video") && <Viewfinder recording={craft === "video"} />}
      {drawn && <span className="film-grid" />}
    </div>
  );
}

function Viewfinder({ recording }: { recording: boolean }) {
  const corner = "absolute w-8 h-8 lg:w-14 lg:h-14 border-white/80";
  return (
    <div className="film-finder absolute inset-x-[8%] top-[27%] bottom-[46%] lg:left-[32%] lg:right-[32%] lg:top-[20%] lg:bottom-[20%]">
      <span className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${corner} left-0 bottom-0 border-l-2 border-b-2`} />
      <span className={`${corner} right-0 bottom-0 border-r-2 border-b-2`} />
      {recording && (
        <span className="absolute left-5 top-4 inline-flex items-center gap-2 font-mono text-xs lg:text-sm font-bold">
          <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" /> REC
        </span>
      )}
    </div>
  );
}

/* ---------- Screens: the page or app builds itself around the product ---------- */

type ScreenCraft = Exclude<Craft, ImageCraft>;

function Pop({ t, className = "", children }: { t: number; className?: string; children?: ReactNode }) {
  return (
    <div className={`film-pop ${className}`} style={at(t)}>
      {children}
    </div>
  );
}

function Shot({ src, className = "" }: { src: string; className?: string }) {
  return <img src={small(src)} alt="" className={`w-full h-full object-cover ${className}`} />;
}

const line = "block h-[0.55em] rounded-full bg-slate-200";

function Screen({ craft, photos, name }: { craft: ScreenCraft; photos: string[]; name: string }) {
  if (craft === "quick" || craft === "app") {
    return (
      <Phone className="h-full max-h-[78vh] lg:h-full aspect-[382/792] !p-[1.6%]">
        <div className="absolute inset-0 [container-type:inline-size]">
          <div className="h-full bg-slate-50 text-slate-900 text-[4.6cqw] flex flex-col">
          {craft === "quick" ? <QuickApp photos={photos} name={name} /> : <BrandApp photos={photos} name={name} />}
          </div>
        </div>
      </Phone>
    );
  }
  return (
    <BrowserFrame className="w-[min(88%,33vh)] lg:w-[min(86%,calc((100svh-17rem)*1.22))]" ratio="aspect-[4/3]">
      <div className="absolute inset-0 [container-type:inline-size]">
        <div className="h-full bg-white text-slate-900 text-[2.1cqw]">
        {craft === "store" && <StorePage photos={photos} name={name} />}
        {craft === "listing" && <ListingPage photos={photos} name={name} />}
        {craft === "interface" && <WireframePage photos={photos} name={name} />}
        {craft === "web" && <CodePage photos={photos} name={name} />}
        </div>
      </div>
    </BrowserFrame>
  );
}

type Page = { photos: string[]; name: string };

function StorePage({ photos, name }: Page) {
  return (
    <div className="h-full p-[2.5%] flex flex-col gap-[2.5%]">
      <Pop t={0.3} className="relative flex-[5] min-h-0 rounded-lg overflow-hidden">
        <Shot src={photos[0]} />
        <span className="absolute left-0 bottom-0 max-w-[80%] px-3 py-1.5 bg-white/95 font-bold rounded-tr-lg">{name}</span>
      </Pop>
      <div className="flex-[3.4] min-h-0 grid grid-cols-3 gap-[2.5%]">
        {photos.slice(1, 4).map((src, i) => (
          <Pop key={src} t={STEP + i * 0.3} className="rounded-lg overflow-hidden min-h-0">
            <Shot src={src} />
          </Pop>
        ))}
      </div>
      <Pop t={STEP * 2} className="flex-[2.6] min-h-0 rounded-lg border border-slate-200 grid grid-cols-4 divide-x divide-slate-200 overflow-hidden">
        {[0, 1, 2, 3].map((col) => (
          <div key={col} className={`p-[8%] flex flex-col justify-around ${col === 1 ? "bg-indigo-50" : ""}`}>
            {[0, 1, 2].map((row) =>
              col === 1 ? (
                <Check key={row} className="w-[1.2em] h-[1.2em] mx-auto text-emerald-600" />
              ) : (
                <span key={row} className={line} />
              ),
            )}
          </div>
        ))}
      </Pop>
    </div>
  );
}

function ListingPage({ photos, name }: Page) {
  return (
    <div className="h-full p-[3%] grid grid-cols-2 gap-[4%]">
      <div className="min-h-0 flex flex-col gap-[3%]">
        <Pop t={0.3} className="flex-1 min-h-0 rounded-lg overflow-hidden">
          <Shot src={photos[0]} />
        </Pop>
        <div className="h-[20%] grid grid-cols-3 gap-[4%]">
          {photos.slice(1, 4).map((src, i) => (
            <Pop key={src} t={0.9 + i * 0.25} className="rounded-md overflow-hidden min-h-0">
              <Shot src={src} />
            </Pop>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-[4%]">
        <Pop t={STEP} className="font-extrabold text-[1.35em] leading-tight">{name}</Pop>
        <Pop t={STEP + 0.4} className="space-y-[0.7em]">
          <span className={line} />
          <span className={`${line} w-4/5`} />
          <span className={`${line} w-3/5`} />
        </Pop>
        <Pop t={STEP + 0.8} className="rounded-full bg-amber-400 py-[0.7em] text-center font-bold">Add to Cart</Pop>
        <Pop t={STEP * 2} className="mt-auto rounded-lg bg-indigo-950 text-white p-[6%] space-y-[0.7em]">
          {["Search titles", "Sponsored ads", "Stock & delivery"].map((task, i) => (
            <div key={task} className="film-pop flex items-center gap-2 font-semibold" style={at(STEP * 2 + 0.3 + i * 0.4)}>
              <Check className="w-[1.2em] h-[1.2em] shrink-0 text-emerald-300" /> {task}
            </div>
          ))}
        </Pop>
      </div>
    </div>
  );
}

function WireframePage({ photos, name }: Page) {
  const grey = "bg-slate-200 border-2 border-dashed border-slate-400";
  const over = "absolute inset-0 overflow-hidden rounded-lg";
  return (
    <div className="h-full p-[3%] grid grid-cols-[1.25fr_1fr] grid-rows-[1fr_auto] gap-[3.5%]">
      <div className={`relative rounded-lg ${grey}`}>
        <Pop t={STEP * 2} className={over}>
          <Shot src={photos[0]} />
        </Pop>
      </div>
      <div className="flex flex-col gap-[5%]">
        <div className={`relative flex-1 rounded-lg ${grey}`}>
          <Pop t={STEP * 2 + 0.3} className={`${over} bg-white flex items-center font-extrabold text-[1.5em] leading-tight`}>{name}</Pop>
        </div>
        <div className="flex gap-[6%]">
          {["bg-indigo-600", "bg-amber-400", "bg-slate-900", "bg-rose-400"].map((c, i) => (
            <span key={c} className="relative w-[2.6em] h-[2.6em] rounded-full bg-slate-200">
              <Pop t={STEP + i * 0.2} className={`absolute inset-0 rounded-full ${c}`} />
            </span>
          ))}
        </div>
        <div className="relative h-[3.4em] rounded-full bg-slate-200">
          <Pop t={STEP + 0.9} className="absolute inset-0 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center">Add to Bag</Pop>
        </div>
      </div>
      <div className="col-span-2 h-[7em] grid grid-cols-3 gap-[2.5%]">
        {photos.slice(1, 4).map((src, i) => (
          <div key={src} className={`relative rounded-lg ${grey}`}>
            <Pop t={STEP * 2 + 0.5 + i * 0.2} className={over}>
              <Shot src={src} />
            </Pop>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Indent and width of each line of code. */
const CODE = [[0, 60, "bg-violet-400"], [1, 74, "bg-sky-300"], [2, 52, "bg-emerald-300"], [2, 66, "bg-amber-300"], [3, 40, "bg-sky-300"], [2, 58, "bg-rose-300"], [1, 34, "bg-sky-300"], [1, 70, "bg-emerald-300"], [2, 48, "bg-amber-300"], [1, 30, "bg-sky-300"], [0, 22, "bg-violet-400"]] as const;

function CodePage({ photos, name }: Page) {
  return (
    <div className="h-full grid grid-cols-[1fr_1.35fr]">
      <div className="bg-[#0b0d2c] p-[8%] flex flex-col justify-between">
        {CODE.map(([indent, width, colour], i) => (
          <span key={i} className={`film-type block h-[0.6em] rounded-full ${colour}`} style={{ ...at(0.3 + i * 0.32), marginLeft: `${indent * 9}%`, width: `${width}%` }} />
        ))}
      </div>
      <div className="p-[4%] flex flex-col gap-[3.5%] min-h-0">
        <Pop t={STEP * 0.7} className="flex-[5] min-h-0 rounded-lg overflow-hidden">
          <Shot src={photos[0]} />
        </Pop>
        <Pop t={STEP} className="font-extrabold text-[1.3em] leading-tight">{name}</Pop>
        <div className="flex-[2.4] min-h-0 grid grid-cols-3 gap-[4%]">
          {photos.slice(1, 4).map((src, i) => (
            <Pop key={src} t={STEP * 1.4 + i * 0.25} className="rounded-md overflow-hidden min-h-0">
              <Shot src={src} />
            </Pop>
          ))}
        </div>
        <Pop t={STEP * 2} className="rounded-full bg-emerald-500 text-white font-bold py-[0.6em] text-center">Live</Pop>
      </div>
    </div>
  );
}

function QuickApp({ photos, name }: Page) {
  return (
    <>
      <div className="bg-amber-300 px-[7%] pt-[13%] pb-[5%] font-extrabold text-[1.15em]">Delivery in 10 minutes</div>
      <div className="flex-1 min-h-0 p-[5%] grid grid-cols-2 auto-rows-fr gap-[4%]">
        {photos.map((src, i) => (
          <div key={src} className="min-h-0 rounded-xl bg-white border border-slate-200 p-[6%] flex flex-col">
            <div className="flex-1 min-h-0 rounded-lg overflow-hidden bg-slate-100">
              <Pop t={i === 0 ? 0.3 : 0.9 + i * 0.2} className="h-full">
                <Shot src={src} />
              </Pop>
            </div>
            {i === 0 ? (
              <Pop t={STEP} className="mt-[8%] font-bold leading-tight line-clamp-2">{name}</Pop>
            ) : (
              <span className={`${line} mt-[8%] w-3/4`} />
            )}
            <Pop t={STEP + 0.4 + i * 0.1} className="mt-[8%] ml-auto rounded-md border border-emerald-600 text-emerald-700 font-bold px-[0.6em] py-[0.2em]">
              ADD
            </Pop>
          </div>
        ))}
      </div>
      <Pop t={STEP * 2} className="mx-[5%] mb-[7%] rounded-xl bg-emerald-600 text-white font-bold px-[5%] py-[4%] flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5"><ShoppingBag className="w-[1.3em] h-[1.3em]" /> 1 item</span>
        View basket
      </Pop>
    </>
  );
}

function BrandApp({ photos, name }: Page) {
  return (
    <>
      <Pop t={0.3} className="h-[46%] shrink-0">
        <Shot src={photos[0]} />
      </Pop>
      <div className="flex-1 min-h-0 p-[6%] flex flex-col gap-[4%]">
        <Pop t={0.8} className="font-extrabold text-[1.25em] leading-tight">{name}</Pop>
        <div className="flex-1 min-h-0 grid grid-cols-3 gap-[4%]">
          {photos.slice(1, 4).map((src, i) => (
            <Pop key={src} t={1.1 + i * 0.2} className="rounded-lg overflow-hidden min-h-0">
              <Shot src={src} />
            </Pop>
          ))}
        </div>
        <Pop t={STEP} className="rounded-full bg-indigo-600 text-white font-bold py-[4%] flex items-center justify-center gap-1.5">
          <Plus className="w-[1.2em] h-[1.2em]" /> Pay in one tap
        </Pop>
      </div>
      <Pop t={STEP * 2} className="absolute inset-x-[4%] top-[7%] rounded-2xl bg-white shadow-xl p-[4%] flex items-center gap-[4%]">
        <span className="w-[2.6em] h-[2.6em] shrink-0 rounded-xl bg-indigo-600 text-white flex items-center justify-center"><Bell className="w-[1.3em] h-[1.3em]" /></span>
        <span className="font-semibold leading-tight">Welcome back! Your pick is waiting.</span>
      </Pop>
    </>
  );
}
