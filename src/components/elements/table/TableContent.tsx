import { Box } from "@mui/material";
import React from "react";

type Column<K extends string> = { key: K; title: string; width: string };

type TableContentProps<K extends string> = {
  columns: Array<Column<K>>;
  rows: Array<Record<K, string>>;
  onClick: (row: Record<K, string>, rowIndex: number) => void;
};

export default function TableContent<K extends string>({
  columns,
  rows,
  onClick,
}: TableContentProps<K>) {
  return (
    <div className='table-content'>
      {rows.map((row, index) => (
        <div
          key={index}
          className='table-content__row'
          onClick={() => onClick(row, index)}
        >
          {columns.map(({ key, width }) => (
            <Box
              key={key}
              className='table-content__cell'
              sx={{ width: width ? width + " !important" : "" }}
            >
              {row[key]}
            </Box>
          ))}
        </div>
      ))}
    </div>
  );
}
