export function StatusPill({
  label,
  tone
}: {
  label: string;
  tone: "healthy" | "degraded" | "down" | "active" | "trial" | "suspended" | "success" | "failure";
}) {
  return <span className={`status-pill status-pill--${tone}`}>{label}</span>;
}
