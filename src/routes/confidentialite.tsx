import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/CTA";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité — Agilecrafters" },
      { name: "description", content: "Politique de confidentialité et gestion des données personnelles chez Agilecrafters." },
    ],
  }),
  component: Confidentialite,
});

function Confidentialite() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary-glow/40">
      <Navbar />
      <main className="container mx-auto px-6 pt-32 pb-24 md:pt-40">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-8">
            Politique de confidentialité
          </h1>
          
          <div className="prose prose-invert prose-slate prose-h2:font-display prose-h2:text-2xl prose-h2:mt-12 prose-a:text-primary-glow hover:prose-a:text-primary transition-colors">
            <p className="text-muted-foreground text-lg mb-8">
              Dernière mise à jour : 01/01/2026
            </p>

            <section className="space-y-6">
              <div>
                <h2 className="text-foreground font-semibold border-b border-border pb-2">1. Collecte des données</h2>
                <p className="text-muted-foreground mt-4">
                  Dans le cadre de l'utilisation de notre site, nous pouvons être amenés à collecter les données suivantes :
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>Données de contact (nom, email) lors de l'utilisation du formulaire ou de la prise de rendez-vous.</li>
                    <li>Données d'utilisation (cookies essentiels et analytiques anonymisés).</li>
                  </ul>
                </p>
              </div>

              <div>
                <h2 className="text-foreground font-semibold border-b border-border pb-2">2. Utilisation des données</h2>
                <p className="text-muted-foreground mt-4">
                  Les données collectées sont utilisées exclusivement pour :
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>Répondre à vos demandes de contact et planifier des rendez-vous.</li>
                    <li>Améliorer l'expérience utilisateur sur notre site web.</li>
                  </ul>
                  <br />
                  Nous ne vendons, n'échangeons ni ne transférons vos informations personnelles à des tiers.
                </p>
              </div>

              <div>
                <h2 className="text-foreground font-semibold border-b border-border pb-2">3. Protection des données</h2>
                <p className="text-muted-foreground mt-4">
                  Nous mettons en œuvre une variété de mesures de sécurité pour préserver la sécurité de vos informations personnelles. Seuls les employés qui ont besoin d'effectuer un travail spécifique ont accès aux informations personnelles identifiables.
                </p>
              </div>

              <div>
                <h2 className="text-foreground font-semibold border-b border-border pb-2">4. Vos droits</h2>
                <p className="text-muted-foreground mt-4">
                  Conformément à la législation sénégalaise sur la protection des données à caractère personnel (Loi n° 2008-12 du 25 janvier 2008) et au Règlement Général sur la Protection des Données (RGPD) pour les résidents européens, vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition aux données personnelles vous concernant.
                  <br /><br />
                  Pour exercer ces droits, veuillez nous contacter à : <strong>contact@agilecrafters.com</strong>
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
