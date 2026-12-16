import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, BatteryCharging, Check, Clock3, ShieldCheck, Star, Sun, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro, PhotoFrame, SectionHeading, SiteLayout } from "@/components/site/site-shell";
import roofSolar from "@/assets/rooftop-solar.jpg.asset.json";
import batteryRack from "@/assets/battery-rack.jpg.asset.json";
import inverterWall from "@/assets/inverter-wall.jpg.asset.json";
import panels from "@/assets/ground-panels.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hausnergy Limited | Reliable Solar Energy in Ede" },
      { name: "description", content: "Discover solar energy solutions, equipment and installation photographs from Hausnergy Limited in Ede, Osun State, Nigeria." },
      { property: "og:title", content: "Hausnergy Limited | Reliable Solar Energy in Ede" },
      { property: "og:description", content: "Discover solar energy solutions, equipment and installation photographs from Hausnergy Limited in Ede, Osun State, Nigeria." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const highlights = [
  { icon: <ShieldCheck aria-hidden="true" />, title: "Thoughtful guidance", text: "Explore options with a clear view of your energy needs and priorities." },
  { icon: <BatteryCharging aria-hidden="true" />, title: "Solutions that fit", text: "Consider solar panels, inverters and battery storage for your space." },
  { icon: <Wrench aria-hidden="true" />, title: "Support that stays close", text: "Connect with a local team in Ede to discuss installation and care." },
];

function HomePage() {
  return (
    <SiteLayout>
      <main className="page-enter">
        <section className="home-hero relative isolate min-h-[650px] overflow-hidden bg-forest-deep sm:min-h-[690px] lg:min-h-[730px]">
          <img src={roofSolar.url} alt="Solar panels installed across a green rooftop" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
          <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10" />
          <div className="mx-auto grid min-h-[650px] max-w-[1440px] grid-cols-1 items-center px-5 py-16 sm:min-h-[690px] sm:px-8 lg:min-h-[730px] lg:grid-cols-[minmax(0,1fr)_minmax(240px,0.65fr)] lg:px-12">
            <div className="hero-word-reveal max-w-3xl py-10">
              <p className="eyebrow eyebrow-light"><Sun aria-hidden="true" className="size-4" />Hausnergy Limited <span className="text-sun">/</span> Ede, Nigeria</p>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.07] text-primary-foreground sm:text-5xl lg:text-7xl">Powering a Brighter Future with Reliable Solar Energy.</h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-primary-foreground/82 sm:text-lg sm:leading-8">Explore dependable renewable energy solutions for homes and businesses with Hausnergy Limited.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild size="lg" className="h-12 bg-sun px-6 text-sun-foreground shadow-none hover:bg-sun/90">
                  <Link to="/contact">Contact us <ArrowRight aria-hidden="true" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 border-primary-foreground/50 bg-primary-foreground/10 px-6 text-primary-foreground shadow-none hover:bg-primary-foreground/20 hover:text-primary-foreground">
                  <Link to="/services">Explore our solutions <ArrowDownRight aria-hidden="true" /></Link>
                </Button>
              </div>
              <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-primary-foreground/80">
                <span className="inline-flex items-center gap-2"><Clock3 aria-hidden="true" className="size-4 text-sun" />Open 24 hours (as listed)</span>
                <span className="inline-flex items-center gap-2"><Star aria-hidden="true" className="size-4 fill-sun text-sun" />5.0 Google rating <span className="text-primary-foreground/55">· 1 review</span></span>
              </div>
            </div>
            <div className="hidden justify-self-end self-end pb-10 lg:block" data-reveal>
              <div className="flex max-w-[285px] items-start gap-3 rounded-md border border-primary-foreground/20 bg-forest-deep/65 p-4 text-primary-foreground backdrop-blur-md">
                <span className="grid size-10 shrink-0 place-items-center rounded-md bg-sun text-sun-foreground"><Sun aria-hidden="true" className="size-5" /></span>
                <div><p className="font-display text-sm font-semibold">A brighter way to power your day</p><p className="mt-1 text-xs leading-5 text-primary-foreground/70">Solar and renewable energy options, rooted in Ede.</p></div>
              </div>
            </div>
          </div>
          <a href="#introduction" aria-label="Scroll to learn about Hausnergy" className="absolute bottom-6 left-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-primary-foreground/80 sm:left-8 lg:left-12">
            <span className="grid size-8 place-items-center rounded-full border border-primary-foreground/45"><ArrowDownRight aria-hidden="true" className="size-4" /></span>Discover Hausnergy
          </a>
        </section>

        <section id="introduction" className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div data-reveal>
              <p className="eyebrow"><Sun aria-hidden="true" className="size-4" />Energy, more considered</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">A brighter energy conversation starts here.</h2>
            </div>
            <div data-reveal>
              <p className="text-base leading-8 text-muted-foreground sm:text-lg">Hausnergy Limited helps people explore solar and renewable energy options for everyday power needs. Based in Ede, Osun State, the company brings practical solutions, equipment and a local point of contact together.</p>
              <Link to="/about" className="inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary transition-colors hover:text-forest-soft">Get to know Hausnergy <ArrowRight aria-hidden="true" className="size-4" /></Link>
            </div>
          </div>
        </section>

        <section className="bg-sprout px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1280px]">
            <SectionHeading eyebrow="Why Hausnergy" title="Energy choices made with your needs in mind." description="Explore the elements that matter when considering solar power for a home or business." />
            <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14">
              {highlights.map((item, index) => (
                <article key={item.title} className="feature-card border-t border-forest/20 py-6" data-reveal>
                  <span className="grid size-12 place-items-center rounded-md bg-background text-primary [&_svg]:size-5">{item.icon}</span>
                  <p className="mt-8 font-display text-sm font-medium text-forest-soft">0{index + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="Explore solutions" title="Build your solar setup around what matters." description="From rooftop panels to storage and inverters, compare relevant solar energy categories." />
              <Button asChild variant="outline" className="w-fit shrink-0">
                <Link to="/services">View services <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
              {[
                { image: roofSolar.url, alt: "Solar panel array on a green roof", icon: <Sun aria-hidden="true" />, title: "Solar panel installation", to: "/services" as const },
                { image: inverterWall.url, alt: "Wall-mounted solar inverter equipment", icon: <Wrench aria-hidden="true" />, title: "Solar inverter systems", to: "/services" as const },
                { image: batteryRack.url, alt: "Battery storage rack connected to solar equipment", icon: <BatteryCharging aria-hidden="true" />, title: "Solar battery solutions", to: "/services" as const },
              ].map((item) => (
                <Link key={item.title} to={item.to} className="service-preview group" data-reveal>
                  <PhotoFrame src={item.image} alt={item.alt} aspect="aspect-[4/3]" />
                  <div className="flex items-center justify-between gap-4 py-4">
                    <span className="flex min-w-0 items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent text-primary [&_svg]:size-4">{item.icon}</span><span className="font-display text-base font-semibold">{item.title}</span></span>
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-forest-deep px-5 py-16 text-primary-foreground sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div className="max-w-xl" data-reveal>
              <SectionHeading eyebrow="A closer look" title="Real equipment. Practical possibilities." description="Browse photographs of solar panels, inverter systems and battery equipment shared for Hausnergy Limited." light />
              <Button asChild size="lg" className="mt-8 h-12 bg-sun px-6 text-sun-foreground shadow-none hover:bg-sun/90">
                <Link to="/projects">See the gallery <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
            <div className="grid grid-cols-[1fr_0.82fr] items-end gap-3 sm:gap-5">
              <div data-reveal><PhotoFrame src={panels.url} alt="A row of solar panels set up outdoors" aspect="aspect-[3/4]" /></div>
              <div className="mb-9" data-reveal><PhotoFrame src={batteryRack.url} alt="Solar battery storage equipment" aspect="aspect-[3/4]" /></div>
            </div>
          </div>
        </section>

        <section className="bg-sun px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <div className="mx-auto grid max-w-[1280px] gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center" data-reveal>
            <div><p className="font-display text-sm font-semibold uppercase tracking-wide text-sun-foreground/75">Start a conversation</p><h2 className="mt-2 text-3xl font-semibold text-sun-foreground sm:text-4xl">Let’s talk about your energy needs.</h2></div>
            <Button asChild size="lg" className="h-12 bg-forest-deep px-6 text-primary-foreground shadow-none hover:bg-forest-deep/90">
              <Link to="/contact">Contact Hausnergy <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </section>

        <section className="bg-background px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-border pt-7" data-reveal>
            <div className="flex items-center gap-3"><span className="flex items-center gap-1 text-sun-foreground" aria-label="5 out of 5 stars"><Star className="size-4 fill-sun text-sun-foreground" /><Star className="size-4 fill-sun text-sun-foreground" /><Star className="size-4 fill-sun text-sun-foreground" /><Star className="size-4 fill-sun text-sun-foreground" /><Star className="size-4 fill-sun text-sun-foreground" /></span><span className="text-sm font-semibold">5.0 Google rating</span><span className="text-sm text-muted-foreground">1 review</span></div>
            <p className="flex items-center gap-2 text-sm text-muted-foreground"><Check aria-hidden="true" className="size-4 text-primary" />Hausnergy Limited · Ede, Osun State</p>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}