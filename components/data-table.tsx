import Link from "next/link";
import { ReactNode } from "react";

interface Column<T> {
  key: string;
  header: string;
  render: (record: T) => ReactNode;
}

export function DataTable<T extends { id: string }>({
  title,
  description,
  records,
  columns,
  hrefBase
}: {
  title: string;
  description: string;
  records: T[];
  columns: Column<T>[];
  hrefBase?: string;
}) {
  return (
    <section className="card table-card">
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.header}</th>
            ))}
            {hrefBase ? <th /> : null}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              {columns.map((column) => (
                <td key={column.key}>{column.render(record)}</td>
              ))}
              {hrefBase ? (
                <td className="table__action">
                  <Link href={`${hrefBase}/${record.id}`}>Open</Link>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
