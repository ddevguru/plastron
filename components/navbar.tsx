"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkles, ChevronDown, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/#home", sectionId: "home" },
  { name: "About Us", href: "/about", routeMatch: "/about" },
  { name: "Services", href: "/#services", sectionId: "services", hasMenu: true },
  { name: "Blog", href: "/blog", routeMatch: "/blog" },
  { name: "Testimonials", href: "/#testimonials", sectionId: "testimonials" },
  { name: "Contact", href: "/#contact", sectionId: "contact" },
];

const quickServices = [
  { name: "Product & Model Photography", slug: "product-photography", tag: "Studio" },
  { name: "A+ & Brand Store Creation", slug: "a-plus-branding", tag: "Amazon" },
  { name: "3D Model & Animations", slug: "3d-modeling", tag: "3D" },
  { name: "AI Imaging Services", slug: "ai-imaging", tag: "AI" },
  { name: "Product & Model Videography", slug: "product-videography", tag: "Video" },
  { name: "Graphic Designing", slug: "graphic-design", tag: "Brand" },
  { name: "E-commerce Management", slug: "ecommerce-management", tag: "Growth" },
  { name: "Quick Commerce Onboarding", slug: "quick-commerce", tag: "10-Min" },
  { name: "UI/UX Designing", slug: "ui-ux-design", tag: "Design" },
  { name: "Website Development", slug: "web-development", tag: "Web" },
  { name: "App Development", slug: "app-development", tag: "Mobile" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      // Scrolling down hides the bar so scenes get the full screen; scrolling up brings it back.
      const y = window.scrollY;
      if (y < window.innerHeight * 0.3) setTucked(false);
      else if (Math.abs(y - lastY) > 4) {
        setTucked(y > lastY);
        if (y > lastY) setServicesOpen(false);
      }
      lastY = y;

      setIsOpen(false);
      setIsScrolled(window.scrollY > 12);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);

      document.querySelectorAll("section[id]").forEach((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        if (top <= 200 && bottom > 200) {
          setActiveSection(section.id);
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (link.routeMatch) {
      return pathname?.startsWith(link.routeMatch);
    }
    if (link.sectionId === "services" && pathname?.startsWith("/services")) {
      return true;
    }
    return pathname === "/" && activeSection === link.sectionId;
  };

  // Pages whose dark hero runs underneath the navbar get light text while transparent.
  const path = (pathname ?? "/").replace(/\/+$/, "") || "/";
  const darkHero = path === "/" || path === "/about" || path.startsWith("/services/");
  const transparent = !isScrolled && !isOpen;
  const onDark = transparent && darkHero;
  const linkTone = (active: boolean | undefined) =>
    active
      ? onDark
        ? "text-indigo-600 lg:bg-white/15 lg:text-white"
        : "lg:bg-indigo-50 text-indigo-600"
      : onDark
        ? "text-slate-700 hover:text-indigo-600 lg:text-slate-200 lg:hover:text-white lg:hover:bg-white/10"
        : "text-slate-700 hover:text-indigo-600 lg:hover:bg-slate-100/70";

  const openServices = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setServicesOpen(true);
  };

  const closeServices = () => {
    closeTimeout.current = setTimeout(() => setServicesOpen(false), 140);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color,box-shadow,translate] duration-500 has-[:focus-visible]:translate-y-0 ${
        tucked && !isOpen ? "-translate-y-[calc(100%-3px)]" : ""
      } ${
        !transparent
          ? "bg-white/95 backdrop-blur-xl shadow-[0_8px_30px_rgb(15,23,42,0.06)] border-slate-200/80"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-[8%] h-20">
        <Link
          href="/"
          className="flex items-center gap-3 hover:opacity-90 transition group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 flex items-center justify-center text-white font-display font-extrabold text-lg shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            P
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-base md:text-lg leading-tight tracking-tight">
              <span
                className={`bg-clip-text text-transparent bg-gradient-to-r ${
                  onDark
                    ? "from-white to-indigo-100"
                    : "from-slate-900 via-blue-900 to-indigo-700"
                }`}
              >
                Plastron
              </span>
              <span className={`transition-colors duration-500 ${onDark ? "text-indigo-300" : "text-indigo-600"}`}> E-commerce</span>
            </span>
            <span className={`text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors duration-500 ${onDark ? "text-slate-300" : "text-slate-500"}`}>
              Solution Studio
            </span>
          </div>
        </Link>

        <button
          className={`relative w-10 h-10 flex flex-col justify-center items-center lg:hidden rounded-xl border border-slate-200 transition-colors ${
            isOpen ? "bg-slate-100" : "bg-white hover:bg-slate-50"
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <div
            className={`w-5 h-0.5 bg-slate-800 rounded-full transition-all duration-300 ${
              isOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <div
            className={`w-5 h-0.5 bg-slate-800 rounded-full mt-1.5 transition-all duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <div
            className={`w-5 h-0.5 bg-slate-800 rounded-full mt-1.5 transition-all duration-300 ${
              isOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>

        <nav
          className={`fixed lg:static top-20 lg:top-0 right-0 lg:right-auto w-full lg:w-auto h-[calc(100vh-5rem)] lg:h-auto bg-white/98 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none transition-transform duration-300 lg:translate-x-0 border-t lg:border-t-0 border-slate-100 overflow-y-auto lg:overflow-visible ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-2 pt-6 lg:pt-0 px-6 lg:px-0 pb-8 lg:pb-0">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              const isHash = link.href.startsWith("/#");

              if (link.hasMenu) {
                return (
                  <li
                    key={link.href}
                    className="relative w-full lg:w-auto"
                    onMouseEnter={openServices}
                    onMouseLeave={closeServices}
                  >
                    <div className="flex items-center justify-between lg:justify-start">
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`inline-flex items-center gap-1 py-3 lg:px-3.5 lg:py-2 rounded-full text-base lg:text-sm font-semibold transition-all ${linkTone(active)}`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 hidden lg:inline transition-transform duration-200 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </Link>
                    </div>

                      <div
                        className={`hidden lg:block absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[560px] origin-top transition-[opacity,translate,scale,visibility] duration-300 ease-out ${
                          servicesOpen
                            ? "visible opacity-100 translate-y-0 scale-100"
                            : "invisible opacity-0 -translate-y-2 scale-[0.98] pointer-events-none"
                        }`}
                        onMouseEnter={openServices}
                        onMouseLeave={closeServices}
                      >
                        <div className="rounded-2xl bg-white/98 backdrop-blur-xl border border-slate-200/90 shadow-2xl shadow-slate-900/10 p-5">
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                              11 Specialized Services
                            </span>
                            <Link
                              href="/#services"
                              onClick={() => setServicesOpen(false)}
                              className="text-xs font-semibold text-indigo-600 hover:underline"
                            >
                              View All →
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {quickServices.map((svc) => (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-indigo-50/70 group transition-colors"
                              >
                                <span className="text-xs font-semibold text-slate-700 group-hover:text-indigo-700 truncate">
                                  {svc.name}
                                </span>
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 group-hover:bg-indigo-100 text-slate-500 group-hover:text-indigo-700 shrink-0 ml-2">
                                  {svc.tag}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                  </li>
                );
              }

              return (
                <li key={link.href} className="w-full lg:w-auto">
                  {isHash && pathname === "/" ? (
                    <a
                      href={`#${link.sectionId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const target = document.querySelector(`#${link.sectionId}`);
                        if (target) {
                          target.scrollIntoView({ behavior: "smooth" });
                        }
                        setIsOpen(false);
                      }}
                      className={`block py-3 lg:px-3.5 lg:py-2 rounded-full text-base lg:text-sm font-semibold transition-all ${linkTone(active)}`}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`block py-3 lg:px-3.5 lg:py-2 rounded-full text-base lg:text-sm font-semibold transition-all ${linkTone(active)}`}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              );
            })}

            <li className="pt-4 lg:pt-0 lg:ml-3">
              <Link
                href="/#contact"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-2 w-full lg:w-auto px-5 py-2.5 rounded-full bg-slate-900 hover:bg-indigo-600 text-white text-sm font-semibold shadow-sm hover:shadow-md hover:shadow-indigo-500/20 transition-all duration-300"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Scroll progress hairline */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-indigo-600 via-violet-500 to-amber-400 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
