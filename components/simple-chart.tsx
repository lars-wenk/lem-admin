import { ChartPoint } from "@/lib/types";

export function SimpleBarChart({ title, subtitle, points }: { title: string; subtitle: string; points: ChartPoint[] }) {
  const max = Math.max(...points.map((point) => point.value), 1);

  return (
    <section className="card chart-card">
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>
      <div className="chart">
        {points.map((point) => (
          <div className="chart__item" key={point.label}>
            <div className="chart__barWrap">
              <div className="chart__bar" style={{ height: `${(point.value / max) * 100}%` }} />
            </div>
            <div className="chart__label">{point.label}</div>
            <div className="chart__value">{point.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
