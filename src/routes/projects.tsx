import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro, PhotoFrame, SiteLayout } from "@/components/site/site-shell";
import batteryRack from "@/assets/battery-rack.jpg.asset.json";
import controller from "@/assets/solar-controller.jpg.asset.json";
import groundPanels from "@/assets/ground-panels.jpg.asset.json";
import rooftopSolar from "@/assets/rooftop-solar.jpg.asset.json";
import inverterWall from "@/assets/inverter-wall.jpg.asset.json";
import inverterRoom from "@/assets/installed-inverters.jpg.asset.json";
import panelArray from "@/assets/roof-panels.jpg.asset.json";
import batteryStorage from "@/assets/battery-storage.jpg.asset.json";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Solar Equipment & Installation Gallery | Hausnergy" },
      { name: "description", content: "Browse solar panel, inverter and battery equipment photographs shared by Hausnergy Limited in Ede, Nigeria." },
      { property: "og:title", content: "Solar Equipment & Installation Gallery | Hausnergy" },
      { property: "og:description", content: "Browse solar panel, inverter and battery equipment photographs shared by Hausnergy Limited in Ede, Nigeria." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

const gallery = [
  { image: rooftopSolar.url, alt: "Solar panels arranged across a green rooftop", title: "Rooftop solar panels", aspect: "aspect-[4/3]" },
  { image: inverterWall.url, alt: "Wall-mounted inverter equipment", title: "Inverter system", aspect: "aspect-[3/4]" },
  { image: batteryRack.url, alt: "Battery rack connected to solar equipment", title: "Battery storage", aspect: "aspect-[3/4]" },
  { image: groundPanels.url, alt: "Solar panels set out on the ground", title: "Solar panel array", aspect: "aspect-[3/4]" },
  { image: panelArray.url, alt: "Solar panels installed on a metal roof", title: "Roof-mounted panels", aspect: "aspect-[3/4]" },
  { image: controller.url, alt: "Close-up of a solar energy controller", title: "Solar controller", aspect: "aspect-square" },
  { image: inverterRoom.url, alt: "Installed solar inverters in an indoor space", title: "Installed inverter equipment", aspect: "aspect-[3/4]" },
  { image: batteryStorage.url, alt: "Solar battery storage equipment", title: "Battery bank", aspect: "aspect-[3/4]" },
];

function ProjectsPage() {
  return (
    <SiteLayout>
      <main className="page-enter">
        <PageIntro eyebrow="Projects & gallery" title="Solar equipment, up close." description="A visual look at solar panels, inverter systems, controllers and battery equipment shared for Hausnergy Limited." />

        <section className="bg-background px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between" data-reveal>
              <div><p className="eyebrow"><Sun aria-hidden="true" className="size-4" />Photo collection</p><h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Panels, storage & system details</h2></div>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">Browse the different parts of a solar energy setup. Image captions describe the equipment shown, without naming customers or project locations.</p>
            </div>

            <div className="mt-8 grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
              {gallery.map((item, index) => (
                <figure key={item.title} className={`gallery-tile ${index % 2 === 1 ? "gallery-tile-offset" : ""}`} data-reveal>
                  <PhotoFrame src={item.image} alt={item.alt} aspect={item.aspect} />
                  <figcaption className="flex items-center justify-between gap-2 py-3 text-sm font-medium"><span className="min-w-0 truncate">{item.title}</span><span className="shrink-0 text-xs tabular-nums text-muted-foreground">0{index + 1}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-sprout px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <div className="mx-auto grid max-w-[1280px] gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center" data-reveal>
            <div><p className="eyebrow"><Sun aria-hidden="true" className="size-4" />Have a question?</p><h2 className="mt-3 text-3xl font-semibold">Explore a setup for your space.</h2></div>
            <Button asChild size="lg" className="h-12"><Link to="/contact">Contact Hausnergy <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}