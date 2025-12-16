/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { IconButton, Stack } from "@mui/material";
import React from "react";
import ObjectMenu from "./ObjectMenu";
import ObjectFilterCard from "./ObjectFilterCard";
import ObjectListControl from "./ObjectListControl";
import TrashIcon from "@/components/icons/TrashIcon";
import CopyIcon from "@/components/icons/CopyIcon";
import Edit2Icon from "@/components/icons/Edit2Icon";
import ObjectsPage from "./ObjectsPage";

const Actions = () => (
  <>
    <IconButton>
      <TrashIcon />
    </IconButton>
    <IconButton>
      <CopyIcon />
    </IconButton>
    <IconButton>
      <Edit2Icon />
    </IconButton>
  </>
);

export default function ObjectsCrud() {
  return (
    <ObjectsPage>
      <Stack spacing={2}>
        <ObjectMenu />
        <ObjectFilterCard />
        <ObjectListControl Actions={Actions} />
      </Stack>
    </ObjectsPage>
  );
}
