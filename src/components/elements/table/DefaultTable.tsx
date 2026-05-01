/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ReactNode } from 'react';
import BasePagination from '../BasePagination';
import { Box, CircularProgress, PaginationProps } from '@mui/material';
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
  isLoading,
  loadingType = 'skeleton'
}: {
  isLoading?: boolean;
  columns: DefaultTableColumnType[];
  rows: DefaultTableRowType[];
  paginationProps?: PaginationProps;
  handleClick?: (r: DefaultTableRowType) => void;
  loadingType?: string;
}) {
  return (
    <>
      {isLoading && loadingType === "skeleton" ? (
        <TableSkeleton />
      ) : (
        <table className="default-table">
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
                style={{ cursor: handleClick ? "pointer" : "default" }}
              >
                {columns.map((c, i) => (
                  <td key={r.name + " cells " + r.id + " " + i}>{r[c.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {loadingType === "progress" && isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <CircularProgress color="inherit" enableTrackSlot size="30px" />
        </Box>
      )}
      {paginationProps?.count && paginationProps?.count > 1 ? <BasePagination {...paginationProps} /> : null}
    </>
  );
}
