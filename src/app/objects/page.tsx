import MainLayout from "@/components/layouts/MainLayout";
import ObjectFilterCard from "@/components/pages/objects/ObjectFilterCard";
import ObjectMenu from "@/components/pages/objects/ObjectMenu";
import ObjectListCard from "@/components/pages/objects/ObjectsListCard";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <Stack spacing={2}>
        <ObjectMenu />
        <ObjectFilterCard />
        <ObjectListCard />
      </Stack>
    </MainLayout>
  );
}
