import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BatteryCharging, Building2, ClipboardList, Home, PanelsTopLeft, Sun, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro, SectionHeading, SiteLayout } from "@/components/site/site-shell";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Solar & Renewable Energy Services | Hausnergy Limited" },
      { name: "description", content: "Explore solar panel installation, inverter systems, battery solutions, consultation and support options from Hausnergy Limited." },
      { property: "og:title", content: "Solar & Renewable Energy Services | Hausnergy Limited" },
      { property: "og:description", content: "Explore solar panel installation, inverter systems, battery solutions, consultation and support options from Hausnergy Limited." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: <PanelsTopLeft aria-hidden="true" />, number: "01", name: "Solar panel installation", copy: "Explore panel options and installation planning for your property." },
  { icon: <Wrench aria-hidden="true" />, number: "02", name: "Solar inverter systems", copy: "Consider inverter systems for converting and managing solar power." },
  { icon: <BatteryCharging aria-hidden="true" />, number: "03", name: "Solar battery solutions", copy: "Look at storage options to keep energy available for later use." },
  { icon: <Home aria-hidden="true" />, number: "04", name: "Residential solar systems", copy: "Explore solar and storage combinations suited to household needs." },
  { icon: <Building2 aria-hidden="true" />, number: "05", name: "Commercial solar systems", copy: "Consider renewable power options for business spaces and operations." },
  { icon: <ClipboardList aria-hidden="true" />, number: "06", name: "Consultation & system care", copy: "Discuss energy requirements, maintenance and support options." },
];

function ServicesPage() {
  return (
    <SiteLayout>
      <main className="page-enter">
        <PageIntro eyebrow="Our services" title="Solar solutions for the way you live and work." description="Explore relevant renewable energy categories with Hausnergy Limited, from solar panels and inverters to storage and ongoing system care." />

        <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="What we offer" title="A clearer view of your options." description="Start with the type of energy support you are looking for, then talk with Hausnergy about your needs." />
              <Button asChild variant="outline" className="w-fit shrink-0"><Link to="/contact">Ask about a solution <ArrowRight aria-hidden="true" /></Link></Button>
            </div>
            <div className="mt-10 grid gap-x-8 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
              {services.map((service) => (
                <article key={service.number} className="service-card group border-t border-border py-7" data-reveal>
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-md bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground [&_svg]:size-5">{service.icon}</span>
                    <span className="font-display text-sm font-medium text-muted-foreground">{service.number}</span>
                  </div>
                  <h2 className="mt-6 text-xl font-semibold">{service.name}</h2>
                  <p className="mt-3 min-h-[56px] text-sm leading-7 text-muted-foreground">{service.copy}</p>
                  <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Discuss this option <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-forest-deep px-5 py-16 text-primary-foreground sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1280px] gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center" data-reveal>
            <div className="max-w-2xl"><p className="eyebrow eyebrow-light"><Sun aria-hidden="true" className="size-4" />Let’s find your starting point</p><h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Every space has its own energy needs.</h2><p className="mt-4 text-base leading-7 text-primary-foreground/75">Share what you are looking for and talk through the next steps with Hausnergy.</p></div>
            <Button asChild size="lg" className="h-12 bg-sun px-6 text-sun-foreground shadow-none hover:bg-sun/90"><Link to="/contact#message">Talk to our team <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}