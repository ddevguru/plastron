import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import VideoSection from "@/components/video-section";
import ImpactSection from "@/components/impact-section";
import WorkflowSection from "@/components/workflow-section";
import ServicesSection from "@/components/services-section";
import TestimonialsSection from "@/components/testimonials-section";
import ContactSection from "@/components/contact-section";
import FaqSection from "@/components/faq-section";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { FilmStrip } from "@/components/scenes/film-strip";
import { CategoryWall } from "@/components/scenes/category-wall";
import { CropScene } from "@/components/scenes/crop-scene";
import { LiveSite } from "@/components/scenes/live-site";
import { AppStories } from "@/components/scenes/app-stories";
import { servicePhotos } from "@/lib/photo";
import { allServicesList, servicesData } from "@/lib/services-data";

const serviceImages = Object.fromEntries(
  allServicesList.map((s) => [s.slug, servicePhotos(s.slug).card]),
);

// The lead project of six services, exactly as published on their own pages.
const featured = [
  "product-photography",
  "a-plus-branding",
  "3d-modeling",
  "product-videography",
  "ai-imaging",
  "graphic-design",
].map((slug, i) => {
  const item = servicesData[slug].items[0];
  return {
    image: `/photos/h/strip-${i + 1}.webp`,
    title: item.title,
    desc: item.description,
    kicker: item.categoryTag,
    meta: [item.metric],
    href: `/services/${slug}/${item.id}`,
  };
});

// Twelve categories, each opening one of the projects in it.
const wall = [
  "solitaire-diamond-ring",
  "botanical-glass-cosmetics",
  "runner-sneaker-kinetic-reel",
  "streetwear-hoodie-lookfilm",
  "living-room-sofa-catalog",
  "gourmet-ramen-meal-kit",
  "artisan-gelato-tub-qcom",
  "pet-treats-10min-essentials",
  "oud-perfume-obsidian-scene",
  "eyewear-sunlit-concrete-ai",
  "ceramic-dinnerware-storefront",
  "insulated-bottle-crosssell",
].map((id, i) => {
  const service = allServicesList.find((s) => s.items.some((item) => item.id === id))!;
  return {
    image: `/photos/h/wall-${i + 1}.webp`,
    label: service.items.find((item) => item.id === id)!.categoryTag,
    href: `/services/${service.slug}/${id}`,
  };
});

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection images={serviceImages} />
        <VideoSection />
        <AboutSection />
        <WorkflowSection />
        <CropScene enter="diamond" hold />
        <LiveSite enter="frame" hold />
        <AppStories enter="circle" hold />
        <FilmStrip
          enter="diamond"
          hold
          cta="Full Case Study"
          slides={featured}
          intro={
            <h2 className="text-3xl md:text-4xl font-extrabold text-white cine:text-[clamp(2.6rem,8vw,7.5rem)] cine:leading-[1]">
              Crafted Products &amp;{" "}
              <span className="bg-gradient-to-r from-indigo-300 to-amber-300 bg-clip-text text-transparent">
                Deliverables
              </span>
            </h2>
          }
        />
        <CategoryWall tiles={wall} enter="circle" hold />
        <ImpactSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
