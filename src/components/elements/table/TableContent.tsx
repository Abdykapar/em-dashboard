import React from "react";

export default function TableContent({
  columns,
  rows,
}: {
  columns: Array<{ key: string; title: string }>;
  rows: Array<{ [key: string]: string }>;
}) {
  return (
    <div className='table-content'>
      {rows.map((row, index) => (
        <div key={index} className='table-content__row'>
          {columns.map(({ key }) => (
            <div key={key} className='table-content__cell'>
              {row[key]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
