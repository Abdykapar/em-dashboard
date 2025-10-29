import { Box, Skeleton } from "@mui/material";
import React from "react";

export default function RoleSkeleton() {
  return (
    <Box
      sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Skeleton
          variant="rectangular"
          height={"8vh"}
          sx={{ borderRadius: "8px" }}
        />
        <Skeleton
          variant="rectangular"
          height={"60vh"}
          sx={{ borderRadius: "8px" }}
        />
      </Box>
      <Skeleton
        variant="rectangular"
        height={"70vh"}
        sx={{ borderRadius: "8px" }}
      />
      <Skeleton
        variant="rectangular"
        height={"70vh"}
        sx={{ borderRadius: "8px" }}
      />
    </Box>
  );
}
