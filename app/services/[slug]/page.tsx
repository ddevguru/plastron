import { servicePhotos, small } from "@/lib/photo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Star,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { ExpandHero } from "@/components/scenes/expand-hero";
import { FilmStrip } from "@/components/scenes/film-strip";
import { LiveSite } from "@/components/scenes/live-site";
import { AppStories } from "@/components/scenes/app-stories";
import { CtaScene } from "@/components/scenes/cta-scene";
import { Scene } from "@/components/motion/scene";
import ServicePortfolio from "@/components/service-portfolio";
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
        <ExpandHero
          image={service.heroImage}
          title={service.title}
          overlay={
            <>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span>4.9/5 Studio Rating</span>
                      </div>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-indigo-600/90 text-white">
                        {service.items.length} Projects
                      </span>
            </>
          }
        >
          <div>
            <div data-intro>
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:text-white mb-8 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Services</span>
            </Link>
            </div>
          </div>
          <div>
            <div data-intro>
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{service.category}</span>
                </span>
            </div>
          </div>
          <div>
            <div data-intro>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-5 leading-tight">
                  {service.title}
                </h1>
            </div>
          </div>
          <div>
            <div data-intro>
                <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
                  {service.tagline}
                </p>
            </div>
          </div>
          <div>
            <div data-intro>
                <div className="flex flex-wrap gap-3 mb-9">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.07] border border-white/10 text-xs sm:text-sm font-medium text-slate-200">
                    <Clock className="w-4 h-4 text-amber-400" />
                    Turnaround: {service.turnaround}
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.07] border border-white/10 text-xs sm:text-sm font-medium text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Amazon &amp; Flipkart Ready
                  </span>
                </div>
            </div>
          </div>
          <div>
            <div data-intro>
                <div className="flex flex-wrap gap-4">
                  <Link href="/#contact" className="btn">
                    <span>Book This Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#portfolio"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-base transition"
                  >
                    <span>Browse Showcase</span>
                  </a>
                </div>
            </div>
          </div>
        </ExpandHero>

        {/* Deliverables, one full-screen picture each */}
        <FilmStrip
          enter="circle"
          slides={service.deliverables.map((del, i) => ({
            image: photos.deliverables[i % photos.deliverables.length],
            title: del.title,
            desc: del.desc,
          }))}
        />

        {service.slug === "web-development" && <LiveSite />}
        {service.slug === "app-development" && <AppStories />}

        {/* Products & Portfolio Showcase */}
        <ServicePortfolio service={service} />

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
