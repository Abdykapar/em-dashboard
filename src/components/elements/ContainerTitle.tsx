import { Box } from "@mui/material";
import React from "react";
import { BaseTitle } from "./Texts";

export default function ContainerTitle({
  Icon,
  title,
}: {
  Icon?: React.ReactNode;
  title?: string;
}) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      {Icon}
      <BaseTitle>{title}</BaseTitle>
    </Box>
  );
}
