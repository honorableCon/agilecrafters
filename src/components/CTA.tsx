import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function CTA() {
  return (
    <section id="contact" className="relative py-32 border-t border-border overflow-hidden">
      {/* Glow orb */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />

      <div className="container relative mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary-glow flex items-center gap-1">
              <ArrowRight className="h-3 w-3" /> 06
            </span>
          </div>
          <div className="md:col-span-11">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-foreground"
            >
              Parlons de votre
              <br />
              <span className="text-primary">prochaine plateforme.</span>
            </motion.h2>

            <div className="mt-16 grid md:grid-cols-12 gap-8 items-end">
              <p className="md:col-span-5 text-lg text-muted-foreground leading-relaxed">
                Un échange de 30 minutes pour comprendre vos enjeux et vous
                proposer une trajectoire concrète. Sans engagement.
              </p>

              <div className="md:col-span-7 md:col-start-6 flex flex-col gap-4">
                <a
                  href="mailto:contact@agilecrafters.com"
                  className="group relative flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-6 hover:border-primary/40 shadow-sm hover:shadow-md transition-all"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Écrire</div>
                    <div className="mt-1 font-display text-xl md:text-2xl font-semibold text-foreground">
                      contact@agilecrafters.com
                    </div>
                  </div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground group-hover:scale-105 transition-transform duration-300">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </a>
                <a
                  href="https://cal.com/agilecrafters"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-background p-6 hover:border-primary/40 shadow-sm hover:shadow-md transition-all"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Planifier</div>
                    <div className="mt-1 font-display text-xl md:text-2xl font-semibold text-foreground">
                      Un appel de 30 min
                    </div>
                  </div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-border text-foreground group-hover:bg-foreground group-hover:text-background transition-all duration-300">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border bg-surface">
      {/* Giant brand wordmark */}
      <div className="container mx-auto px-6 pt-20 pb-12">
        <div className="font-display font-bold tracking-tight leading-[0.85] text-[clamp(3rem,15vw,10rem)] text-foreground/5 select-none pointer-events-none">
          agilecrafters.
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span>© {year} Agilecrafters — Tous droits réservés</span>
          </div>
          <div className="flex gap-6">
            <a href="/mentions-legales" className="hover:text-primary transition-colors">Mentions légales</a>
            <a href="/confidentialite" className="hover:text-primary transition-colors">Confidentialité</a>
            <a href="https://linkedin.com/company/agilecrafters" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn ↗</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
