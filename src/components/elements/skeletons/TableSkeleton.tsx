import { Box, Skeleton } from "@mui/material";
import React from "react";

export default function TableSkeleton() {
  return (
    <Box
      sx={{
        display: "grid",
        gap: "1rem",
      }}
    >
      <Skeleton
        variant="rectangular"
        height={"50px"}
        sx={{ borderRadius: "8px" }}
      />
      <Skeleton
        variant="rectangular"
        height={"30vh"}
        sx={{ borderRadius: "8px" }}
      />
    </Box>
  );
}
