import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, MapPin, Menu, Phone, Sun, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import logo from "@/assets/hausnergy-logo.webp.asset.json";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About us" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto grid min-h-[76px] max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-7 lg:flex lg:justify-between lg:px-10">
        <Link to="/" aria-label="Hausnergy Limited home" className="brand-lockup">
          <img src={logo.url} alt="Hausnergy Limited" className="brand-lockup-image h-[68px] w-[120px] object-contain sm:h-[76px] sm:w-[134px] lg:h-[84px] lg:w-[148px]" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`nav-link py-2 text-sm font-medium ${active ? "text-primary" : "text-muted-foreground"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button asChild size="lg" className="h-11 bg-sun px-5 text-sun-foreground shadow-none hover:bg-sun/90">
            <Link to="/contact">
              Get a quote <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      <div
        id="mobile-site-navigation"
        className={`mobile-navigation lg:hidden ${menuOpen ? "mobile-navigation-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mx-auto max-w-[1440px] px-4 pb-5 sm:px-7" aria-label="Mobile navigation">
          <div className="border-t border-border/70 pt-3">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
                tabIndex={menuOpen ? 0 : -1}
                className="mobile-nav-link flex items-center justify-between border-b border-border/60 py-3 text-base font-medium text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}<ArrowRight aria-hidden="true" className="size-4 text-primary" />
              </Link>
            ))}
            <Button asChild className="mt-4 h-11 w-full bg-sun text-sun-foreground hover:bg-sun/90">
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                Get a quote <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-primary-foreground">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-12 lg:py-16">
        <div>
          <Link to="/" aria-label="Hausnergy Limited home" className="footer-logo-lockup">
            <img src={logo.url} alt="Hausnergy Limited" className="brand-lockup-image h-[68px] w-[120px] object-contain sm:h-[76px] sm:w-[134px] lg:h-[84px] lg:w-[148px]" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-primary-foreground/75">
            Solar energy and renewable power solutions in Ede, Osun State.
          </p>
        </div>
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-sun">Explore</p>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-primary-foreground/80">
            {navItems.slice(1).map((item) => (
              <Link key={item.to} to={item.to} className="footer-link">{item.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-sun">Reach us</p>
          <a className="footer-link mt-4 flex items-center gap-3 text-sm" href="tel:+2348163315356">
            <Phone aria-hidden="true" className="size-4 shrink-0 text-sun" /> +234 816 331 5356
          </a>
          <p className="mt-3 flex items-start gap-3 text-sm leading-6 text-primary-foreground/80">
            <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-sun" />
            Gbongan Road, Owode Ede, Ede, Osun State, Nigeria.
          </p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 px-5 py-4 text-center text-xs text-primary-foreground/65 sm:px-8">
        Hausnergy Limited <span aria-hidden="true">·</span> Ede, Nigeria
      </div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-intro bg-sprout">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="max-w-[850px]" data-reveal>
          <p className="eyebrow"><Sun aria-hidden="true" className="size-4" />{eyebrow}</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{description}</p>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl" data-reveal>
      <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}><Sun aria-hidden="true" className="size-4" />{eyebrow}</p>
      <h2 className={`mt-4 text-3xl font-semibold leading-tight sm:text-4xl ${light ? "text-primary-foreground" : "text-foreground"}`}>{title}</h2>
      {description ? <p className={`mt-4 text-base leading-7 ${light ? "text-primary-foreground/75" : "text-muted-foreground"}`}>{description}</p> : null}
    </div>
  );
}

export function PhotoFrame({ src, alt, aspect = "aspect-[4/3]", className = "" }: { src: string; alt: string; aspect?: string; className?: string }) {
  return (
    <div className={`group overflow-hidden rounded-md bg-muted ${aspect} ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="site-image h-full w-full object-cover" />
    </div>
  );
}

function useScrollReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -24px 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}