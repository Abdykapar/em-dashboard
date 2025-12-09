import { Box, Pagination, PaginationProps } from "@mui/material";
import React from "react";

export default function BasePagination(props: PaginationProps) {
  return (
    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
      <Pagination {...props} />
    </Box>
  );
}
