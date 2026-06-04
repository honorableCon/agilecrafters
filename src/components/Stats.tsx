import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const stats = [
  { v: "10+", l: "années d'expérience cumulées", n: "01" },
  { v: "99.99", u: "%", l: "SLO atteints en production", n: "02" },
  { v: "50+", l: "plateformes industrialisées", n: "03" },
  { v: "24/7", l: "support & astreinte", n: "04" },
];

export function Stats() {
  return (
    <section className="relative py-32 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8 mb-16">
          <div className="md:col-span-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary-glow flex items-center gap-1">
              <ArrowRight className="h-3 w-3" /> 04
            </span>
          </div>
          <div className="md:col-span-11">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-foreground">
              Des chiffres,<br />
              <span className="text-primary">pas des promesses.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative bg-card p-8 md:p-10 overflow-hidden hover:bg-surface transition-colors duration-300"
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary/50">
                {s.n}
              </span>
              <div className="mt-8 flex items-baseline gap-1">
                <span className="font-display text-5xl md:text-6xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                  {s.v}
                </span>
                {s.u && (
                  <span className="font-display text-2xl text-muted-foreground">{s.u}</span>
                )}
              </div>
              <div className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-[200px]">
                {s.l}
              </div>
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary group-hover:w-full transition-all duration-500 ease-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
