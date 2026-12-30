import Link from "next/link";
import { Play } from "lucide-react";
import { Scene, type Enter } from "@/components/motion/scene";
import { small } from "@/lib/photo";
import { productCount, shootBrands } from "@/lib/shoots";

/** The brands we shoot for: one card each, opening that brand's film and products. */
export function BrandShoots({ enter, without }: { enter?: Enter; without?: string }) {
  const brands = shootBrands.filter((b) => b.slug !== without);
  return (
    <Scene id="brands" enter={enter} hold className="bg-slate-50 pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="w-full max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
          {without ? "More" : "Our"} Brand Shoots
        </h2>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl">
          Open a brand to watch its shoot and see every product.
        </p>
        <div className={`grid gap-6 ${brands.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {brands.map((brand) => (
            <Link key={brand.slug} href={`/shoots/${brand.slug}`} data-brand className="panel-light p-2.5 group flex flex-col">
              <div className={`mat-in ${brands.length === 2 ? "aspect-[16/10]" : "aspect-[4/3] md:aspect-square"}`}>
                <img
                  src={small(brand.card)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-[74%_50%] group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute left-3.5 bottom-3.5 inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white text-slate-900 text-sm font-bold shadow-lg">
                  <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                  Watch the shoot
                </span>
              </div>
              <div className="px-4 pt-5 pb-4">
                <div className="flex items-baseline justify-between gap-3 mb-1.5">
                  <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">{brand.name}</h3>
                  <span className="text-sm font-bold text-indigo-600">{brand.kind}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {brand.intro} {productCount(brand.slug)} products.
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Scene>
  );
}
