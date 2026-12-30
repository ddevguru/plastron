import { servicePhotos, small } from "@/lib/photo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { FilmPlayer } from "@/components/film/film-player";
import { LiveSite } from "@/components/scenes/live-site";
import { AppStories } from "@/components/scenes/app-stories";
import { CtaScene } from "@/components/scenes/cta-scene";
import { Scene } from "@/components/motion/scene";
import ServicePortfolio from "@/components/service-portfolio";
import { BrandShoots } from "@/components/brand-shoots";
import { ShootGallery } from "@/components/shoot-gallery";
import { serviceFilm } from "@/lib/films";
import { productCount, sampler, shootBrands } from "@/lib/shoots";
import { servicesData, allServicesList } from "@/lib/services-data";

export function generateStaticParams() {
  return allServicesList.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const position = allServicesList.findIndex((s) => s.slug === service.slug);
  const next = allServicesList[(position + 1) % allServicesList.length];
  const photos = servicePhotos(service.slug);

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* What we do and how we work, as a film */}
        <Scene hold className="bg-[#05061a]">
          <FilmPlayer
            shots={serviceFilm(service)}
            heading={
              <>
                <Link
                  href="/#services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 hover:text-white mb-2 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Services</span>
                </Link>
                <h1 className="text-xl lg:text-3xl font-extrabold line-clamp-1 lg:line-clamp-none">{service.title}</h1>
              </>
            }
            actions={
              <>
                <a href="#portfolio" className="btn">
                  <span>{service.items.some((item) => item.project) ? "See Our Projects" : "See Sample Products"}</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 font-semibold transition-colors"
                >
                  Book This Service
                </Link>
              </>
            }
          />
        </Scene>

        <ServicePortfolio service={service} />

        {/* Real client shoots */}
        {service.slug === "product-photography" && (
          <Scene id="shoots" enter="split" hold className="bg-slate-50 pt-28 pb-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Model &amp; Product Shoots</h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                Three brands, {shootBrands.reduce((sum, b) => sum + productCount(b.slug), 0)} products. Pick a brand, then click any product.
              </p>
              <ShootGallery
                brands={shootBrands.map((b) => ({ ...b, total: productCount(b.slug), rows: sampler(b.slug, 12) }))}
              />
            </div>
          </Scene>
        )}
        {service.slug === "product-videography" && <BrandShoots enter="split" />}

        {/* What the client receives */}
        <Scene enter="rise" hold className="bg-[#0c0e33] text-white py-24 px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="w-full max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-10">What You Get</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.deliverables.map((del, i) => (
                <article key={del.title} className="panel p-2.5 flex flex-col">
                  <div className="mat-in aspect-[4/3]">
                    <img src={small(photos.deliverables[i])} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                  <div className="px-3 pt-5 pb-4">
                    <h3 className="text-lg font-bold mb-2">{del.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{del.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Scene>

        {service.slug === "web-development" && <LiveSite enter="frame" hold />}
        {service.slug === "app-development" && <AppStories enter="circle" hold />}

        {/* On to the next service */}
        <Scene hold className="bg-slate-50 py-28 px-4 sm:px-6 lg:px-8 flex items-center">
          <Link
            href={`/services/${next.slug}`}
            className="group w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Explore More
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mt-3 mb-5 leading-[1.05]">
                {next.title}
              </h2>
              <p data-fill className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
                {next.tagline}
              </p>
              <span className="inline-flex items-center gap-2 font-bold text-indigo-600">
                Explore Portfolio
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
            <div className="mat-light">
            <div className="mat-in aspect-[4/3]">
              <Image src={small(servicePhotos(next.slug).next)} alt={next.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            </div>
          </Link>
        </Scene>

        <CtaScene
          enter="diamond"
          image={photos.closing}
          title={<>Ready to scale with {service.title}?</>}
          desc="Share your product SKUs or brief and our team will prepare a tailored creative & marketplace plan."
          action={
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-white text-indigo-700 px-8 py-3.5 rounded-full font-bold hover:bg-indigo-50 transition-colors shadow-lg"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
