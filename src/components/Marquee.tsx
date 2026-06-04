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
    <section className="relative border-y border-border bg-surface py-6 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {[...items, ...items].map((it, i) => (
          <span
            key={i}
            className="mx-8 inline-flex items-center gap-8 text-2xl md:text-3xl font-display font-medium text-foreground/30"
          >
            {it}
            <span className="h-1.5 w-1.5 rounded-full bg-primary/20" />
          </span>
        ))}
      </div>
    </section>
  );
}
