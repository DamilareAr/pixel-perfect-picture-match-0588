import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Clock3, MapPin, MessageCircle, Phone, Send, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageIntro, SiteLayout } from "@/components/site/site-shell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Hausnergy Limited | Ede, Osun State" },
      { name: "description", content: "Call, message or find Hausnergy Limited at Gbongan Road, Owode Ede, Ede, Osun State, Nigeria." },
      { property: "og:title", content: "Contact Hausnergy Limited | Ede, Osun State" },
      { property: "og:description", content: "Call, message or find Hausnergy Limited at Gbongan Road, Owode Ede, Ede, Osun State, Nigeria." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const phone = "+234 816 331 5356";
const address = "Gbongan Road, Owode Ede, Ede, Osun State, Nigeria.";

function ContactPage() {
  const [formReady, setFormReady] = useState(false);

  function prepareWhatsAppMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") ?? "").trim();
    const contactNumber = String(values.get("phone") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    const text = `Hello Hausnergy Limited, my name is ${name}. My phone number is ${contactNumber}. ${message}`;
    setFormReady(true);
    window.location.assign(`https://wa.me/2348163315356?text=${encodeURIComponent(text)}`);
  }

  return (
    <SiteLayout>
      <main className="page-enter">
        <PageIntro eyebrow="Contact Hausnergy" title="Let’s talk about your energy needs." description="Reach Hausnergy Limited in Ede, Osun State to ask about solar and renewable energy solutions." />

        <section className="bg-background px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20">
          <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div className="space-y-5">
              <article className="contact-detail border-t border-border pt-5" data-reveal>
                <span className="grid size-11 place-items-center rounded-md bg-accent text-primary"><Phone aria-hidden="true" className="size-5" /></span>
                <div className="mt-4"><h2 className="font-display text-lg font-semibold">Call Hausnergy</h2><a href="tel:+2348163315356" className="mt-1 inline-flex items-center gap-2 text-base text-primary hover:underline">{phone}<ArrowRight aria-hidden="true" className="size-4" /></a></div>
              </article>
              <article className="contact-detail border-t border-border pt-5" data-reveal>
                <span className="grid size-11 place-items-center rounded-md bg-accent text-primary"><MapPin aria-hidden="true" className="size-5" /></span>
                <div className="mt-4"><h2 className="font-display text-lg font-semibold">Visit us</h2><address className="mt-1 max-w-sm text-sm not-italic leading-7 text-muted-foreground">{address}</address></div>
              </article>
              <article className="contact-detail border-t border-border pt-5" data-reveal>
                <span className="grid size-11 place-items-center rounded-md bg-accent text-primary"><Clock3 aria-hidden="true" className="size-5" /></span>
                <div className="mt-4"><h2 className="font-display text-lg font-semibold">Business hours</h2><p className="mt-1 text-sm text-muted-foreground">Open 24 hours (as listed)</p></div>
              </article>
              <Button asChild size="lg" className="h-12 w-full bg-forest-deep text-primary-foreground shadow-none hover:bg-forest-deep/90 sm:w-auto">
                <a href="https://wa.me/2348163315356"><MessageCircle aria-hidden="true" />Message on WhatsApp <ArrowRight aria-hidden="true" /></a>
              </Button>
            </div>

            <div id="message" className="scroll-mt-24 rounded-md border border-border bg-card p-5 sm:p-8" data-reveal>
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-md bg-sun text-sun-foreground"><Send aria-hidden="true" className="size-5" /></span>
                <div><p className="eyebrow"><Sun aria-hidden="true" className="size-4" />Send a message</p><h2 className="mt-2 text-2xl font-semibold">What can we help with?</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Fill in your details and continue in WhatsApp to send your enquiry.</p></div>
              </div>
              <form className="mt-7 space-y-5" onSubmit={prepareWhatsAppMessage}>
                <div className="space-y-2"><Label htmlFor="contact-name">Your name</Label><Input id="contact-name" name="name" autoComplete="name" placeholder="Name" required /></div>
                <div className="space-y-2"><Label htmlFor="contact-phone">Phone number</Label><Input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone number" required /></div>
                <div className="space-y-2"><Label htmlFor="contact-message">Message</Label><Textarea id="contact-message" name="message" placeholder="Tell us what you’re looking for" className="min-h-32 resize-y" required /></div>
                <Button type="submit" size="lg" className="h-12 w-full bg-sun text-sun-foreground shadow-none hover:bg-sun/90">Continue in WhatsApp <ArrowRight aria-hidden="true" /></Button>
                {formReady ? <p role="status" className="flex items-center gap-2 text-sm text-primary"><Check aria-hidden="true" className="size-4" />Your message is ready to continue in WhatsApp.</p> : null}
              </form>
            </div>
          </div>
        </section>

        <section className="bg-sprout px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col gap-4 pb-5 sm:flex-row sm:items-end sm:justify-between" data-reveal>
              <div><p className="eyebrow"><MapPin aria-hidden="true" className="size-4" />Find us in Ede</p><h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Gbongan Road, Owode Ede</h2></div>
              <Button asChild variant="outline" className="w-fit"><a href="https://www.google.com/maps/search/?api=1&query=Gbongan+Road%2C+Owode+Ede%2C+Ede%2C+Osun+State%2C+Nigeria" target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight aria-hidden="true" /></a></Button>
            </div>
            <div className="overflow-hidden rounded-md border border-border bg-muted" data-reveal>
              <iframe title="Map showing Gbongan Road, Owode Ede, Ede, Osun State, Nigeria" src="https://maps.google.com/maps?q=Gbongan%20Road%2C%20Owode%20Ede%2C%20Ede%2C%20Osun%20State%2C%20Nigeria&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[320px] w-full border-0 sm:h-[400px]" />
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}