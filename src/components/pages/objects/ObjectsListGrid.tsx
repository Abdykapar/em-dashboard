import { Box } from "@mui/material";
import React from "react";
import ObjectCard from "./ObjectCard";

export default function ObjectListGrid({
  Actions,
}: {
  Actions?: React.ReactNode;
}) {
  return (
    <Box
      sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}
    >
      <ObjectCard Actions={Actions} />
      <ObjectCard Actions={Actions} />
      <ObjectCard Actions={Actions} />
    </Box>
  );
}
