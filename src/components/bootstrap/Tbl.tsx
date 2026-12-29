import type { ReactNode } from "react";
import "./bs.css";

export function Tbl({
  head,
  rows,
  mono = [],
  hi,
}: {
  head: string[];
  rows: ReactNode[][];
  /** Column indexes rendered in monospace. */
  mono?: number[];
  /** Row index to emphasise. */
  hi?: number;
}) {
  return (
    <table className="bs-tbl">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={hi === i ? "is-hi" : ""}>
            {r.map((c, j) => (
              <td key={j} className={mono.includes(j) ? "is-mono" : ""}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
