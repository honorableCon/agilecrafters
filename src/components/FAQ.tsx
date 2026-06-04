import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Quelles sont vos technologies de prédilection ?",
    a: "Nous sommes agnostiques mais excellons sur l'écosystème Cloud Native : Kubernetes, Terraform, AWS, GCP, Go, Rust, et TypeScript/Node.js. L'outil s'adapte toujours au problème, jamais l'inverse."
  },
  {
    q: "Comment facturez-vous vos interventions ?",
    a: "Nous proposons deux modèles : au forfait pour des projets très cadrés (audit, architecture initiale, rescue), et en régie/TJM pour de l'accompagnement sur le long terme ou du renfort de squad."
  },
  {
    q: "Proposez-vous un service d'astreinte (on-call) 24/7 ?",
    a: "Oui. Pour les plateformes critiques que nous avons conçues ou auditées et validées, nous pouvons mettre en place des SLA stricts avec une équipe d'astreinte disponible H24."
  },
  {
    q: "Acceptez-vous des projets en dehors du Sénégal ?",
    a: "Absolument. La grande majorité de nos clients sont basés en Europe et en Amérique du Nord. Nous avons l'habitude du remote asynchrone et de la collaboration sur de multiples fuseaux horaires."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-32 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <div className="mb-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary-glow flex items-center gap-1">
                  <ArrowRight className="h-3 w-3" /> 05
                </span>
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-foreground"
              >
                Questions <br />
                <span className="text-primary">fréquentes.</span>
              </motion.h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Vous avez d'autres questions concernant notre accompagnement ? N'hésitez pas à nous contacter directement pour en discuter.
              </p>
            </div>
          </div>
          
          <div className="md:col-span-8 md:pl-12 mt-12 md:mt-0">
            <Accordion type="single" collapsible className="w-full bg-card rounded-2xl border border-border px-6 md:px-10">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-border last:border-0">
                  <AccordionTrigger className="text-left text-lg font-display hover:text-primary transition-colors py-6">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}