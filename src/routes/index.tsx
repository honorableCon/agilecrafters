import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { BentoExpertises } from "@/components/BentoExpertises";
import { Approche } from "@/components/Approche";
import { UseCases } from "@/components/UseCases";
import { Stats } from "@/components/Stats";
import { FAQ } from "@/components/FAQ";
import { CTA, Footer } from "@/components/CTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Agilecrafters — Architectes du logiciel moderne" },
      {
        name: "description",
        content:
          "Agilecrafters conçoit, industrialise et scale vos plateformes critiques. Architecture cloud & on-premise, performance, DevOps, SRE.",
      },
      { property: "og:title", content: "Agilecrafters — Architectes du logiciel moderne" },
      {
        property: "og:description",
        content: "Édition logicielle et conseil expert : cloud, on-premise, architecture, scalabilité, industrialisation.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary-glow/40">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <BentoExpertises />
        <Approche />
        <UseCases />
        <Stats />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
