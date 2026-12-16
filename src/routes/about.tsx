import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Leaf, Sun, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro, PhotoFrame, SectionHeading, SiteLayout } from "@/components/site/site-shell";
import inverterWall from "@/assets/inverter-wall.jpg.asset.json";
import rooftopSolar from "@/assets/rooftop-solar.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Hausnergy Limited | Solar Energy in Ede" },
      { name: "description", content: "Learn about Hausnergy Limited and its focus on accessible solar and renewable energy solutions in Ede, Osun State." },
      { property: "og:title", content: "About Hausnergy Limited | Solar Energy in Ede" },
      { property: "og:description", content: "Learn about Hausnergy Limited and its focus on accessible solar and renewable energy solutions in Ede, Osun State." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <main className="page-enter">
        <PageIntro eyebrow="About Hausnergy" title="Local perspective. A brighter energy future." description="Hausnergy Limited is a solar and renewable energy company based in Ede, Osun State, Nigeria." />

        <section className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div data-reveal><PhotoFrame src={inverterWall.url} alt="Solar inverter systems installed on an interior wall" aspect="aspect-[4/3]" /></div>
            <div data-reveal>
              <p className="eyebrow"><Sun aria-hidden="true" className="size-4" />Who we are</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">A local place to begin your solar journey.</h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">Hausnergy Limited helps customers explore dependable renewable energy solutions. From solar panels and inverter systems to batteries, the focus is on finding relevant options for the way a home or business uses power.</p>
              <p className="mt-4 text-base leading-8 text-muted-foreground">The company is located on Gbongan Road, Owode Ede, in Ede, Osun State. Talk directly with Hausnergy to discuss what you need and the available next steps.</p>
              <Button asChild className="mt-7 h-11">
                <Link to="/contact">Talk with Hausnergy <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-sprout px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1280px]">
            <SectionHeading eyebrow="Our direction" title="Clean energy, considered with purpose." description="A shared commitment to useful renewable energy choices and a more sustainable way to power daily life." />
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:mt-14 lg:gap-16">
              <article className="border-t border-forest/20 pt-6" data-reveal>
                <span className="grid size-12 place-items-center rounded-md bg-background text-primary"><Target aria-hidden="true" className="size-5" /></span>
                <h3 className="mt-5 text-2xl font-semibold">Our mission</h3>
                <p className="mt-3 text-base leading-8 text-muted-foreground">To help households and businesses access dependable renewable energy options, with solutions shaped around their power needs.</p>
              </article>
              <article className="border-t border-forest/20 pt-6" data-reveal>
                <span className="grid size-12 place-items-center rounded-md bg-background text-primary"><Compass aria-hidden="true" className="size-5" /></span>
                <h3 className="mt-5 text-2xl font-semibold">Our vision</h3>
                <p className="mt-3 text-base leading-8 text-muted-foreground">A future where clean energy is an increasingly practical choice for homes, businesses and communities.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-forest-deep px-5 py-16 text-primary-foreground sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div data-reveal>
              <SectionHeading eyebrow="Our commitment" title="A thoughtful approach to renewable energy." description="Every conversation begins with understanding what matters in your space, then exploring practical solar and storage options." light />
              <ul className="mt-7 space-y-4 text-sm text-primary-foreground/85">
                <li className="flex items-start gap-3"><Leaf aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sun" />Consider renewable energy for daily power needs.</li>
                <li className="flex items-start gap-3"><Leaf aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sun" />Explore solar equipment that suits your setting.</li>
                <li className="flex items-start gap-3"><Leaf aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sun" />Reach a local company in Ede to discuss your plans.</li>
              </ul>
            </div>
            <div data-reveal><PhotoFrame src={rooftopSolar.url} alt="Solar panels arranged on a rooftop" aspect="aspect-[4/3]" /></div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}