/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import React from "react";
import ObjectCard from "./ObjectCard";

export default function ObjectListGrid({
  Actions,
  data: apartments
}: {
  Actions?: React.ComponentType<{ data?: any }>;
  data: any[];
}) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
      {apartments?.map((a: any) => (
        <ObjectCard data={a} key={a.id} Actions={Actions ? <Actions data={a} /> : undefined} />
      ))}
    </Box>
  );
}
