import type { PropRow } from '../../docs/config';

type PropsTableProps = {
  rows: PropRow[];
};

export function PropsTable({ rows }: PropsTableProps) {
  const getRequirement = (row: PropRow): 'required' | 'optional' => {
    if (row.default.trim().toLowerCase() === 'required') return 'required';
    return 'optional';
  };

  return (
    <section className="panel">
      <h3>Props</h3>
      <div className="props-table-wrap">
        <table className="props-table">
          <thead>
            <tr><th>Property</th><th>Required</th><th>Type</th><th>Default</th><th>Description</th></tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.property}>
                <td>
                  <div className="prop-name-wrap">
                    <span className="prop-name">{row.property}</span>
                  </div>
                </td>
                <td>
                  <span className={`prop-badge ${getRequirement(row)}`}>{getRequirement(row)}</span>
                </td>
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
