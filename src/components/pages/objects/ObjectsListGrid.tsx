/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import React, { useContext } from "react";
import ObjectCard from "./ObjectCard";
import SinglePageContext from "@/utils/context/SinglePageContext";

export default function ObjectListGrid({
  Actions,
}: {
  Actions?: React.ComponentType<{ data?: any }>;
}) {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};

  const { apartments = [] } = value ?? {};

  return (
    <Box
      sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}
    >
      {apartments?.map((a: any) => (
        <ObjectCard
          data={a}
          key={a.id}
          Actions={Actions ? <Actions data={a} /> : undefined}
        />
      ))}
    </Box>
  );
}
