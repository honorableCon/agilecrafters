const items = [
  "AWS",
  "GCP",
  "Azure",
  "OVHcloud",
  "Kubernetes",
  "Terraform",
  "Pulumi",
  "ArgoCD",
  "Istio",
  "PostgreSQL",
  "Kafka",
  "ClickHouse",
  "Grafana",
  "Prometheus",
  "Vault",
  "Bare-metal",
];

export function Marquee() {
  return (
    <section className="relative border-y border-border bg-background/60 backdrop-blur-sm py-6 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {[...items, ...items].map((it, i) => (
          <span
            key={i}
            className="mx-8 inline-flex items-center gap-8 text-2xl md:text-3xl font-display font-light text-muted-foreground/70"
          >
            {it}
            <span className="h-1 w-1 rounded-full bg-primary-glow/60" />
          </span>
        ))}
      </div>
    </section>
  );
}
