import { Cloud, Server, Layers, Gauge, Workflow, Shield, GitBranch, Cpu, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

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
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group relative overflow-hidden rounded-xl border border-border bg-card p-8 transition-shadow hover:shadow-card ${card.className ?? ""}`}
    >
      <div className="flex h-full flex-col justify-between gap-6">
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-xs font-semibold text-primary/50">
            {card.n}
          </span>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-surface text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            {card.icon}
          </span>
        </div>
        <div>
          <h3 className={`font-display font-bold tracking-tight text-foreground ${card.big ? "text-2xl md:text-3xl" : "text-xl"}`}>
            {card.title}
          </h3>
          <p className={`mt-3 text-muted-foreground leading-relaxed ${card.big ? "text-base max-w-md" : "text-sm"}`}>
            {card.description}
          </p>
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
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary flex items-center gap-2">
              <ArrowRight className="h-4 w-4" /> 01
            </span>
          </div>
          <div className="md:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-foreground"
            >
              Un savoir-faire
              <br />
              <span className="text-primary">de bout en bout.</span>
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
