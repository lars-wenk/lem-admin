import { MetricCard } from "@/lib/types";

export function MetricGrid({ metrics }: { metrics: MetricCard[] }) {
  return (
    <div className="metric-grid">
      {metrics.map((metric) => (
        <article className={`card metric-card metric-card--${metric.tone ?? "default"}`} key={metric.id}>
          <div className="metric-card__label">{metric.label}</div>
          <div className="metric-card__value">{metric.value}</div>
          {metric.delta ? <div className="metric-card__delta">{metric.delta}</div> : null}
        </article>
      ))}
    </div>
  );
}
