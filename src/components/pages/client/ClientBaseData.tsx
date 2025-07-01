import { BoardCard } from "@/components/elements/taskBoard";
import CardLayout from "@/components/layouts/CardLayout";
import { Box } from "@mui/material";
import React from "react";

export default function ClientBaseData() {
  return (
    <CardLayout>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          justifyContent: "space-between",
        }}
      >
        <BoardCard />
        <BoardCard />
        <BoardCard />
        <BoardCard />
        <BoardCard />
        <BoardCard />
        <BoardCard />
        <BoardCard />
      </Box>
    </CardLayout>
  );
}
