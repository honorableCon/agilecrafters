import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-background pt-24 pb-16">
      {/* Grille subtile très propre */}
      <div className="absolute inset-0 grid-bg opacity-[0.4] z-[0] pointer-events-none" />

      {/* Dégradé de fond très léger pour éviter le blanc pur agressif */}
      <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-surface to-transparent z-[0] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 flex-1 flex flex-col justify-center">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-elevated border border-border text-xs font-medium text-primary mb-6 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Agence d'ingénierie logicielle
              </div>
              
              <h1 className="font-display font-bold tracking-tight leading-[1.05] text-5xl sm:text-6xl md:text-7xl text-foreground">
                Nous concevons des <br className="hidden md:block" />
                <span className="text-gradient">plateformes robustes.</span>
              </h1>
              
              <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Édition logicielle & conseil expert. De l'architecture cloud à la refonte de systèmes legacy, nous construisons le logiciel qui ne tombe pas.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  Démarrer un projet
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#expertises"
                  className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  Découvrir nos expertises
                </a>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-5 hidden md:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl border border-border bg-card p-2 shadow-elegant"
            >
              <div className="rounded-xl overflow-hidden bg-surface flex items-center justify-center aspect-square border border-border/50 relative">
                 {/* Illustration abstraite propre et "corporate" */}
                 <div className="absolute inset-0 bg-gradient-radial opacity-50" />
                 <div className="grid grid-cols-3 gap-4 p-8 w-full h-full">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="rounded bg-border/50 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
                    ))}
                 </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
