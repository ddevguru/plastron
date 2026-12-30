import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import WorkflowSection from "@/components/workflow-section";
import ServicesSection from "@/components/services-section";
import TestimonialsSection from "@/components/testimonials-section";
import ContactSection from "@/components/contact-section";
import FaqSection from "@/components/faq-section";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { BrandShoots } from "@/components/brand-shoots";
import { FilmPlayer } from "@/components/film/film-player";
import { Scene } from "@/components/motion/scene";
import { FilmStrip } from "@/components/scenes/film-strip";
import { landingFilm } from "@/lib/films";
import { servicePhotos } from "@/lib/photo";
import { allServicesList, servicesData } from "@/lib/services-data";

const serviceImages = Object.fromEntries(
  allServicesList.map((s) => [s.slug, servicePhotos(s.slug).card]),
);

// The lead project of four services, exactly as published on their own pages.
const featured = [
  "product-photography",
  "a-plus-branding",
  "3d-modeling",
  "product-videography",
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

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        {/* What we do, told with one product */}
        <Scene id="story" enter="frame" hold className="bg-[#05061a]">
          <FilmPlayer
            inPage
            shots={landingFilm}
            heading={<h2 data-plain className="text-xl lg:text-3xl font-extrabold">What We Do, in One Minute</h2>}
          />
        </Scene>
        <ServicesSection images={serviceImages} />
        <WorkflowSection />
        <FilmStrip
          enter="diamond"
          hold
          cta="See How We Made It"
          slides={featured}
          intro={
            <h2 className="text-3xl md:text-4xl font-extrabold text-white cine:text-[clamp(2.6rem,8vw,7.5rem)] cine:leading-[1]">
              Our Recent{" "}
              <span className="bg-gradient-to-r from-indigo-300 to-amber-300 bg-clip-text text-transparent">
                Work
              </span>
            </h2>
          }
        />
        <BrandShoots enter="split" />
        <AboutSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
