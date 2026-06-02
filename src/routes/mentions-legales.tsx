import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/CTA";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales — Agilecrafters" },
      { name: "description", content: "Mentions légales et informations éditeur du site Agilecrafters." },
    ],
  }),
  component: MentionsLegales,
});

function MentionsLegales() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary-glow/40">
      <Navbar />
      <main className="container mx-auto px-6 pt-32 pb-24 md:pt-40">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-8">
            Mentions légales
          </h1>
          
          <div className="prose prose-invert prose-slate prose-h2:font-display prose-h2:text-2xl prose-h2:mt-12 prose-a:text-primary-glow hover:prose-a:text-primary transition-colors">
            <p className="text-muted-foreground text-lg mb-8">
              En vigueur au 01/01/2026
            </p>

            <section className="space-y-6">
              <div>
                <h2 className="text-foreground font-semibold border-b border-border pb-2">1. Éditeur du site</h2>
                <p className="text-muted-foreground mt-4">
                  Le présent site est édité par :<br />
                  <strong>Agilecrafters</strong><br />
                  Siège social : Ouest Foire, Dakar, Sénégal<br />
                  NINEA / RCCM : SN 123 45 64<br />
                  Directeur de la publication : <br />
                  Email : contact@agilecrafters.com
                </p>
              </div>

              <div>
                <h2 className="text-foreground font-semibold border-b border-border pb-2">2. Hébergement</h2>
                <p className="text-muted-foreground mt-4">
                  Ce site est hébergé par :<br />
                  Hetzner <br />
                  Paris, France<br />
                  Contact : support@hetzner.com
                </p>
              </div>

              <div>
                <h2 className="text-foreground font-semibold border-b border-border pb-2">3. Propriété intellectuelle</h2>
                <p className="text-muted-foreground mt-4">
                  L'ensemble de ce site relève de la législation sénégalaise et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
                  <br /><br />
                  La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
