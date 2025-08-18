/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from '@mui/material';
import React from 'react';

type Column<K extends string> = { key: K; title: string; width?: string };

type TableContentProps<K extends string> = {
  columns: Array<Column<K>>;
  rows: Array<Record<K, any>>;
  handleClick?: (row: Record<K, string>, rowIndex: number) => void;
};

export default function TableContent<K extends string>({
  columns,
  rows,
  handleClick = () => {},
}: TableContentProps<K>) {
  return (
    <div className='table-content'>
      {rows.map((row, index) => (
        <div
          key={index}
          className='table-content__row'
          onClick={() => handleClick(row, index)}
        >
          {columns.map(({ key, width }) => (
            <Box
              key={key}
              className='table-content__cell'
              sx={{ width: width ? width + ' !important' : '100%' }}
            >
              {row[key]}
            </Box>
          ))}
        </div>
      ))}
    </div>
  );
}
