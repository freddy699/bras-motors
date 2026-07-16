import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";
import legacyShowroom from "@/assets/legacy-showroom.jpg";
import brandMercedes from "@/assets/brand-mercedes.jpg";
import brandBentley from "@/assets/brand-bentley.jpg";
import brandPorsche from "@/assets/brand-porsche.jpg";
import aftersalesWorkshop from "@/assets/aftersales-workshop.jpg";
import experienceClient from "@/assets/experience-client.jpg";
import showroomExterior from "@/assets/showroom-exterior.jpg";

export const Route = createFileRoute("/")({
  component: BrasMotorsHome,
});

/* ----------------------------- Reveal on scroll ----------------------------- */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({
  as: As = "div",
  className = "",
  delay = 0,
  children,
}: {
  as?: React.ElementType;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <As ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </As>
  );
}

/* ----------------------------- Count-up numeral ----------------------------- */
function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const start = performance.now();
        const dur = 2200;
        const tick = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(to * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      });
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className="font-display text-6xl md:text-8xl text-warm-white">
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ----------------------------- Navigation ----------------------------- */
/* ----------------------------- Navigation ----------------------------- */
function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 inset-x-0 z-50 bg-obsidian/95 backdrop-blur-md border-b border-hairline h-20 flex items-center transition-colors duration-500">
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 z-50">
          <span className="font-display text-2xl tracking-tight text-warm-white">Bras</span>
          <span className="eyebrow text-champagne-soft hidden sm:inline">Motors</span>
        </a>
        <nav className="hidden md:flex items-center gap-10">
          {[
            ["Collection", "#collection"],
            ["Brands", "#brands"],
            ["Experience", "#experience"],
            ["Service", "#service"],
            ["Showrooms", "#showrooms"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="link-underline text-[0.72rem] tracking-[0.28em] uppercase text-bone/85 hover:text-warm-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <a
            href="#consultation"
            className="hidden sm:inline-block text-[0.68rem] tracking-[0.28em] uppercase text-champagne link-underline"
          >
            Consultation
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-warm-white hover:text-champagne focus:outline-none z-50 p-2 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-xl md:hidden flex flex-col justify-between pt-28 pb-12 px-8 transition-all duration-500 animate-in fade-in slide-in-from-top-4">
          <nav className="flex flex-col gap-6">
            {[
              ["Collection", "#collection"],
              ["Brands", "#brands"],
              ["Experience", "#experience"],
              ["Service", "#service"],
              ["Showrooms", "#showrooms"],
              ["Consultation", "#consultation"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl text-bone/85 hover:text-champagne transition-colors duration-300 py-1"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="border-t border-hairline pt-6 flex flex-col gap-2">
            <span className="eyebrow-muted text-xs">Direct Line</span>
            <a
              href="tel:+23410000000"
              className="text-xl text-warm-white font-light hover:text-champagne transition-colors"
            >
              +234 (0) 1 000 0000
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* =========================================================================
   PAGE
   ========================================================================= */
function BrasMotorsHome() {
  return (
    <div id="top" className="bg-background text-foreground overflow-x-hidden">
      <Nav />

      {/* ===================== HERO ===================== */}
      <section className="relative h-[calc(100svh-80px)] min-h-[540px] sm:min-h-[700px] w-full overflow-hidden bg-obsidian">
        <div className="absolute inset-0">
          <img
            src={heroCar}
            alt="Mercedes-Benz S-Class emerging from shadow"
            width={1920}
            height={1280}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[65%_center] sm:object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-obsidian/40" />
        </div>

        <div className="relative z-10 h-full mx-auto max-w-[1600px] px-6 md:px-12 flex flex-col justify-center py-10 sm:py-16">
          <Reveal>
            <div className="eyebrow mb-4 sm:mb-8 text-xs sm:text-sm">
              Est. Nigeria — Automotive Excellence
            </div>
          </Reveal>
          <Reveal delay={200}>
            <h1 className="font-display text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] text-warm-white max-w-6xl leading-[0.95] sm:leading-[0.9] tracking-tight">
              Driven by Excellence.
              <br />
              <span className="italic text-champagne">Defined</span> by Legacy.
            </h1>
          </Reveal>
          <Reveal delay={500}>
            <p className="mt-6 sm:mt-10 max-w-xl text-bone/75 text-sm sm:text-base md:text-lg leading-relaxed font-light">
              For decades, Bras Motors has delivered premium automotive experiences across Nigeria —
              through world-class vehicles, trusted partnerships and exceptional after-sales
              service.
            </p>
          </Reveal>
          <Reveal delay={700}>
            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a href="#collection" className="btn-primary w-full sm:w-auto text-center">
                Explore Collection
              </a>
              <a href="#consultation" className="btn-ghost w-full sm:w-auto text-center">
                Schedule Consultation
              </a>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-3">
          <span className="eyebrow-muted">Scroll</span>
          <div className="h-14 w-px bg-gradient-to-b from-champagne/60 to-transparent" />
        </div>
      </section>

      {/* ===================== LEGACY ===================== */}
      <section className="relative py-20 md:py-36 bg-background">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="grid md:grid-cols-12 gap-10 md:gap-20 items-start">
            <div className="md:col-span-5 md:sticky md:top-32">
              <Reveal>
                <div className="eyebrow mb-4 sm:mb-8">The Legacy — 01</div>
              </Reveal>
              <Reveal delay={150}>
                <h2 className="font-display text-4xl sm:text-5xl md:text-7xl text-warm-white leading-[0.95]">
                  Nearly four decades of automotive stewardship.
                </h2>
              </Reveal>
              <Reveal delay={300}>
                <p className="mt-6 md:mt-10 text-bone/70 leading-relaxed max-w-md font-light">
                  From our first showroom in Lagos to nationwide facilities serving discerning
                  clients and corporate fleets, Bras Motors has grown into one of Nigeria's most
                  trusted automotive houses — built on heritage, engineering rigor, and enduring
                  relationships with the world's finest manufacturers.
                </p>
              </Reveal>
            </div>

            <div className="md:col-span-7">
              <Reveal>
                <div className="relative aspect-[5/6] overflow-hidden">
                  <img
                    src={legacyShowroom}
                    alt="Bras Motors flagship showroom at dusk"
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={1200}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>

              <div className="mt-12 md:mt-20 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10 md:gap-y-14">
                {[
                  { n: 38, s: "+", label: "Years of Excellence" },
                  { n: 12000, s: "+", label: "Vehicles Delivered" },
                  { n: 240, s: "+", label: "Corporate Clients" },
                  { n: 180, s: "+", label: "Certified Technicians" },
                  { n: 9, s: "", label: "Service Facilities" },
                  { n: 6, s: "", label: "Marque Partnerships" },
                ].map((s, i) => (
                  <Reveal key={s.label} delay={i * 100}>
                    <div>
                      <CountUp to={s.n} suffix={s.s} />
                      <div className="mt-4 hairline" />
                      <div className="mt-4 eyebrow-muted">{s.label}</div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== BRANDS ===================== */}
      <section id="brands" className="relative bg-charcoal">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 pt-32 md:pt-48 pb-16">
          <Reveal>
            <div className="eyebrow mb-6">The Marques — 02</div>
          </Reveal>
          <Reveal delay={150}>
            <h2 className="font-display text-5xl md:text-7xl text-warm-white max-w-4xl leading-[0.95]">
              A curated house of the world's most exceptional marques.
            </h2>
          </Reveal>
        </div>

        {[
          {
            name: "Mercedes-Benz",
            model: "G-Class · S-Class · Maybach",
            copy: "Engineering precision meets uncompromising luxury. Full sales, servicing and genuine parts under manufacturer standards.",
            img: brandMercedes,
            tint: "from-graphite to-charcoal",
          },
          {
            name: "Bentley",
            model: "Continental GT · Flying Spur · Bentayga",
            copy: "Handcrafted grand tourers built to be driven for generations. Bespoke commissions and factory-trained care.",
            img: brandBentley,
            tint: "from-obsidian to-charcoal",
          },
          {
            name: "Porsche",
            model: "911 · Panamera · Cayenne",
            copy: "Motorsport heritage refined for everyday distinction. Certified diagnostics and performance servicing.",
            img: brandPorsche,
            tint: "from-charcoal to-obsidian",
          },
        ].map((b, i) => (
          <div
            key={b.name}
            className={`relative min-h-0 md:min-h-[100svh] flex items-center bg-gradient-to-br ${b.tint} border-t border-hairline`}
          >
            <div className="mx-auto max-w-[1600px] w-full px-6 md:px-12 py-16 md:py-20 grid md:grid-cols-12 gap-12 items-center">
              <div className={`md:col-span-6 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <Reveal>
                  <div className="overflow-hidden">
                    <img
                      src={b.img}
                      alt={b.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-[40vh] sm:h-[50vh] md:h-[75vh] object-cover transition-transform duration-[2000ms] hover:scale-[1.03]"
                    />
                  </div>
                </Reveal>
              </div>
              <div className={`md:col-span-6 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <Reveal delay={200}>
                  <div className="eyebrow mb-6">Marque · 0{i + 1}</div>
                </Reveal>
                <Reveal delay={300}>
                  <h3 className="font-display text-4xl sm:text-6xl md:text-8xl text-warm-white leading-none">
                    {b.name}
                  </h3>
                </Reveal>
                <Reveal delay={450}>
                  <div className="mt-8 eyebrow-muted">{b.model}</div>
                </Reveal>
                <Reveal delay={550}>
                  <p className="mt-8 max-w-md text-bone/70 leading-relaxed font-light">{b.copy}</p>
                </Reveal>
                <Reveal delay={650}>
                  <a
                    href="#collection"
                    className="mt-10 inline-block link-underline eyebrow text-champagne"
                  >
                    Explore the Range →
                  </a>
                </Reveal>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ===================== FEATURED COLLECTION ===================== */}
      <section id="collection" className="bg-background">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 pt-20 md:pt-36 pb-12 md:pb-24">
          <div className="grid md:grid-cols-12 gap-8 items-end mb-12 md:mb-20">
            <div className="md:col-span-8">
              <Reveal>
                <div className="eyebrow mb-6">Featured Collection — 03</div>
              </Reveal>
              <Reveal delay={150}>
                <h2 className="font-display text-5xl md:text-7xl text-warm-white leading-[0.95]">
                  Vehicles selected with intent.
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-4">
              <Reveal delay={300}>
                <p className="text-bone/65 font-light leading-relaxed">
                  Every automobile in our collection is chosen, prepared and delivered by
                  specialists who understand that ownership begins the moment you decide to enquire.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        {[
          {
            img: brandBentley,
            name: "Bentley Continental GT",
            year: "2025",
            spec: [
              ["Powertrain", "4.0 V8 Twin-Turbo"],
              ["Output", "542 bhp · 770 Nm"],
              ["0–100 km/h", "4.0 seconds"],
              ["Delivery", "Available on request"],
            ],
          },
          {
            img: brandMercedes,
            name: "Mercedes-Benz G 63 AMG",
            year: "2025",
            spec: [
              ["Powertrain", "4.0 V8 Biturbo"],
              ["Output", "577 bhp · 850 Nm"],
              ["0–100 km/h", "4.5 seconds"],
              ["Delivery", "Immediate — Lagos"],
            ],
          },
        ].map((v, i) => (
          <div key={v.name} className={`border-t border-hairline ${i === 1 ? "bg-charcoal" : ""}`}>
            <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-16 md:py-24 grid md:grid-cols-12 gap-12 items-center">
              <Reveal className={`md:col-span-8 ${i === 1 ? "md:order-2" : ""}`}>
                <img
                  src={v.img}
                  alt={v.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/10] object-cover"
                />
              </Reveal>
              <div className={`md:col-span-4 ${i === 1 ? "md:order-1" : ""}`}>
                <Reveal delay={200}>
                  <div className="eyebrow-muted mb-4">{v.year} · New Arrival</div>
                </Reveal>
                <Reveal delay={300}>
                  <h3 className="font-display text-4xl md:text-5xl text-warm-white leading-tight">
                    {v.name}
                  </h3>
                </Reveal>
                <Reveal delay={450}>
                  <dl className="mt-10 space-y-4">
                    {v.spec.map(([k, val]) => (
                      <div key={k} className="flex justify-between border-b border-hairline pb-3">
                        <dt className="eyebrow-muted">{k}</dt>
                        <dd className="text-bone/85 text-sm">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
                <Reveal delay={600}>
                  <div className="mt-10 flex flex-col gap-3">
                    <a href="#consultation" className="btn-primary w-full">
                      Discover Vehicle
                    </a>
                    <a href="#consultation" className="btn-ghost w-full">
                      Request Viewing
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ===================== THE BRAS EXPERIENCE ===================== */}
      <section id="experience" className="relative bg-obsidian py-20 md:py-36 grain">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
            <div className="md:col-span-5 md:order-2">
              <Reveal>
                <img
                  src={experienceClient}
                  alt="Bras Motors client"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/5] object-cover"
                />
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <Reveal>
                <div className="eyebrow mb-6">The Bras Experience — 04</div>
              </Reveal>
              <Reveal delay={150}>
                <h2 className="font-display text-5xl md:text-7xl text-warm-white leading-[0.95]">
                  Beyond the transaction, a relationship measured in decades.
                </h2>
              </Reveal>
              <Reveal delay={350}>
                <div className="mt-8 md:mt-14 space-y-6 md:space-y-10 max-w-2xl">
                  <p className="text-bone/75 text-lg leading-relaxed font-light">
                    A Bras Motors client is never a buyer. They are welcomed into a discipline of
                    service that begins with a private consultation and continues long after the
                    keys are handed over — through certified maintenance, genuine parts, priority
                    workshop access and dedicated advisors who know their name.
                  </p>
                  <div className="hairline" />
                  <p className="text-bone/60 leading-relaxed font-light">
                    Fleet programmes for corporations. Bespoke acquisition for private principals.
                    Discreet handling of the details that matter most. The care we invest in each
                    vehicle is the reason our clients return, generation after generation.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== AFTER SALES ===================== */}
      <section id="service" className="bg-charcoal">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[40svh] md:min-h-[100svh]">
            <img
              src={aftersalesWorkshop}
              alt="Certified technician at work"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center py-16 px-6 md:py-24 md:px-16 lg:px-24">
            <div>
              <Reveal>
                <div className="eyebrow mb-6">After Sales — 05</div>
              </Reveal>
              <Reveal delay={150}>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-warm-white leading-[0.95]">
                  The care your vehicle deserves.
                </h2>
              </Reveal>
              <Reveal delay={300}>
                <p className="mt-6 md:mt-10 max-w-lg text-bone/70 leading-relaxed font-light">
                  Manufacturer-certified engineers. Diagnostic equipment calibrated to factory
                  tolerances. Genuine parts sourced directly from the marque. Every service is
                  documented, warrantied, and delivered with the discretion our clients expect.
                </p>
              </Reveal>

              <div className="mt-8 md:mt-14 space-y-6">
                {[
                  ["01", "Scheduled Maintenance", "Manufacturer-timed intervals"],
                  ["02", "Diagnostics & Repair", "Factory-calibrated equipment"],
                  ["03", "Genuine Parts", "Sourced direct from the marque"],
                  ["04", "Extended Warranty", "Coverage tailored to your ownership"],
                ].map(([n, t, d], i) => (
                  <Reveal key={n} delay={200 + i * 100}>
                    <div className="group flex items-baseline gap-6 border-b border-hairline pb-6 pt-1 cursor-pointer">
                      <span className="eyebrow-muted w-8">{n}</span>
                      <div className="flex-1">
                        <div className="font-display text-2xl text-warm-white group-hover:text-champagne transition-colors duration-500">
                          {t}
                        </div>
                        <div className="mt-1 text-sm text-bone/55 font-light">{d}</div>
                      </div>
                      <span className="text-champagne text-xl leading-none opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-500">
                        →
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={800}>
                <a
                  href="#consultation"
                  className="btn-primary mt-8 md:mt-14 w-full sm:w-auto text-center justify-center"
                >
                  Book a Service
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WHY BRAS ===================== */}
      <section className="bg-background py-20 md:py-36">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <Reveal>
            <div className="eyebrow mb-6">Why Bras — 06</div>
          </Reveal>
          <Reveal delay={150}>
            <h2 className="font-display text-4xl sm:text-6xl md:text-8xl text-warm-white max-w-5xl leading-[0.95]">
              Six principles.
              <br />
              <span className="italic text-champagne">One</span> standard.
            </h2>
          </Reveal>

          <div className="mt-12 md:mt-20 grid md:grid-cols-2 gap-x-16 gap-y-2 md:gap-y-4">
            {[
              ["Heritage", "Nearly four decades of trusted service across Nigeria."],
              ["Premium Service", "Standards drawn from the world's finest marques."],
              ["Manufacturer Standards", "Certified processes, tools and personnel."],
              ["Customer Trust", "Generations of clients who return by choice."],
              ["Expert Engineers", "Factory-trained technicians on every project."],
              ["Corporate Solutions", "Fleet programmes for Nigeria's leading enterprises."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 80}>
                <div className="group flex items-start justify-between gap-6 py-10 border-b border-hairline">
                  <div>
                    <div className="eyebrow-muted mb-3">0{i + 1}</div>
                    <h3 className="font-display text-4xl md:text-5xl text-warm-white group-hover:text-champagne transition-colors duration-700">
                      {t}
                    </h3>
                    <p className="mt-4 max-w-md text-bone/60 font-light leading-relaxed">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="bg-charcoal py-20 md:py-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <Reveal>
            <div className="eyebrow mb-6 text-center">In Their Words — 07</div>
          </Reveal>
          <div className="mt-12 md:mt-16 space-y-16 md:space-y-28">
            {[
              {
                q: "For over fifteen years, Bras Motors has been the custodian of every vehicle in our household. Their standard is simply not matched anywhere else in Nigeria.",
                n: "Adeola Okonkwo",
                t: "Chairman, Meridian Group",
              },
              {
                q: "We entrusted our executive fleet to Bras and they returned every promise. Discreet, precise, and always ahead of what we ask.",
                n: "Ibrahim Bello",
                t: "Managing Director, Kano Holdings",
              },
              {
                q: "The quiet confidence of walking into a Bras Motors showroom — you understand immediately that you are among people who take craft seriously.",
                n: "Chidinma Eze",
                t: "Long-standing Client since 2004",
              },
            ].map((t, i) => (
              <Reveal key={t.n} delay={i * 150}>
                <figure className="max-w-4xl mx-auto text-center">
                  <span className="font-display text-champagne text-7xl leading-none block mb-4">
                    “
                  </span>
                  <blockquote className="font-display text-2xl sm:text-3xl md:text-5xl text-warm-white leading-tight">
                    {t.q}
                  </blockquote>
                  <figcaption className="mt-12">
                    <div className="hairline w-24 mx-auto mb-6" />
                    <div className="text-warm-white text-sm tracking-wide">{t.n}</div>
                    <div className="mt-1 eyebrow-muted">{t.t}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== SHOWROOMS ===================== */}
      <section id="showrooms" className="relative">
        <div className="relative h-[50svh] sm:h-[80svh] min-h-[380px] sm:min-h-[560px] overflow-hidden">
          <img
            src={showroomExterior}
            alt="Bras Motors flagship at dusk"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-6 md:px-12 pb-12 sm:pb-20">
            <Reveal>
              <div className="eyebrow mb-6">Our Houses — 08</div>
            </Reveal>
            <Reveal delay={150}>
              <h2 className="font-display text-4xl sm:text-6xl md:text-8xl text-warm-white max-w-4xl leading-[0.95]">
                Nine addresses.
                <br />
                One standard of welcome.
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="bg-obsidian">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-16 md:py-24 grid md:grid-cols-3 gap-8">
            {[
              {
                city: "Lagos — Victoria Island",
                addr: "12 Adetokunbo Ademola, VI",
                hours: "Mon–Sat · 09:00 – 19:00",
              },
              {
                city: "Abuja — Central District",
                addr: "Plot 274, Ahmadu Bello Way",
                hours: "Mon–Sat · 09:00 – 18:00",
              },
              {
                city: "Port Harcourt",
                addr: "18 Aba Road, GRA Phase II",
                hours: "Mon–Sat · 09:00 – 18:00",
              },
            ].map((l, i) => (
              <Reveal key={l.city} delay={i * 120}>
                <div className="border-t border-hairline pt-8 pb-2 h-full flex flex-col">
                  <div className="eyebrow-muted mb-6">0{i + 1} · Showroom</div>
                  <h3 className="font-display text-3xl text-warm-white">{l.city}</h3>
                  <p className="mt-6 text-bone/70 font-light">{l.addr}</p>
                  <p className="mt-2 text-bone/45 text-sm font-light">{l.hours}</p>
                  <a
                    href="#consultation"
                    className="mt-10 link-underline eyebrow text-champagne self-start"
                  >
                    Book a Visit →
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CONSULTATION ===================== */}
      <section id="consultation" className="relative bg-background py-20 md:py-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-6">
              <Reveal>
                <div className="eyebrow mb-6">Consultation — 09</div>
              </Reveal>
              <Reveal delay={150}>
                <h2 className="font-display text-4xl sm:text-5xl md:text-7xl text-warm-white leading-[0.95]">
                  Experience automotive excellence.
                </h2>
              </Reveal>
              <Reveal delay={300}>
                <p className="mt-6 md:mt-10 max-w-md text-bone/65 font-light leading-relaxed">
                  Speak with a Bras Motors advisor. Every enquiry is handled personally, with the
                  discretion and precision that has defined us for nearly four decades.
                </p>
              </Reveal>
              <Reveal delay={450}>
                <div className="mt-14 space-y-6">
                  <div>
                    <div className="eyebrow-muted mb-2">Direct Line</div>
                    <div className="font-display text-2xl text-warm-white">+234 (0) 1 000 0000</div>
                  </div>
                  <div>
                    <div className="eyebrow-muted mb-2">Correspondence</div>
                    <div className="font-display text-2xl text-warm-white">
                      concierge@brasmotors.ng
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} className="md:col-span-6">
              <form className="space-y-6 md:space-y-8" onSubmit={(e) => e.preventDefault()}>
                {[
                  { label: "Full Name", type: "text", ph: "Your name" },
                  { label: "Email", type: "email", ph: "you@example.com" },
                  { label: "Telephone", type: "tel", ph: "+234" },
                  { label: "Vehicle of Interest", type: "text", ph: "Optional" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="eyebrow-muted block mb-3">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.ph}
                      className="w-full bg-transparent border-b border-hairline focus:border-champagne outline-none py-4 text-warm-white placeholder:text-bone/25 text-lg font-light transition-colors duration-500"
                    />
                  </div>
                ))}
                <div>
                  <label className="eyebrow-muted block mb-3">Message</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us how we can be of service"
                    className="w-full bg-transparent border-b border-hairline focus:border-champagne outline-none py-4 text-warm-white placeholder:text-bone/25 text-lg font-light resize-none transition-colors duration-500"
                  />
                </div>

                <div className="pt-6 flex flex-col sm:flex-row gap-4">
                  <button type="submit" className="btn-primary flex-1">
                    Book Consultation
                  </button>
                  <button type="button" className="btn-ghost flex-1">
                    Test Drive
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-obsidian border-t border-hairline">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-12 md:py-20">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <div className="font-display text-4xl text-warm-white">Bras Motors</div>
              <p className="mt-6 max-w-sm text-bone/55 font-light leading-relaxed">
                Nigeria's premier automotive company. Delivering luxury mobility, premium sales and
                world-class after-sales service since 1987.
              </p>
            </div>
            {[
              {
                t: "Collection",
                l: ["New Vehicles", "Certified Pre-Owned", "Fleet Solutions", "Bespoke Orders"],
              },
              {
                t: "Service",
                l: ["Book Service", "Genuine Parts", "Warranty", "Roadside Assistance"],
              },
              {
                t: "Company",
                l: ["Our Story", "Showrooms", "Press", "Careers"],
              },
            ].map((c) => (
              <div key={c.t} className="md:col-span-2 lg:col-span-2">
                <div className="eyebrow-muted mb-6">{c.t}</div>
                <ul className="space-y-3">
                  {c.l.map((it) => (
                    <li key={it}>
                      <a
                        href="#"
                        className="text-bone/70 hover:text-champagne text-sm transition-colors duration-500 font-light"
                      >
                        {it}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 md:mt-20 pt-8 md:pt-10 border-t border-hairline flex flex-col md:flex-row justify-between gap-6 text-xs text-bone/40 font-light tracking-wide">
            <div>
              © {new Date().getFullYear()} Bras Motors Nigeria Limited. All rights reserved.
            </div>
            <div className="flex gap-8">
              <a href="#" className="link-underline">
                Privacy
              </a>
              <a href="#" className="link-underline">
                Terms
              </a>
              <a href="#" className="link-underline">
                Legal Notice
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
