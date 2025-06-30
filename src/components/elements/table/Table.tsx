import { Box } from "@mui/material";
import React from "react";
import TableHeader from "./TableHeader";
import TableContent from "./TableContent";

export default function Table({ columns, rows }) {
  return (
    <Box>
      <TableHeader columns={columns} />
      <TableContent columns={columns} rows={rows} />
    </Box>
  );
}
