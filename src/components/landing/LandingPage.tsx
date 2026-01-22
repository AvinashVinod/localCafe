import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Coffee,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";

import heroImage from "@/assets/cafe-hero.jpg";
import galleryCroissant from "@/assets/gallery-croissant.jpg";
import galleryEspressos from "@/assets/gallery-espressos.jpg";
import galleryLatteArt from "@/assets/gallery-latteart.jpg";
import galleryBarista from "@/assets/gallery-barista.jpg";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useSpotlight } from "@/components/landing/useSpotlight";

type NavItem = { label: string; href: string };

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  desc: string;
  align?: "left" | "center";
}) {
  return (
    <header className={cn("space-y-3", align === "center" && "text-center")}
    >
      <p className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Sparkles className="h-4 w-4" />
        {eyebrow}
      </p>
      <h2 className="heading-display font-display text-3xl font-semibold leading-tight md:text-4xl">
        {title}
      </h2>
      <p className={cn("max-w-2xl text-muted-foreground", align === "center" && "mx-auto")}>{desc}</p>
    </header>
  );
}

export default function LandingPage() {
  const reducedMotion = useReducedMotion();
  const spotlightRef = useSpotlight<HTMLDivElement>({ disabled: reducedMotion });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { toast } = useToast();

  const nav: NavItem[] = useMemo(
    () => [
      { label: "About", href: "#about" },
      { label: "Menu", href: "#menu" },
      { label: "Gallery", href: "#gallery" },
      { label: "Locations", href: "#locations" },
      { label: "Contact", href: "#contact" },
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-foreground shadow-focus"
      >
        Skip to content
      </a>

      {/* Top bar */}
      <div className="border-b bg-canvas text-canvas-foreground">
        <div className="container flex items-center justify-between py-2 text-xs md:text-sm">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Open daily 8:00–20:00
            </span>
            <span className="hidden items-center gap-2 md:inline-flex">
              <Phone className="h-4 w-4" />
              +00 000 000 000
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a className="story-link inline-flex items-center gap-2 text-muted-foreground" href="#newsletter">
              Get offers
            </a>
            <a
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              href="#"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <div className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="container flex items-center justify-between py-4">
          <a href="#" className="inline-flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-elevated text-elevated-foreground shadow-soft">
              <Coffee className="h-5 w-5" />
            </span>
            <span className="heading-display font-display text-lg font-semibold tracking-tight md:text-xl">
              Local Cafe Studio
            </span>
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {nav.map((n) => (
              <a
                key={n.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                href={n.href}
              >
                {n.label}
              </a>
            ))}
            <Button
              variant="hero"
              size="sm"
              onClick={() =>
                toast({
                  title: "Demo action",
                  description: "Hook this button to WhatsApp / ordering / reservation next.",
                })
              }
            >
              Order / Reserve <ArrowRight />
            </Button>
          </nav>

          <button
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border bg-background shadow-soft"
            aria-label="Open menu"
            onClick={() => setMobileNavOpen((s) => !s)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {mobileNavOpen ? (
          <div className="md:hidden border-t bg-background">
            <div className="container py-3">
              <div className="grid gap-2">
                {nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                    onClick={() => setMobileNavOpen(false)}
                  >
                    {n.label}
                  </a>
                ))}
                <Button
                  variant="hero"
                  size="default"
                  onClick={() =>
                    toast({
                      title: "Demo action",
                      description: "We can connect this to a real booking flow.",
                    })
                  }
                >
                  Order / Reserve <ArrowRight />
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <main id="main">
        {/* Hero */}
        <section ref={spotlightRef} className="spotlight relative overflow-hidden">
          <div className="container grid items-center gap-10 py-12 md:grid-cols-12 md:py-16">
            <motion.div
              className="md:col-span-6"
              variants={container}
              initial={reducedMotion ? false : "hidden"}
              animate={reducedMotion ? undefined : "show"}
            >
              <motion.p variants={item} className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-sm text-muted-foreground shadow-soft">
                <MapPin className="h-4 w-4" />
                Websites for cafes in your local area
              </motion.p>
              <motion.h1
                variants={item}
                className="heading-display font-display mt-5 text-4xl font-semibold leading-[1.05] md:text-6xl"
              >
                Brewed to perfection,
                <br />
                served with love.
              </motion.h1>
              <motion.p variants={item} className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
                A premium, responsive cafe website template: hero storytelling, menu highlights, gallery, locations, and a contact flow —
                all animated and built for modern browsers.
              </motion.p>

              <motion.div variants={item} className="mt-7 flex flex-wrap gap-3">
                <Button
                  variant="hero"
                  size="xl"
                  onClick={() => {
                    const el = document.querySelector("#contact");
                    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
                  }}
                >
                  Get a quote <ArrowRight />
                </Button>
                <Button
                  variant="soft"
                  size="xl"
                  onClick={() => {
                    const el = document.querySelector("#locations");
                    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
                  }}
                >
                  Find a location
                </Button>
              </motion.div>

              <motion.div
                variants={item}
                className="mt-8 grid grid-cols-3 gap-3 rounded-xl border bg-elevated text-elevated-foreground p-4 shadow-soft"
              >
                {[
                  { k: "Fast", v: "<1s feel" },
                  { k: "Responsive", v: "Mobile-first" },
                  { k: "SEO", v: "Structured" },
                ].map((s) => (
                  <div key={s.k} className="space-y-1">
                    <p className="text-xs text-muted-foreground">{s.k}</p>
                    <p className="font-semibold">{s.v}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="md:col-span-6"
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative">
                <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-card-glow blur-2xl" />
                <div className="overflow-hidden rounded-[2rem] border bg-card shadow-elevated">
                  <img
                    src={heroImage}
                    alt="A cappuccino on a linen table in warm morning light"
                    className="h-[320px] w-full object-cover md:h-[460px]"
                    loading="lazy"
                  />
                  <div className="grid gap-4 p-6 md:grid-cols-3">
                    {[
                      { icon: Coffee, title: "Brand story", desc: "A hero that sells the vibe." },
                      { icon: MapPin, title: "Locations", desc: "Perfect for multi-branch cafes." },
                      { icon: Sparkles, title: "Animations", desc: "Tasteful, performance-first." },
                    ].map((f) => (
                      <div key={f.title} className="flex gap-3">
                        <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                          <f.icon className="h-4 w-4" />
                        </span>
                        <div className="space-y-1">
                          <p className="font-semibold">{f.title}</p>
                          <p className="text-sm text-muted-foreground">{f.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t bg-canvas text-canvas-foreground">
          <div className="container grid gap-10 py-14 md:grid-cols-12 md:py-20">
            <motion.div
              className="md:col-span-5"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <SectionHeading
                eyebrow="Made for local cafes"
                title="A website that feels like your coffee." 
                desc="Warm, editorial layouts inspired by the references you shared — with modern performance, accessibility, and animations that work across browsers." 
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {["Fast loading", "Mobile menu", "Gallery grid", "Contact form"].map((t) => (
                  <Button key={t} variant="chip" size="sm" type="button">
                    {t}
                  </Button>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="md:col-span-7"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  {
                    title: "Signature sections",
                    desc: "Hero, menu, gallery, locations, newsletter, footer — ready for real businesses.",
                  },
                  {
                    title: "Conversion-first",
                    desc: "Clear CTAs, quick contact, and above-the-fold messaging that sells.",
                  },
                  {
                    title: "Accessible by default",
                    desc: "Keyboard friendly, readable contrast, reduced-motion support.",
                  },
                  {
                    title: "Easy to customize",
                    desc: "Swap text/images, add more locations, plug in ordering later.",
                  },
                ].map((c) => (
                  <Card key={c.title} className="bg-elevated text-elevated-foreground shadow-soft">
                    <div className="p-6">
                      <p className="font-semibold">{c.title}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Menu */}
        <section id="menu" className="border-t">
          <div className="container py-14 md:py-20">
            <SectionHeading
              eyebrow="Handmade just for you"
              title="Popular menu picks"
              desc="Use this section for best sellers. Replace items/prices to match each cafe." 
              align="center"
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { name: "Cappuccino", price: "$4.50", note: "Silky microfoam, balanced roast." },
                { name: "Iced Latte", price: "$5.00", note: "Toasted caramel notes, chilled." },
                { name: "Butter Croissant", price: "$3.25", note: "Flaky layers, baked daily." },
                { name: "Espresso Trio", price: "$6.50", note: "Taste your roast progression." },
                { name: "Pour Over", price: "$4.75", note: "Single-origin, clean finish." },
                { name: "Seasonal Special", price: "$5.75", note: "Rotates weekly for buzz." },
              ].map((m, idx) => (
                <motion.div
                  key={m.name}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.45, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Card className="bg-card shadow-soft hover:shadow-elevated transition-shadow">
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{m.name}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{m.note}</p>
                        </div>
                        <div className="rounded-md bg-secondary px-2 py-1 text-sm font-semibold text-secondary-foreground">
                          {m.price}
                        </div>
                      </div>
                      <div className="mt-5 flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">Customizable per cafe</p>
                        <Button
                          variant="link"
                          className="px-0"
                          onClick={() => toast({ title: "Menu item", description: `${m.name} clicked — connect to ordering next.` })}
                        >
                          Details <ArrowRight />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Social / Gallery (inspired by your reference) */}
        <section id="gallery" className="border-t bg-canvas text-canvas-foreground">
          <div className="container py-14 md:py-20">
            <div className="grid items-end gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <SectionHeading
                  eyebrow="#YourCafe"
                  title="A gallery that feels alive"
                  desc="A flexible grid inspired by your design reference: perfect for Instagram photos, pastries, and behind-the-scenes moments." 
                />
              </div>
              <div className="md:col-span-5 md:justify-self-end">
                <div className="flex flex-wrap gap-2">
                  <Button variant="soft" size="sm" type="button" onClick={() => toast({ title: "Tip", description: "We can auto-pull images from Instagram later." })}>
                    Connect Instagram
                  </Button>
                  <Button variant="hero" size="sm" type="button" onClick={() => toast({ title: "Demo", description: "Replace these images with the cafe's own photos." })}>
                    Update gallery <ArrowRight />
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { src: galleryCroissant, alt: "Croissant and latte on a wooden table" },
                { src: galleryEspressos, alt: "Three espresso drinks on a tasting board" },
                { src: galleryLatteArt, alt: "Latte art on a round wooden table" },
                { src: galleryBarista, alt: "Barista pouring milk into iced coffee" },
              ].map((g, idx) => (
                <motion.figure
                  key={g.alt}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border bg-elevated shadow-soft",
                    idx === 2 && "sm:col-span-2 lg:col-span-2",
                  )}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/80 to-transparent p-4">
                    <p className="text-sm font-medium">Tap to expand</p>
                    <p className="text-xs text-muted-foreground">(Add a lightbox next)</p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        {/* Locations */}
        <section id="locations" className="border-t">
          <div className="container py-14 md:py-20">
            <SectionHeading
              eyebrow="Locations"
              title="One cafe or many — both look great"
              desc="Add your branches with address + opening hours. Later we can plug in maps and direction links." 
              align="center"
            />

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                { city: "Downtown", addr: "123 Main Street", meta: "Near Central Park" },
                { city: "Riverside", addr: "48 River Road", meta: "Best sunset seats" },
                { city: "Old Town", addr: "9 Market Lane", meta: "Quiet work-friendly" },
              ].map((l, idx) => (
                <motion.div
                  key={l.city}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Card className="bg-card shadow-soft hover:shadow-elevated transition-shadow">
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{l.city}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{l.addr}</p>
                        </div>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                          <MapPin className="h-5 w-5" />
                        </span>
                      </div>
                      <p className="mt-4 text-sm text-muted-foreground">{l.meta}</p>
                      <div className="mt-5 flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">8:00–20:00</p>
                        <Button
                          variant="link"
                          className="px-0"
                          onClick={() => toast({ title: "Directions", description: "We can link to Google Maps / Apple Maps here." })}
                        >
                          Directions <ArrowRight />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section id="newsletter" className="border-t bg-canvas text-canvas-foreground">
          <div className="container py-14 md:py-20">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <SectionHeading
                  eyebrow="Newsletter"
                  title="Exclusive updates, fresh drops"
                  desc="Collect emails for promos and events. In the next step, we can store subscribers securely and send automated campaigns." 
                />
              </div>
              <div className="md:col-span-5">
                <Card className="bg-elevated text-elevated-foreground shadow-elevated">
                  <form
                    className="p-6"
                    onSubmit={(e) => {
                      e.preventDefault();
                      toast({ title: "Subscribed", description: "This is a demo. Next we can save emails to a database." });
                    }}
                  >
                    <label className="text-sm font-medium" htmlFor="newsletter-email">
                      Email
                    </label>
                    <div className="mt-2 flex gap-2">
                      <Input id="newsletter-email" type="email" placeholder="you@domain.com" required />
                      <Button variant="hero" type="submit">
                        Subscribe
                      </Button>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">No spam. Unsubscribe anytime.</p>
                  </form>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t">
          <div className="container py-14 md:py-20">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <SectionHeading
                  eyebrow="Contact"
                  title="Let’s build your cafe website"
                  desc="Send a message and we’ll tailor this design to your cafe: branding, colors, photos, menu, and locations." 
                />
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border bg-elevated p-4 text-elevated-foreground shadow-soft">
                    <Phone className="h-5 w-5" />
                    <div>
                      <p className="text-sm font-semibold">Call</p>
                      <p className="text-sm text-muted-foreground">+00 000 000 000</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border bg-elevated p-4 text-elevated-foreground shadow-soft">
                    <MapPin className="h-5 w-5" />
                    <div>
                      <p className="text-sm font-semibold">Service area</p>
                      <p className="text-sm text-muted-foreground">Your city + nearby towns</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7">
                <Card className="bg-card shadow-elevated">
                  <form
                    className="grid gap-4 p-6"
                    onSubmit={(e) => {
                      e.preventDefault();
                      toast({
                        title: "Message sent",
                        description: "Demo only. Next we can deliver messages to email/WhatsApp.",
                      });
                    }}
                  >
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="grid gap-2">
                        <label className="text-sm font-medium" htmlFor="name">
                          Name
                        </label>
                        <Input id="name" placeholder="Your name" required />
                      </div>
                      <div className="grid gap-2">
                        <label className="text-sm font-medium" htmlFor="email">
                          Email
                        </label>
                        <Input id="email" type="email" placeholder="you@domain.com" required />
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <label className="text-sm font-medium" htmlFor="message">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your cafe (location, branches, preferred style)…"
                        className="min-h-32"
                        required
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-muted-foreground">Typically replies within 24 hours.</p>
                      <Button variant="hero" size="lg" type="submit">
                        Send message <ArrowRight />
                      </Button>
                    </div>
                  </form>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-canvas text-canvas-foreground">
        <div className="container py-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="heading-display font-display text-lg font-semibold">Local Cafe Studio</p>
              <p className="text-sm text-muted-foreground">Premium cafe websites — fast, responsive, and easy to update.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Local Cafe Studio. All rights reserved.</p>
            <p>Built with performance + accessibility in mind.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
