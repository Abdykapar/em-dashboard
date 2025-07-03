import { Box } from "@mui/material";
import React from "react";
import BaseText, { BaseTitle } from "./Texts";

export default function ContainerTitle({
  Icon,
  title,
  base,
}: {
  Icon?: React.ReactNode;
  title?: string;
  base?: boolean;
}) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      {Icon}
      {base ? <BaseText>{title}</BaseText> : <BaseTitle>{title}</BaseTitle>}
    </Box>
  );
}
