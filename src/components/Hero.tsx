import { motion } from "framer-motion";
import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";

const Scene3D = lazy(() => import("./Scene3D").then((m) => ({ default: m.Scene3D })));

function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <Suspense fallback={null}>{children}</Suspense>;
}

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex flex-col">
      {/* 3D Scene plein écran */}
      <div className="absolute inset-0 z-0">
        <ClientOnly>
          <Scene3D />
        </ClientOnly>
      </div>

      {/* Grille subtile */}
      <div className="absolute inset-0 grid-bg opacity-[0.12] z-[1] pointer-events-none" />

      {/* Overlay lisibilité */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_25%,oklch(0.13_0.04_270/0.55)_70%,oklch(0.13_0.04_270)_100%)]" />

      {/* Top meta strip */}
      <div className="relative z-10 pt-24 px-6">
        <div className="container mx-auto flex items-center justify-between text-[10px] uppercase tracking-[0.25em] font-mono text-muted-foreground/80">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary-glow/60" />
            <span>v.2026 — Dakar / Remote</span>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <span>Index 001</span>
            <span className="h-px w-8 bg-primary-glow/60" />
          </div>
        </div>
      </div>

      {/* Headline */}
      <div className="relative z-10 flex-1 flex items-center px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[1200px]"
          >
            <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.86] text-[clamp(3.5rem,12vw,11rem)]">
              <span className="block">Architectes</span>
              <span className="block pl-[8vw] pb-[1rem] text-gradient italic font-light">du logiciel</span>
              <span className="block">qui tient.</span>
            </h1>
          </motion.div>

          <div className="mt-12 grid md:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="md:col-span-5 md:col-start-2"
            >
              <p className="text-base md:text-lg text-foreground/80 leading-relaxed max-w-md">
                Édition logicielle & conseil expert. Nous concevons, industrialisons
                et opérons les plateformes critiques qui ne tombent pas — du cloud
                public au bare-metal.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="md:col-span-5 md:col-start-8 flex flex-col gap-3 md:items-end"
            >
              <div className="flex flex-col gap-3 w-full md:w-auto">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-between md:justify-start gap-3 rounded-full bg-foreground text-background pl-6 pr-2 py-2 text-sm font-semibold hover:bg-primary-glow transition-smooth"
                >
                  Démarrer un projet
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground group-hover:rotate-45 transition-transform duration-300">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
                <a
                  href="#expertises"
                  className="group inline-flex items-center justify-between md:justify-start gap-3 rounded-full border border-border bg-surface/30 backdrop-blur pl-6 pr-2 py-2 text-sm font-semibold text-foreground hover:bg-surface-elevated transition-smooth"
                >
                  Découvrir les expertises
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background group-hover:-rotate-45 transition-transform duration-300">
                    <ArrowDown className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom marquee + scroll hint */}
      <div className="relative z-10 pb-8 px-6">
        <div className="container mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-mono text-muted-foreground/70"
          >
            <ArrowDown className="h-3 w-3 animate-bounce" />
            <span>Scroll</span>
          </motion.div>
          <div className="flex flex-col text-[10px] uppercase tracking-[0.25em] font-mono text-muted-foreground/70 md:text-right">
            <div>Confiance & Partenaires</div>
            <div className="mt-2 flex gap-4 text-foreground/50">
              <span className="hover:text-foreground transition-smooth cursor-pointer">AWS</span>
              <span className="hover:text-foreground transition-smooth cursor-pointer">GCP</span>
              <span className="hover:text-foreground transition-smooth cursor-pointer">Kubernetes</span>
              <span className="hover:text-foreground transition-smooth cursor-pointer">Terraform</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
