import { Sun, Moon } from "lucide-react";
import { motion, useMotionValue, useSpring, AnimatePresence, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

export function SplitText({
  text,
  className = "",
  delay = 0,
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const show = immediate || inView;

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={show ? { y: 0 } : { y: "110%" }}
            transition={{ duration: 0.9, delay: delay + i * 0.035, ease: [0.16, 1, 0.3, 1] }}
          >
            {c === " " ? "\u00A0" : c}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  return (
    <motion.div ref={ref} style={{ x, y }} className="inline-block"
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 300, damping: 28 }), sy = useSpring(y, { stiffness: 300, damping: 28 });
  const [big, setBig] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    document.body.classList.add("cursor-none-fine");
    const m = (e: MouseEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      setBig(!!(e.target as HTMLElement).closest("a,button,[data-cursor]"));
    };
    window.addEventListener("mousemove", m);
    return () => { window.removeEventListener("mousemove", m); document.body.classList.remove("cursor-none-fine"); };
  }, [x, y]);
  if (!on) return null;
  return (
    <>
      <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[100] -ml-1 -mt-1 size-2 rounded-full bg-primary dark:bg-foreground" />
      <motion.div aria-hidden style={{ x: sx, y: sy }} animate={{ scale: big ? 2.4 : 1, opacity: big ? 0.95 : 0.7 }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-5 -mt-5 size-10 rounded-full border border-primary dark:border-foreground/90 mix-blend-difference" />
    </>
  );
}

export function Preloader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setN((v) => { if (v >= 100) { clearInterval(t); setTimeout(() => setDone(true), 300); return 100; } return v + 4; }), 40);
    return () => clearInterval(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-background p-8 md:p-12">
          <span className="font-display text-sm uppercase tracking-[0.3em] text-muted-foreground">Tseday Teka</span>
          <div className="flex items-end justify-between">
            <span className="font-serif text-3xl italic text-muted-foreground md:text-5xl">design · code · craft</span>
            <span className="font-display text-7xl font-bold text-highlight tabular-nums md:text-[10rem] leading-none">{n}</span>
          </div>
          <div className="absolute bottom-0 left-0 h-1 bg-primary" style={{ width: `${n}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    const el = document.documentElement;
    el.classList.add("theme-transition");
    el.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
    setTimeout(() => el.classList.remove("theme-transition"), 500);
  };
  return (
    <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative ml-1 grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-border text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={dark ? "m" : "s"} initial={{ y: 16, rotate: -90, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} exit={{ y: -16, rotate: 90, opacity: 0 }} transition={{ duration: 0.3 }}>
          {dark ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/** Cute companion that smoothly trails the mouse cursor on desktop and stays hidden on touch devices. */
export function Companion() {
  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const x = useSpring(rawX, { stiffness: 110, damping: 18, mass: 0.7 });
  const y = useSpring(rawY, { stiffness: 110, damping: 18, mass: 0.7 });
  const tilt = useSpring(0, { stiffness: 170, damping: 16 });

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [moving, setMoving] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [quirk, setQuirk] = useState<0 | 1 | 2>(0);
  const [hopCount, setHopCount] = useState(0);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncCapabilities = () => {
      setEnabled(pointerQuery.matches);
      setReducedMotion(motionQuery.matches);
    };
    syncCapabilities();

    pointerQuery.addEventListener("change", syncCapabilities);
    motionQuery.addEventListener("change", syncCapabilities);
    return () => {
      pointerQuery.removeEventListener("change", syncCapabilities);
      motionQuery.removeEventListener("change", syncCapabilities);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let lastX = 0;
    let lastY = 0;
    let hasLast = false;
    let stopTimer: ReturnType<typeof setTimeout> | undefined;

    const handleMove = (e: MouseEvent) => {
      const offsetX = 22;
      const offsetY = 22;
      const maxX = Math.max(8, window.innerWidth - 48);
      const maxY = Math.max(8, window.innerHeight - 54);
      const targetX = Math.min(maxX, Math.max(8, e.clientX + offsetX));
      const targetY = Math.min(maxY, Math.max(8, e.clientY + offsetY));

      rawX.set(targetX);
      rawY.set(targetY);
      setVisible(true);

      if (hasLast) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        const dist = Math.hypot(dx, dy);

        if (!reducedMotion) {
          tilt.set(Math.max(-14, Math.min(14, dx * 0.45)));
          if (dist > 1.5) {
            setMoving(true);
            setQuirk(0);
          }
        }
      }
      lastX = e.clientX;
      lastY = e.clientY;
      hasLast = true;

      if (stopTimer) clearTimeout(stopTimer);
      stopTimer = setTimeout(() => {
        setMoving(false);
        tilt.set(0);
      }, 140);
    };

    const handleLeave = () => setVisible(false);
    const handleClick = () => {
      if (!reducedMotion) setHopCount((c) => c + 1);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousedown", handleClick, { passive: true });

    return () => {
      if (stopTimer) clearTimeout(stopTimer);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mousedown", handleClick);
    };
  }, [enabled, rawX, rawY, tilt, reducedMotion]);

  useEffect(() => {
    if (!enabled || !visible || moving || reducedMotion) return;

    let resetTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setQuirk((prev) => (prev === 1 ? 2 : 1));
      resetTimer = setTimeout(() => setQuirk(0), 950);
    }, 4500);

    return () => {
      clearInterval(interval);
      if (resetTimer) clearTimeout(resetTimer);
    };
  }, [enabled, visible, moving, reducedMotion]);

  if (!enabled) return null;

  const bodyClass = moving
    ? "companion-bounce"
    : quirk === 1
      ? "companion-quirk-hop"
      : quirk === 2
        ? "companion-quirk-tilt"
        : "companion-idle";

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, rotate: tilt, opacity: visible ? 1 : 0, scale: visible ? 1 : 0.7 }}
      className="pointer-events-none fixed left-0 top-0 z-40 select-none transition-[opacity,scale] duration-200"
    >
      <div key={hopCount} className={hopCount > 0 ? "companion-click-hop" : undefined}>
        <div className={bodyClass}>
          <svg viewBox="0 0 40 44" className="size-9 drop-shadow-[0_6px_10px_var(--glow)]">
            <path
              d="M20 4c9 0 16 7 16 17v10c0 5-3 8-8 8H12c-5 0-8-3-8-8V21C4 11 11 4 20 4z"
              fill="var(--primary)"
              stroke="var(--foreground)"
              strokeOpacity="0.25"
            />
            <path d="M20 4c0-2 1-3 3-3" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" fill="none" />
            <g className="companion-blink">
              <circle cx="15" cy="22" r="2.6" fill="var(--primary-foreground)" />
              <circle cx="25" cy="22" r="2.6" fill="var(--primary-foreground)" />
            </g>
            <path
              d="M16.5 29q3.5 3 7 0"
              stroke="var(--primary-foreground)"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse cx="11" cy="27" rx="2" ry="1.2" fill="var(--primary-foreground)" opacity="0.25" />
            <ellipse cx="29" cy="27" rx="2" ry="1.2" fill="var(--primary-foreground)" opacity="0.25" />
          </svg>
        </div>
      </div>
      <div
        className={`mx-auto mt-0.5 h-1 w-6 rounded-full bg-foreground/40 blur-[1px] ${moving ? "companion-shadow-bounce" : "companion-shadow-idle"}`}
      />
    </motion.div>
  );
}
