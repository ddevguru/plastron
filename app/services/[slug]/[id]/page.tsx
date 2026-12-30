import { projectPhotos, small } from "@/lib/photo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { Scene } from "@/components/motion/scene";
import { CtaScene } from "@/components/scenes/cta-scene";
import { FilmPlayer } from "@/components/film/film-player";
import ServiceDetailFeatures from "@/components/service-detail-features";
import ServiceDetailBenefits from "@/components/service-detail-benefits";
import ServiceDetailGallery from "@/components/service-detail-gallery";
import { projectFilm } from "@/lib/films";
import { servicesData } from "@/lib/services-data";

export function generateStaticParams() {
  const params: Array<{ slug: string; id: string }> = [];
  for (const service of Object.values(servicesData)) {
    for (const item of service.items) {
      params.push({ slug: service.slug, id: item.id });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}): Promise<Metadata> {
  const { slug, id } = await params;
  const service = servicesData[slug];
  const item = service?.items.find((i) => i.id === id);

  if (!service || !item) {
    return {
      title: "Project Not Found | Plastron E-commerce Solutions",
    };
  }

  return {
    title: `${item.title} - ${service.title} | Plastron E-commerce Solutions`,
    description: item.description,
    keywords: [
      service.title,
      item.title,
      "e-commerce services",
      "professional portfolio",
      "product photography",
      "Amazon optimization",
      "Flipkart selling",
      "digital marketing",
      "creative services",
      "professional photography",
      "product listing",
      "marketplace optimization",
    ],
    openGraph: {
      title: item.title,
      description: item.description,
      images: [
        {
          url: item.image,
          width: 1200,
          height: 630,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.description,
      images: [
        {
          url: item.image,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const service = servicesData[slug];
  const currentIdx = service?.items.findIndex((i) => i.id === id) ?? -1;
  const item = currentIdx >= 0 ? service.items[currentIdx] : undefined;

  if (!service || !item) {
    notFound();
  }

  const serviceTitleLower = service.title.toLowerCase();
  const prevItem = currentIdx > 0 ? service.items[currentIdx - 1] : null;
  const nextItem =
    currentIdx < service.items.length - 1
      ? service.items[currentIdx + 1]
      : null;
  const relatedItems = service.items
    .filter((i) => i.id !== item.id)
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* How this product was made, as a film */}
        <Scene hold className="bg-[#05061a]">
          <FilmPlayer
            shots={projectFilm(service, item)}
            heading={
              <>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 hover:text-white mb-2 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to {service.title}</span>
                </Link>
                <h1 className="text-xl lg:text-3xl font-extrabold line-clamp-1">{item.title}</h1>
                <p className="mt-1 text-sm font-semibold text-amber-300">{item.project ? "The full walkthrough" : "How we made it"}</p>
              </>
            }
            actions={
              <>
                <a href="#highlights" className="btn">
                  <span>{item.project ? "Project Details" : "Product Details"}</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
                {item.project ? (
                  <a
                    href={item.project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 font-semibold transition-colors"
                  >
                    {item.project.link.label}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    className="inline-flex items-center px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 font-semibold transition-colors"
                  >
                    Request Similar Work
                  </Link>
                )}
              </>
            }
          />
        </Scene>

        {/* Product details */}
        <Scene id="highlights" enter="frame" hold className="bg-white pt-28 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center mb-14">
            <div className="mat-light">
              <div className="mat-in aspect-[4/3]">
                <Image src={small(item.image)} alt={item.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-indigo-600 mb-3">{item.project ? "Project Details" : "Product Details"}</p>
              <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-5">{item.title}</h2>
              <p className="text-base lg:text-lg text-slate-600 leading-relaxed mb-6">{item.description}</p>
              <ul className="flex flex-wrap gap-2.5">
                {[item.sku, ...item.specs].map((spec) => (
                  <li key={spec} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div data-depth="rise" className="panel-light p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Service Type
                </p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  {service.title}
                </p>
              </div>
            </div>

            <div data-depth="rise" className="panel-light p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Niche Category
                </p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  {item.categoryTag}
                </p>
              </div>
            </div>

            <div data-depth="rise" className="panel-light p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {item.project ? "In Short" : "Target Outcome"}
                </p>
                <p className="text-sm font-bold text-emerald-700 mt-0.5">
                  {item.metric}
                </p>
              </div>
            </div>

            <div data-depth="rise" className="panel-light p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-violet-600" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {item.project ? "Where To See It" : "Delivery Window"}
                </p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  {item.project ? item.sku : item.turnaround}
                </p>
              </div>
            </div>
          </div>
          <ServiceDetailFeatures
            details={item.details}
            challenge={item.challenge}
            solution={item.solution}
          />
        </Scene>

        <ServiceDetailBenefits />

        {/* Project Gallery & Strategic Impact */}
        <ServiceDetailGallery images={projectPhotos(item.id).gallery}
          labels={item.project?.scenes.slice(1, 4).map(([, title]) => title)}
        >
              <span className="inline-block px-4 py-1.5 bg-indigo-50 border border-indigo-100 text-indigo-600 cine:bg-white/10 cine:border-white/15 cine:text-indigo-200 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                Project Showcase
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 cine:lg:text-7xl">
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 cine:from-indigo-300 cine:to-amber-300 bg-clip-text text-transparent">
                  Project Gallery &amp; Details
                </span>
              </h2>
              <p className="text-slate-600 cine:text-slate-200 text-base sm:text-lg max-w-3xl">
                Explore the complete visual journey of our {serviceTitleLower}{" "}
                project. Click any frame below to see it in full size.
              </p>
        </ServiceDetailGallery>

        <Scene enter="rise" hold className="bg-gradient-to-b from-slate-50 to-white pt-28 pb-20 flex items-center">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {!item.project && <div data-depth="rise" className="panel-light p-8 md:p-11">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-6">
                Why This Project Matters
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">
                      Marketplace Optimization
                    </h4>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      This {serviceTitleLower} project was optimized for Amazon, Flipkart, and other major e-commerce platforms to ensure maximum visibility and conversion.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-violet-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">
                      Professional Excellence
                    </h4>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      Every detail was crafted to meet studio standards and exceed marketplace requirements for optimal product performance.
                    </p>
                  </div>
                </div>
              </div>
            </div>}

            {/* Previous / Next Navigation */}
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              {prevItem ? (
                <Link
                  href={`/services/${service.slug}/${prevItem.id}`}
                  className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 shadow-xs transition group"
                >
                  <ArrowLeft className="w-4 h-4 text-indigo-600 group-hover:-translate-x-1 transition-transform" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Previous Project
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {prevItem.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextItem && (
                <Link
                  href={`/services/${service.slug}/${nextItem.id}`}
                  className="inline-flex items-center justify-end gap-3 px-5 py-3.5 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 shadow-xs transition group text-right"
                >
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Next Project
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {nextItem.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-indigo-600 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </div>
          </div>
        </Scene>

        {/* Related Projects in Same Service */}
        {relatedItems.length > 0 && (
          <Scene enter="split" hold className="bg-slate-50 py-28 px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="w-full max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                    Explore More
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    More in {service.title}
                  </h2>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700"
                >
                  <span>View All {service.items.length} Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedItems.map((rel) => (
                  <Link
                    key={rel.id}
                    data-depth="deal"
                    href={`/services/${service.slug}/${rel.id}`}
                    className="panel-light group p-2.5"
                  >
                    <div className="mat-in h-56 bg-slate-100">
                      <Image
                        src={small(rel.image)}
                        alt={rel.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/75 text-[10px] font-mono text-white">
                        {rel.sku}
                      </span>
                    </div>
                    <div className="px-3 pt-4 pb-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                        {rel.categoryTag}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mt-1 mb-1.5">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {rel.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Scene>
        )}

        {/* Bottom CTA */}
        <CtaScene
          enter="diamond"
          image={projectPhotos(item.id).closing}
          title="Ready to Create Something Amazing?"
          desc={`Transform your business with our professional ${serviceTitleLower} services. Optimize for Amazon, Flipkart, and other marketplaces.`}
          action={
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-white text-indigo-700 px-9 py-4 rounded-full font-bold text-base sm:text-lg hover:bg-indigo-50 transition-colors shadow-lg hover:shadow-xl"
            >
              <span>Get Started Today</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          }
        />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
