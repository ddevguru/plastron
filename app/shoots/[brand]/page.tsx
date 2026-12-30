import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { BrandShoots } from "@/components/brand-shoots";
import { ShootGallery } from "@/components/shoot-gallery";
import { FilmPlayer } from "@/components/film/film-player";
import { Scene } from "@/components/motion/scene";
import { shootBrands, shootFilm } from "@/lib/shoots";
import { catalogues } from "@/lib/shoots-data";

type Params = { params: Promise<{ brand: string }> };

export const generateStaticParams = () => shootBrands.map(({ slug }) => ({ brand: slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { brand: slug } = await params;
  const brand = shootBrands.find((b) => b.slug === slug);
  return brand ? { title: `${brand.name} ${brand.kind} | Plastron`, description: brand.intro } : {};
}

export default async function ShootPage({ params }: Params) {
  const { brand: slug } = await params;
  const brand = shootBrands.find((b) => b.slug === slug);
  if (!brand) notFound();
  const rows = catalogues[brand.slug];

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Scene hold className="bg-[#05061a]">
          <FilmPlayer
            shots={shootFilm(brand)}
            heading={
              <>
                <Link
                  href="/#brands"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 hover:text-white mb-2 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Brand Shoots</span>
                </Link>
                <h1 className="text-xl lg:text-3xl font-extrabold">
                  {brand.name} {brand.kind}
                </h1>
              </>
            }
            actions={
              <>
                <a href="#products" className="btn">
                  <span>See All {rows.length} Products</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href={`https://${brand.site}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 font-semibold transition-colors"
                >
                  {brand.site}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </>
            }
          />
        </Scene>

        <Scene id="products" enter="frame" className="bg-white pt-28 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">All {brand.name} Products</h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
              {brand.intro} Click a product to see its picture develop.
            </p>
            <ShootGallery brands={[{ ...brand, total: rows.length, rows }]} />
          </div>
        </Scene>

        <BrandShoots without={brand.slug} />

        <Scene enter="diamond" className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white py-28 px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="w-full max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] mb-6">Your brand could be next</h2>
            <p className="text-lg text-indigo-100 leading-relaxed mb-9">Tell us what you sell and we will plan the shoot with you.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 bg-white text-indigo-700 px-8 py-3.5 rounded-full font-bold hover:bg-indigo-50 transition-colors"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services/product-photography"
                className="inline-flex items-center px-8 py-3.5 rounded-full border border-white/40 hover:bg-white/10 font-semibold transition-colors"
              >
                How We Shoot
              </Link>
            </div>
          </div>
        </Scene>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
