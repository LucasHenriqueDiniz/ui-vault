import type { PropRow } from '../../docs/config';

type PropsTableProps = {
  rows: PropRow[];
};

export function PropsTable({ rows }: PropsTableProps) {
  return (
    <section className="panel">
      <h3>Props</h3>
      <div className="props-table-wrap">
        <table className="props-table">
          <thead>
            <tr><th>Property</th><th>Type</th><th>Default</th><th>Description</th></tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.property}>
                <td>{row.property}</td>
                <td>{row.type}</td>
                <td>{row.default}</td>
                <td>{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
