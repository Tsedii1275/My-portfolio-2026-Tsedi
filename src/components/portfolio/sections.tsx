import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown, Download, Github, ExternalLink, X, Mail, Phone, Plus, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Reveal, SplitText, Magnetic, ThemeToggle } from "./fx";
import { SkillIcon } from "./skill-icons";
import { profile, nav, uiux, graphic, webdev, experience, skills, type GraphicWork, type Work, type WorkGalleryItem } from "./data";

const ease = [0.16, 1, 0.3, 1] as const;

function SectionLabel({ n, children }: { n: string; children: string }) {
  return (
    <div className="mb-10 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
      <span className="text-highlight">{n}</span><span className="h-px w-12 bg-border" />{children}
    </div>
  );
}

/* ---------------- Nav ---------------- */
export function Nav() {
  const [active, setActive] = useState("Home");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.getAttribute("data-section")!)), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("[data-section]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.8, duration: 0.8, ease }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-3">
      <nav aria-label="Main" className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-border bg-background/70 p-1.5 backdrop-blur-xl md:flex-nowrap md:rounded-full">
        <a href="#home" aria-label="Tseday Teka — Home"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 font-display text-xs font-bold tracking-tight text-foreground transition-colors hover:text-highlight md:mr-1 md:text-sm">
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          <span>Tseday <span className="font-serif font-normal italic text-highlight">Teka</span></span>
        </a>
        <div className="flex flex-wrap items-center justify-center gap-0.5 sm:flex-nowrap sm:gap-1">
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="relative rounded-full px-2.5 py-2 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground sm:px-3.5 sm:text-sm"
              aria-current={active === item ? "true" : undefined}>
              {active === item && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-secondary" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              <span className={`relative ${active === item ? "text-foreground" : ""}`}>{item}</span>
            </a>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </motion.header>
  );
}

/* ---------------- Hero ---------------- */
function Particles() {
  const [dots, setDots] = useState<{ x: number; y: number; d: number; s: number }[]>([]);
  useEffect(() => setDots(Array.from({ length: 28 }, () => ({ x: Math.random() * 100, y: Math.random() * 100, d: 6 + Math.random() * 10, s: 1 + Math.random() * 2.5 }))), []);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {dots.map((p, i) => (
        <motion.span key={i} className="absolute rounded-full bg-primary/60" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s }}
          animate={{ y: [0, -40, 0], opacity: [0.1, 0.8, 0.1] }} transition={{ duration: p.d, repeat: Infinity, delay: i * 0.2 }} />
      ))}
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yL = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const yR = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section id="home" data-section="Home" ref={ref} className="relative flex min-h-[100svh] flex-col justify-between gap-4 overflow-hidden px-5 pb-8 pt-28 md:gap-6 md:px-12 md:pt-24">
      <Particles />
      <motion.div style={{ opacity: fade }} className="relative flex items-start justify-between gap-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="flex items-center gap-2 rounded-full border border-border bg-background/40 px-3 py-1.5 backdrop-blur">
          <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-primary" /><span className="relative size-2 rounded-full bg-primary" /></span>
          Available for work
        </motion.div>
        <span className="hidden text-right md:block">Addis Ababa, Ethiopia<br />© 2026</span>
      </motion.div>

      <div className="relative my-2 md:my-0">
        <div className="mb-6 text-center md:mb-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.65, duration: 1.1, ease }}
            className="text-outline select-none whitespace-nowrap font-serif text-[13vw] italic leading-none opacity-55 sm:text-[11.5vw] md:text-[9.5vw]"
          >
            Tseday Teka
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.9, ease }}
            className="mx-auto mt-5 max-w-2xl text-xs uppercase leading-relaxed tracking-[0.25em] text-muted-foreground md:mt-7"
          >
            I build digital experiences through thoughtful design, clean code, and creative problem-solving.
          </motion.p>
        </div>
        <h1
          aria-label="Full-Stack Developer Creative Designer"
          className="font-display font-extrabold uppercase leading-[0.86] tracking-tighter text-highlight"
        >
          <motion.span style={{ x: yL }} className="block text-[9.5vw] sm:text-[7.8vw] md:text-[5vw]">
            <SplitText text="Full-Stack" delay={1.8} immediate />
          </motion.span>
          <motion.span style={{ x: yR }} className="mt-1 flex flex-wrap items-baseline justify-end gap-x-3 text-[9.5vw] sm:text-[7.8vw] md:mt-2 md:gap-x-5 md:text-[5vw]">
            <SplitText text="Developer" delay={1.95} immediate className="text-outline-highlight" />
          </motion.span>
          <motion.span style={{ x: yL }} className="mt-1 flex flex-wrap items-baseline gap-x-3 text-[9vw] sm:text-[7.4vw] md:mt-2 md:gap-x-5 md:pl-[5vw] md:text-[4.8vw]">
            <SplitText text="Creative" delay={2.1} immediate className="text-outline-highlight" />
            <SplitText text="Designer" delay={2.2} immediate />
          </motion.span>
        </h1>
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 1, ease }}
        className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="flex flex-wrap gap-3">
          <Magnetic><a href="#works" className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_var(--glow)]">Explore My Work <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></a></Magnetic>
          <Magnetic><a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold transition-colors hover:border-primary hover:text-highlight">Let's Talk <ArrowUpRight className="size-4" /></a></Magnetic>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground md:flex-col md:items-end">
          {profile.socials.map((s) => (
            <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 transition-colors hover:text-highlight">{s.label}<ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a></li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

/* ---------------- Marquee ---------------- */
export function Marquee() {
  const words = ["UI/UX Design", "Frontend Development", "Graphic Design", "Design Systems", "Process Automation", "Branding"];
  return (
    <div className="overflow-hidden border-y border-border bg-primary py-5 text-primary-foreground" aria-hidden>
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-3xl font-bold uppercase md:text-5xl">
        {[...words, ...words].map((w, i) => <span key={i} className="flex items-center gap-10">{w}<span className="font-serif font-normal">✦</span></span>)}
      </div>
    </div>
  );
}

/* ---------------- About ---------------- */
export function About() {
  const cvHref = profile.cvUrl || `mailto:${profile.email}?subject=CV%20request`;
  return (
    <section id="about" data-section="About" className="px-5 py-28 md:px-12 md:py-40">
      <SectionLabel n="01">About</SectionLabel>
      <div className="grid gap-14 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Reveal className="space-y-6">
          <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl">
            I'm a Full-Stack Developer and UI/UX Designer passionate about building{" "}
            <span className="font-serif font-normal italic text-highlight">user-friendly, functional, and impactful digital experiences.</span>
          </h2>
          <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              I work with React, JavaScript, Java, Spring Boot, MySQL, and Figma, combining technical skills with creative problem-solving to turn ideas into practical solutions.
            </p>
            <p>
              I'm continuously learning, exploring AI development, and growing as a developer while building meaningful digital products.
            </p>
            <p className="pb-4 font-medium text-foreground md:pb-6">
              Always open to learning, collaboration, and new opportunities.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="md:pt-4">
          <div className="group relative mb-8 aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-card" data-cursor>
            <img
              src="/tseday-teka.jpg"
              alt="Tseday Teka — Full-Stack Developer & Creative Designer"
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(circle at 50% 25%, transparent 55%, color-mix(in oklab, var(--background) 35%, transparent) 100%)" }}
            />
          </div>
        </Reveal>
      </div>
      <div className="mt-20 grid gap-10 text-muted-foreground md:mt-24 md:grid-cols-3">
        {[
          ["Background", "I studied Computer Science at Addis Ababa University and have worked across full-stack and frontend development, UI/UX design, graphic design and process automation."],
          ["Approach", "I start with people and problems, map the process, then shape it into interfaces and code that are clear, scalable and pleasant to use."],
          ["Purpose", "I care about building meaningful digital products — tools that make work simpler and experiences that people remember."],
        ].map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.1}>
            <h3 className="mb-3 font-display text-lg font-semibold text-foreground"><span className="mr-2 text-highlight">0{i + 1}</span>{t}</h3>
            <p className="leading-relaxed">{d}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14">
        <Magnetic><a href={cvHref} {...(profile.cvUrl ? { download: "Tseday_Teka_latest_CV.pdf" } : {})} className="inline-flex items-center gap-3 rounded-full border border-primary px-6 py-3.5 text-sm font-semibold text-highlight transition-colors hover:bg-primary hover:text-primary-foreground"><Download className="size-4" /> Download CV</a></Magnetic>
      </Reveal>
    </section>
  );
}

/* ---------------- Works ---------------- */
function MockScreen({ hue, variant }: { hue: number; variant: number }) {
  const c = `oklch(0.85 0.18 ${hue})`;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: `radial-gradient(circle at 80% 10%, oklch(0.5 0.15 ${hue} / 0.5), transparent 55%), oklch(0.16 0.01 ${hue})` }}>
      <div className="absolute inset-x-[8%] top-[12%] bottom-[-10%] rounded-t-xl border border-foreground/10 bg-background/80 p-4 shadow-2xl">
        <div className="mb-4 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-foreground/20" />)}</div>
        <div className="grid h-full grid-cols-[22%_1fr] gap-3">
          <div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-2 rounded bg-foreground/10" style={i === variant % 6 ? { background: c } : {}} />)}</div>
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-md border border-foreground/10 bg-foreground/5" />)}</div>
            <div className="flex h-24 items-end gap-1.5 rounded-md border border-foreground/10 p-2">
              {Array.from({ length: 12 }).map((_, i) => <div key={i} className="flex-1 rounded-sm" style={{ height: `${25 + ((i * 37 + variant * 13) % 70)}%`, background: i % 3 === 0 ? c : "color-mix(in oklab, var(--foreground) 15%, transparent)" }} />)}
            </div>
            <div className="space-y-1.5">{[90, 70, 80].map((w, i) => <div key={i} className="h-2 rounded bg-foreground/10" style={{ width: `${w}%` }} />)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UIUXCase({ w, i, onOpen }: { w: Work; i: number; onOpen: () => void }) {
  return (
    <Reveal delay={(i % 2) * 0.1} className={i % 2 ? "md:mt-32" : ""}>
      <button onClick={onOpen} className="group block w-full text-left" aria-label={`Open ${w.title}`}>
        <motion.div layoutId={`case-${i}`} className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-border ${w.coverFit === "contain" ? "bg-white" : "bg-card"}`}>
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105">
            {w.cover ? <img src={w.cover} alt={w.title} loading="lazy" decoding="async" className={`size-full ${w.coverFit === "contain" ? "object-contain" : "object-cover"} ${w.coverAlign === "top" ? "object-top" : ""}`} /> : <MockScreen hue={w.hue} variant={i} />}
          </div>
          <div className="absolute right-4 top-4 grid size-12 scale-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:scale-100"><ArrowUpRight className="size-5" /></div>
        </motion.div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.2em] text-highlight">{w.category}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold md:text-3xl">{w.title}</h3>
          </div>
          <span className="shrink-0 text-sm text-muted-foreground">{w.year}</span>
        </div>
      </button>
    </Reveal>
  );
}

function ProjectGalleryGrid({
  title,
  heading,
  cols,
  items,
}: {
  title: string;
  heading: string;
  cols: 2 | 3;
  items: WorkGalleryItem[];
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-12">
      <p className="mb-5 text-xs uppercase tracking-[0.25em] text-highlight">{heading}</p>
      <div className={`grid items-start gap-5 ${cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 sm:grid-cols-3"}`}>
        {items.map((item) => (
          <figure
            key={item.src}
            data-cursor
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-2 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:z-10 hover:scale-[1.06] hover:border-primary/60 hover:shadow-[0_20px_50px_var(--glow)]"
          >
            <div className="overflow-hidden rounded-xl">
              <img
                src={item.src}
                alt={`${title} — ${item.label}`}
                loading="lazy"
                className="h-auto w-full object-contain transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="px-2 pb-1 pt-2.5 text-center text-xs font-medium text-muted-foreground transition-colors group-hover:text-highlight">
              {item.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </motion.div>
  );
}

export function Works() {
  const [open, setOpen] = useState<number | null>(null);
  const [openGraphic, setOpenGraphic] = useState<number | null>(null);
  const [tab, setTab] = useState(0);
  const tabs = ["UI/UX Design", "Graphic Design", "Website Development"];
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setOpenGraphic(null);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const selectedGraphic: GraphicWork | null = openGraphic !== null ? (graphic[openGraphic] ?? null) : null;
  return (
    <section id="works" data-section="Works" className="px-5 py-28 md:px-12 md:py-40">
      <SectionLabel n="02">Selected Works</SectionLabel>
      <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <h2 className="font-display text-[14vw] font-extrabold uppercase leading-[0.85] tracking-tighter text-highlight md:text-[9vw]">
          <SplitText text="Selected" /><br /><span className="font-serif font-normal normal-case italic text-highlight">works</span>
        </h2>
        <div
          role="tablist"
          aria-label="Work categories"
          className="flex max-w-full shrink-0 flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 sm:gap-2 lg:pb-0"
        >
          {tabs.map((t, i) => (
            <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
              className={`relative shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${tab === i ? "border-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
              {tab === i && <motion.span layoutId="work-tab" className="absolute inset-0 rounded-full bg-primary" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease }}>
          {tab === 0 && (
            <>
              <p className="mb-12 max-w-2xl text-muted-foreground">Web applications, dashboards, ERP platforms, wireframes, prototypes and design systems — user-centered solutions from research to polished interface.</p>
              <div className="grid gap-12 md:grid-cols-2 md:gap-10">{uiux.map((w, i) => <UIUXCase key={i} w={w} i={i} onOpen={() => setOpen(i)} />)}</div>
            </>
          )}
          {tab === 1 && <Graphic onOpen={(i) => setOpenGraphic(i)} />}
          {tab === 2 && <WebDev />}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {open !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] overflow-y-auto bg-background/90 p-4 backdrop-blur-xl md:p-10" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={uiux[open]!.title}>
            <div className="mx-auto max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-highlight">{uiux[open]!.category} · {uiux[open]!.year}</p>
                <button onClick={() => setOpen(null)} aria-label="Close" className="grid size-11 place-items-center rounded-full border border-border hover:border-primary hover:text-highlight"><X className="size-5" /></button>
              </div>
              <motion.div layoutId={`case-${open}`} className={`relative aspect-video overflow-hidden rounded-2xl border border-border ${uiux[open]!.coverFit === "contain" ? "bg-white" : "bg-card"}`}>
                {uiux[open]!.cover ? (
                  <img
                    src={uiux[open]!.cover}
                    alt={uiux[open]!.title}
                    className={`size-full ${uiux[open]!.coverFit === "contain" ? "object-contain" : "object-cover"} ${uiux[open]!.coverAlign === "top" ? "object-top" : ""}`}
                  />
                ) : (
                  <MockScreen hue={uiux[open]!.hue} variant={open} />
                )}
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr]">
                <div><h3 className="font-display text-4xl font-bold md:text-5xl">{uiux[open]!.title}</h3><p className="mt-4 text-lg text-muted-foreground">{uiux[open]!.description}</p></div>
                <div className="flex flex-wrap content-start gap-2">{uiux[open]!.tags.map((t) => <span key={t} className="rounded-full border border-border px-3 py-1 text-sm">{t}</span>)}</div>
              </motion.div>
              {uiux[open]!.gallery && uiux[open]!.gallery.length > 0 && (
                <ProjectGalleryGrid
                  title={uiux[open]!.title}
                  heading="App Screens"
                  cols={uiux[open]!.galleryCols ?? 3}
                  items={uiux[open]!.gallery!}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedGraphic && openGraphic !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] overflow-y-auto bg-background/90 p-4 backdrop-blur-xl md:p-10"
            onClick={() => setOpenGraphic(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedGraphic.title}
          >
            <div className="mx-auto max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-highlight">
                  {selectedGraphic.kind}
                  {selectedGraphic.year ? ` · ${selectedGraphic.year}` : ""}
                </p>
                <button
                  onClick={() => setOpenGraphic(null)}
                  aria-label="Close"
                  className="grid size-11 place-items-center rounded-full border border-border hover:border-primary hover:text-highlight"
                >
                  <X className="size-5" />
                </button>
              </div>

              {selectedGraphic.gallery && selectedGraphic.gallery.length > 0 ? (
                <>
                  <motion.div
                    layoutId={`graphic-${openGraphic}`}
                    className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-card"
                    style={selectedGraphic.backdrop ? { backgroundColor: selectedGraphic.backdrop } : {}}
                  >
                    <img
                      src={selectedGraphic.image}
                      alt={selectedGraphic.title}
                      className={`size-full ${selectedGraphic.fit === "contain" ? "object-contain" : "object-cover"} ${selectedGraphic.align === "top" ? "object-top" : ""}`}
                    />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr]">
                    <div>
                      <h3 className="font-display text-4xl font-bold md:text-5xl">{selectedGraphic.title}</h3>
                      {selectedGraphic.description && <p className="mt-4 text-lg text-muted-foreground">{selectedGraphic.description}</p>}
                    </div>
                    {selectedGraphic.tags && (
                      <div className="flex flex-wrap content-start gap-2">
                        {selectedGraphic.tags.map((t) => (
                          <span key={t} className="rounded-full border border-border px-3 py-1 text-sm">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                  <ProjectGalleryGrid
                    title={selectedGraphic.title}
                    heading="Brand Guidelines Pages"
                    cols={selectedGraphic.galleryCols ?? 2}
                    items={selectedGraphic.gallery}
                  />
                </>
              ) : (
                <div className="flex flex-col items-center">
                  <motion.div layoutId={`graphic-${openGraphic}`} className="overflow-hidden rounded-2xl border border-border bg-card p-2">
                    <img
                      src={selectedGraphic.image}
                      alt={selectedGraphic.title}
                      className="max-h-[76vh] w-auto max-w-full rounded-xl object-contain"
                    />
                  </motion.div>
                  <h3 className="mt-6 text-center font-display text-3xl font-bold md:text-4xl">{selectedGraphic.title}</h3>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Graphic({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <>
      <p className="mb-12 max-w-2xl text-muted-foreground">Branding and visual identity, marketing materials, social media graphics, presentation design and expressive visual compositions.</p>
      <div className="grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[260px] md:grid-cols-4">
        {graphic.map((g, i) => (
          <motion.figure key={g.title} initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.8, ease }}
            className={`group relative overflow-hidden rounded-2xl border border-border bg-card ${g.span}`} data-cursor>
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`Open ${g.title}`}
              className="relative block size-full text-left"
              style={g.backdrop ? { backgroundColor: g.backdrop } : {}}
            >
              <motion.div
                layoutId={`graphic-${i}`}
                className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
              >
                <img
                  src={g.image}
                  alt={g.title}
                  loading="lazy"
                  className={`size-full ${g.fit === "contain" ? "object-contain p-4" : "object-cover"} ${g.align === "top" ? "object-top" : ""}`}
                />
              </motion.div>
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-background/95 via-background/65 to-transparent px-5 pb-4 pt-12 transition-opacity duration-500">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-highlight">{g.kind}</p>
                  <p className="truncate font-display text-lg font-semibold md:text-xl">{g.title}</p>
                </div>
                <Plus className="size-5 shrink-0 transition-transform duration-500 group-hover:rotate-90" />
              </figcaption>
            </button>
          </motion.figure>
        ))}
      </div>
    </>
  );
}

function WebDev() {
  return (
    <>
      <p className="mb-12 max-w-2xl text-muted-foreground">Responsive websites, web applications, frontend implementations and full-stack builds.</p>
      <ul className="border-t border-border">
        {webdev.map((p, i) => (
          <motion.li key={p.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.8, ease }}
            className="group grid gap-6 border-b border-border py-8 md:grid-cols-[80px_minmax(0,1fr)_320px] md:items-center">
            <span className="font-display text-sm text-muted-foreground">/0{i + 1}</span>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.2em] text-highlight">{p.type}</p>
              <h3 className="mt-1 font-display text-3xl font-bold transition-transform duration-500 group-hover:translate-x-3 md:text-5xl">{p.title}</h3>
              <p className="mt-3 max-w-lg text-muted-foreground">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="rounded-full bg-secondary px-3 py-1 text-xs">{s}</span>)}</div>
              <div className="mt-5 flex gap-5 text-sm">
                <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-highlight">
                  <ExternalLink className="size-4" />Live demo
                </a>
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-highlight">
                    <Github className="size-4" />Repository
                  </a>
                )}
              </div>
            </div>
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${p.title}`}
              className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-card transition-all duration-700 md:group-hover:-rotate-2 md:group-hover:scale-105"
            >
              {p.cover ? (
                <img src={p.cover} alt={p.title} loading="lazy" className="size-full object-cover object-top" />
              ) : (
                <MockScreen hue={p.hue} variant={i + 3} />
              )}
            </a>
          </motion.li>
        ))}
      </ul>
    </>
  );
}

/* ---------------- Experience ---------------- */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [open, setOpen] = useState(0);
  return (
    <section id="experience" data-section="Experience" className="px-5 py-28 md:px-12 md:py-40">
      <SectionLabel n="03">Experience</SectionLabel>
      <h2 className="mb-16 font-display text-5xl font-extrabold uppercase tracking-tighter md:text-8xl">Where I've <span className="font-serif font-normal normal-case italic text-highlight">worked</span></h2>
      <div ref={ref} className="relative pl-8 md:pl-16">
        <div className="absolute bottom-0 left-2 top-0 w-px bg-border md:left-6" />
        <motion.div style={{ height: h }} className="absolute left-2 top-0 w-px bg-primary shadow-[0_0_12px_var(--glow)] md:left-6" />
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={0.05}>
            <div className="relative border-b border-border">
              <span className={`absolute -left-[30px] top-9 size-3 rounded-full border-2 transition-colors md:-left-[46px] ${open === i ? "border-primary bg-primary" : "border-muted-foreground bg-background"}`} />
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-7 text-left md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_160px_auto]">
                <span className="font-display text-2xl font-bold transition-colors hover:text-highlight md:text-4xl">{e.company}</span>
                <span className="col-span-2 row-start-2 text-muted-foreground md:col-span-1 md:row-start-auto">{e.role}</span>
                <span className="hidden text-sm text-muted-foreground md:block">{e.period}</span>
                <Plus className={`size-6 transition-transform duration-500 ${open === i ? "rotate-45 text-highlight" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                    <p className="mb-3 text-sm text-highlight md:hidden">{e.period}</p>
                    <ul className="grid gap-3 pb-8 md:grid-cols-2">
                      {e.points.map((p) => <li key={p} className="flex gap-3 text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />{p}</li>)}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Skills ---------------- */
export function Skills() {
  const [active, setActive] = useState(0);
  return (
    <section id="skills" data-section="Skills" className="px-5 py-28 md:px-12 md:py-40">
      <SectionLabel n="04">Skills</SectionLabel>
      <h2 className="sr-only">Technical Skills &amp; Tools</h2>
      <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <ul className="space-y-1">
          {skills.map((s, i) => (
            <li key={s.group}>
              <button onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                className={`group flex w-full items-baseline gap-4 py-2 text-left font-display text-3xl font-bold uppercase tracking-tight transition-colors md:text-5xl ${active === i ? "text-foreground" : "text-outline hover:text-foreground"}`}>
                <span className={`font-sans text-xs font-normal ${active === i ? "text-highlight" : "text-muted-foreground"}`}>0{i + 1}</span>{s.group}
              </button>
            </li>
          ))}
        </ul>
        <div className="relative min-h-[320px] rounded-3xl border border-border bg-card/50 p-8 md:p-12">
          <div aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full bg-glow opacity-40 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.div key={active} className="relative">
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mb-8 text-xs uppercase tracking-[0.3em] text-highlight">{skills[active]!.group} · {skills[active]!.items.length} tools</motion.p>
              <div className="flex flex-wrap gap-3">
                {skills[active]!.items.map((it, j) => (
                  <motion.span key={it} initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: j * 0.05, duration: 0.5, ease }} whileHover={{ scale: 1.08, rotate: j % 2 ? 2 : -2 }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background px-5 py-2.5 text-base transition-colors hover:border-primary hover:text-highlight md:text-lg">
                    <SkillIcon name={it} />
                    <span>{it}</span>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Education ---------------- */
export function Education() {
  return (
    <section className="px-5 pb-28 md:px-12">
      <SectionLabel n="05">Education</SectionLabel>
      <h2 className="sr-only">Education</h2>
      <Reveal>
        <div className="grid gap-6 border-y border-border py-10 md:grid-cols-[1fr_2fr_auto] md:items-center">
          <span className="text-muted-foreground">2022 — 2025</span>
          <div><h3 className="font-display text-3xl font-bold md:text-4xl">Addis Ababa University</h3><p className="mt-1 text-muted-foreground">Bachelor of Science in Computer Science</p></div>
          <span className="font-serif text-2xl italic text-highlight">B.Sc.</span>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const phoneHref = `tel:${profile.phone.replace(/\s+/g, "")}`;
  const mailtoFallback = `mailto:${profile.email}?subject=${encodeURIComponent(`Project inquiry from ${form.name || "Portfolio"}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;

  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => setShowSuccess(false), 4500);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setErrorMessage("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const body = new FormData();
      body.append("access_key", profile.web3formsAccessKey);
      body.append("name", form.name);
      body.append("email", form.email);
      body.append("message", form.message);
      body.append("subject", `Portfolio inquiry from ${form.name}`);
      body.append("from_name", "Tseday Teka Portfolio");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body,
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      const ok = response.ok && data?.success === true;

      if (!ok) {
        setStatus("error");
        setErrorMessage(data?.message || "Could not deliver right now. You can send directly via your email app below.");
        return;
      }

      setStatus("idle");
      setShowSuccess(true);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
      if (error instanceof DOMException && error.name === "AbortError") {
        setErrorMessage("Request timed out. You can email me directly below.");
      } else {
        setErrorMessage("Network error while sending. You can email me directly below.");
      }
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const field = "w-full border-b border-border bg-transparent py-4 text-lg outline-hidden transition-colors placeholder:text-muted-foreground focus:border-primary";
  return (
    <section id="contact" data-section="Contact" className="relative overflow-hidden px-5 pb-10 pt-28 md:px-12 md:pt-40">
      {showSuccess && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25, ease }}
          className="fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-primary/50 bg-card/95 p-4 text-card-foreground shadow-[0_20px_60px_var(--glow)] backdrop-blur-xl"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-highlight" />
          <div className="space-y-0.5 pr-2">
            <p className="font-display text-sm font-bold text-foreground">Message sent!</p>
            <p className="text-xs text-muted-foreground">Thanks for reaching out — I'll get back to you soon.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowSuccess(false)}
            aria-label="Dismiss notification"
            className="ml-auto rounded-full p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </motion.div>
      )}
      <div aria-hidden className="absolute left-1/2 top-1/3 -z-10 size-[600px] -translate-x-1/2 rounded-full bg-glow opacity-30 blur-[140px]" />
      <SectionLabel n="06">Contact</SectionLabel>
      <h2 className="font-display text-5xl font-extrabold leading-[0.9] tracking-tighter md:text-[7.5vw]">
        Have a project in mind? <span className="font-serif font-normal italic text-highlight">Let's create something meaningful.</span>
      </h2>
      <div className="mt-16 grid gap-16 md:grid-cols-2">
        <div className="space-y-10">
          <Magnetic strength={0.25}>
            <a href={`mailto:${profile.email}`} className="grid size-44 place-items-center rounded-full bg-primary text-center font-display text-lg font-bold text-primary-foreground shadow-[0_0_80px_var(--glow)] transition-transform hover:scale-105 md:size-52">
              <span>Let's Work<br />Together<ArrowUpRight className="mx-auto mt-2 size-6" /></span>
            </a>
          </Magnetic>
          <div className="space-y-4">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 font-display text-xl hover:text-highlight md:text-3xl"><Mail className="size-6 shrink-0 text-highlight" />{profile.email}</a>
            <a href={phoneHref} className="flex items-center gap-3 font-display text-xl hover:text-highlight md:text-2xl"><Phone className="size-6 shrink-0 text-highlight" />{profile.phone}</a>
          </div>
          <ul className="flex flex-wrap gap-3">
            {profile.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-primary hover:text-highlight">{s.label}<ArrowUpRight className="size-3.5" /></a></li>)}
          </ul>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block"><span className="sr-only">Your name</span><input name="name" type="text" required className={field} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label className="block"><span className="sr-only">Your email</span><input name="email" required type="email" className={field} placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label className="block"><span className="sr-only">Your message</span><textarea name="message" required rows={4} className={`${field} resize-none`} placeholder="Tell me about your project" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary px-7 py-4 font-semibold text-highlight transition-colors hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"} <Send className="size-4" />
          </button>
          {status === "error" && errorMessage && (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 flex items-start gap-3 rounded-2xl border border-destructive/50 bg-destructive/10 p-4 text-sm text-foreground"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
              <div className="space-y-1.5">
                <p>{errorMessage}</p>
                <a href={mailtoFallback} className="inline-flex items-center gap-1 font-medium text-highlight underline underline-offset-4">
                  Open in email app instead <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
      <footer className="mt-28 flex flex-col justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
        <span>© 2026 Tseday Teka. Designed & built with care.</span>
        <div className="flex flex-wrap items-center gap-5">
          {profile.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-highlight">{s.label}</a>)}
          <a href={`mailto:${profile.email}`} className="hover:text-highlight">Email</a>
          <a href={phoneHref} className="hover:text-highlight">{profile.phone}</a>
          <a href="#home" className="hover:text-highlight">Back to top ↑</a>
        </div>
      </footer>
    </section>
  );
}
