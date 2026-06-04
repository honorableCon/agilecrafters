import { motion } from "framer-motion";
import { ArrowRight, Server, CloudLightning, ShieldCheck, Database } from "lucide-react";

const cases = [
  {
    title: "Migration Cloud & K8s",
    desc: "Nous accompagnons votre transition du legacy vers une architecture cloud-native résiliente et scalable, sans interruption de service.",
    icon: <CloudLightning className="h-6 w-6" />,
  },
  {
    title: "Audit & Rescue",
    desc: "Votre application s'effondre sous la charge ? Nous diagnostiquons les goulots d'étranglement et stabilisons l'existant en un temps record.",
    icon: <Server className="h-6 w-6" />,
  },
  {
    title: "SecOps & Conformité",
    desc: "Mise aux normes (RGPD, PCI-DSS), durcissement des infrastructures et intégration de la sécurité directement dans votre pipeline CI/CD.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
  {
    title: "Data Engineering",
    desc: "Conception de pipelines de données temps réel et architectures analytiques robustes capables d'ingérer des millions d'événements.",
    icon: <Database className="h-6 w-6" />,
  }
];

export function UseCases() {
  return (
    <section id="solutions" className="relative py-32 border-t border-border bg-surface/20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8 mb-20">
          <div className="md:col-span-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary-glow flex items-center gap-1">
              <ArrowRight className="h-3 w-3" /> 03
            </span>
          </div>
          <div className="md:col-span-11">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-foreground"
            >
              Nos cas <br />
              <span className="text-primary">d'intervention.</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group p-8 md:p-10 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-card transition-all duration-300"
            >
              <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {c.icon}
              </div>
              <h3 className="text-2xl font-display font-semibold mb-4 tracking-tight">{c.title}</h3>
              <p className="text-muted-foreground leading-relaxed md:text-lg">
                {c.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}