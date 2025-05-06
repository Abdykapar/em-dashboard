import React from "react";

export default function TableHeader({
  columns,
}: {
  columns: Array<{ key: string; title: string }>;
}) {
  return (
    <div className='table-header'>
      {columns.map(({ key, title }) => (
        <div key={key} className='table-header__column'>
          {title}
        </div>
      ))}
    </div>
  );
}
