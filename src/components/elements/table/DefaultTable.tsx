/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ReactNode } from 'react';
import BasePagination from '../BasePagination';
import { PaginationProps } from '@mui/material';
import TableSkeleton from '../skeletons/TableSkeleton';

export interface DefaultTableColumnType {
  title: string;
  key: keyof DefaultTableRowType;
  Wrapper?: React.FC<any> | null;
}

export interface DefaultTableRowType {
  [key: string]: string | number | boolean | null | undefined | ReactNode;
}

export default function DefaultTable({
  columns,
  rows,
  paginationProps,
  handleClick,
  isLoading
}: {
  isLoading?: boolean;
  columns: DefaultTableColumnType[];
  rows: DefaultTableRowType[];
  paginationProps?: PaginationProps;
  handleClick?: (r: DefaultTableRowType) => void;
}) {
  return (
    <>
      {isLoading ? (
        <TableSkeleton />
      ) : (
        <table className='default-table'>
          <thead>
            <tr>
              {columns.map((i: DefaultTableColumnType) => (
                <th key={i.title}>{i.Wrapper ? <i.Wrapper>{i.title}</i.Wrapper> : i.title}</th>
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
                {columns.map((c, i) => (
                  <td key={r.name + ' cells ' + r.id + ' ' + i}>{r[c.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {paginationProps?.count ? <BasePagination {...paginationProps} /> : null}
    </>
  );
}
