interface PageHeaderProps {
  title: string;
  description: string;
  kicker?: string;
}

export function PageHeader({ title, description, kicker }: PageHeaderProps) {
  return (
    <div className="page-header">
      {kicker ? <div className="page-header__kicker">{kicker}</div> : null}
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
