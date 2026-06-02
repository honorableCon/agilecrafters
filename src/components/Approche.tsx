import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  { n: "01", t: "Comprendre", d: "Audit technique, cartographie, identification des contraintes et des leviers." },
  { n: "02", t: "Concevoir", d: "Architecture cible, trajectoire de migration, décisions documentées (ADR)." },
  { n: "03", t: "Construire", d: "Squads pluridisciplinaires embarquées avec vos équipes, livraison continue." },
  { n: "04", t: "Opérer", d: "Transfert de compétences, runbooks, observabilité, mise en autonomie." },
];

export function Approche() {
  return (
    <section id="approche" className="relative py-32 border-t border-border overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8 mb-20">
          <div className="md:col-span-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary-glow flex items-center gap-1">
              <ArrowRight className="h-3 w-3" /> 02
            </span>
          </div>
          <div className="md:col-span-11">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-[-0.03em] leading-[0.92]"
            >
              Craft &<br />
              <span className="text-gradient italic font-light">pragmatisme.</span>
            </motion.h2>
            <p className="mt-8 max-w-xl text-muted-foreground leading-relaxed">
              Nous croyons au logiciel bien fait : robuste, testé, observable. Nos
              équipes s'intègrent à vos squads pour transmettre, pas seulement livrer.
            </p>
          </div>
        </div>

        <ol className="relative">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group grid md:grid-cols-12 gap-6 items-baseline border-t border-border py-10 md:py-14 hover:bg-surface/40 transition-colors duration-500"
            >
              <span className="md:col-span-2 font-mono text-xs uppercase tracking-[0.3em] text-primary-glow">
                Phase {s.n}
              </span>
              <h3 className="md:col-span-5 font-display text-4xl md:text-6xl font-bold tracking-[-0.03em] group-hover:translate-x-2 transition-transform duration-500">
                {s.t}
              </h3>
              <p className="md:col-span-5 text-muted-foreground leading-relaxed md:text-lg">
                {s.d}
              </p>
            </motion.li>
          ))}
          <div className="border-t border-border" />
        </ol>
      </div>
    </section>
  );
}
