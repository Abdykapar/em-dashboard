import ArrowLeft from "@/components/icons/ArrowLeft";
import { Box, IconButton } from "@mui/material";
import React from "react";

export default function BackButton() {
  return (
    <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
      <IconButton>
        <ArrowLeft />
      </IconButton>
    </Box>
  );
}
