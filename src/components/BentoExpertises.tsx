import { Cloud, Server, Layers, Gauge, Workflow, Shield, GitBranch, Cpu, ArrowUpRight, ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState, type ReactNode, type MouseEvent } from "react";

type Card = {
  n: string;
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
  big?: boolean;
};

const cards: Card[] = [
  {
    n: "01",
    title: "Architecture cloud & hybride",
    description:
      "Conception d'architectures distribuées, multi-cloud et hybrides. Du green-field à la modernisation d'existant on-premise.",
    icon: <Cloud className="h-6 w-6" />,
    className: "md:col-span-2 md:row-span-2",
    big: true,
  },
  {
    n: "02",
    title: "Scalabilité & performance",
    description: "Tuning, load-testing, optimisation des points chauds. De 10 à 10M de requêtes par seconde.",
    icon: <Gauge className="h-6 w-6" />,
    className: "md:col-span-2",
  },
  {
    n: "03",
    title: "Industrialisation",
    description: "CI/CD, GitOps, IaC, plateformes internes.",
    icon: <Workflow className="h-6 w-6" />,
  },
  {
    n: "04",
    title: "On-premise",
    description: "Bare-metal, K8s privé, virtualisation.",
    icon: <Server className="h-6 w-6" />,
  },
  {
    n: "05",
    title: "Édition logicielle",
    description: "Produits SaaS et solutions sur-mesure, conçus pour durer dix ans.",
    icon: <Layers className="h-6 w-6" />,
    className: "md:col-span-2",
  },
  {
    n: "06",
    title: "Sécurité",
    description: "Zero-trust, secrets, RGPD, SOC2.",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    n: "07",
    title: "DevOps & SRE",
    description: "Observabilité, SLO/SLI, on-call.",
    icon: <GitBranch className="h-6 w-6" />,
  },
  {
    n: "08",
    title: "IA & data",
    description: "Pipelines, MLOps, LLM en production.",
    icon: <Cpu className="h-6 w-6" />,
    className: "md:col-span-2",
  },
];

function TiltCard({ card, index }: { card: Card; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [hover, setHover] = useState(false);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 150, damping: 18 });
  const glowX = useTransform(mx, (v) => `${v * 100}%`);
  const glowY = useTransform(my, (v) => `${v * 100}%`);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    setHover(false);
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHover(true)}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-surface/80 backdrop-blur-xl p-7 transition-[border-color,box-shadow] duration-500 hover:border-primary/40 hover:shadow-glow ${card.className ?? ""}`}
    >
      {card.big && (
        <div className="absolute inset-0 bg-gradient-primary opacity-[0.08] group-hover:opacity-20 transition-opacity duration-700" />
      )}

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: useTransform(
            [glowX, glowY] as never,
            ([x, y]: string[]) =>
              `radial-gradient(500px circle at ${x} ${y}, oklch(0.72 0.2 275 / 0.28), transparent 55%)`,
          ),
        }}
      />

      <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/30 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div
        className="relative flex h-full flex-col justify-between gap-8"
        style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/70">
            {card.n} / 08
          </span>
          <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border ${hover ? "bg-gradient-primary text-primary-foreground" : "bg-background/50 text-primary-glow"} transition-colors duration-500`}>
            {card.icon}
          </span>
        </div>
        <div>
          <h3 className={`font-display font-semibold tracking-tight leading-[1.05] ${card.big ? "text-3xl md:text-4xl" : "text-xl"}`}>
            {card.title}
          </h3>
          <p className={`mt-3 text-muted-foreground leading-relaxed ${card.big ? "text-base max-w-md" : "text-sm"}`}>
            {card.description}
          </p>
          {card.big && (
            <div className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-mono text-primary-glow">
              En savoir plus <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function BentoExpertises() {
  return (
    <section id="expertises" className="relative py-32 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8 items-end mb-16">
          <div className="md:col-span-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary-glow flex items-center gap-1">
              <ArrowRight className="h-3 w-3" /> 01
            </span>
          </div>
          <div className="md:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-5xl md:text-7xl font-bold tracking-[-0.03em] leading-[0.95]"
            >
              Un savoir-faire
              <br />
              <span className="text-gradient italic font-light">end-to-end.</span>
            </motion.h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-muted-foreground leading-relaxed">
              Du code à la production, de la stratégie à l'exploitation 24/7. Huit
              domaines d'expertise, une seule équipe.
            </p>
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-4 auto-rows-[200px] gap-4"
          style={{ perspective: 1400 }}
        >
          {cards.map((card, i) => (
            <TiltCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
