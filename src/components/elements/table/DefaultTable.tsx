import React, { ReactNode } from 'react';

export interface DefaultTableColumnType {
  title: string;
  key: keyof DefaultTableRowType;
}

export interface DefaultTableRowType {
  [key: string]: string | number | boolean | null | undefined | ReactNode;
}

export default function DefaultTable({
  columns,
  rows,
  handleClick
}: {
  columns: DefaultTableColumnType[];
  rows: DefaultTableRowType[];
  handleClick?: (r: DefaultTableRowType) => void;
}) {
  return (
    <table className='default-table'>
      <thead>
        <tr>
          {columns.map((i: DefaultTableColumnType) => (
            <th key={i.title}>{i.title}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, index) => (
          <tr
            key={index}
            onClick={() => handleClick && handleClick(r)}
            style={{ cursor: handleClick ? 'pointer' : 'default' }}
          >
            {columns.map((c) => (
              <td key={r.name + ' cells ' + r[c.key]}>{r[c.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
