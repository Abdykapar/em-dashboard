import { Box } from "@mui/material";
import React from "react";

export default function TableHeader({
  columns,
}: {
  columns: Array<{ key: string; title: string; width?: string }>;
}) {
  return (
    <div className='table-header'>
      {columns.map(({ key, title, width }) => (
        <Box
          key={key}
          className='table-header__column'
          sx={{ width: width ? width + " !important" : "" }}
        >
          {title}
        </Box>
      ))}
    </div>
  );
}
