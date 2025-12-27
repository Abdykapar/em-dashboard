"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { IconButton, Stack } from "@mui/material";
import React, { useState } from "react";
import { ObjectsTabs } from "./ObjectMenu";
import ObjectFilterCard from "./ObjectFilterCard";
import ObjectListControl from "./ObjectListControl";
import DotsIcon from "@/components/icons/DotsIcon";
import ExportIcon from "@/components/icons/ExportIcon";
import SimplePopover from "@/components/elements/SimplePopover";
import { TextButton } from "@/components/elements/buttons/Buttons";
import ObjectBookModal from "./ObjectBookModal";
import ObjectsPage from "./ObjectsPage";

function DotsButton(props: React.PropsWithChildren) {
  return (
    <IconButton {...props}>
      <DotsIcon />
    </IconButton>
  );
}

function Content() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Stack
        sx={{
          backgroundColor: "background.paper",
          borderRadius: "8px",
          padding: "5px 0",
        }}
      >
        <TextButton label="Забронировать" onClick={() => setOpen(true)} />
        <TextButton label="Продано" />
      </Stack>

      <ObjectBookModal openModal={open} setOpenModal={setOpen} />
    </>
  );
}

const Actions = () => {
  return (
    <>
      <SimplePopover Component={DotsButton} Content={Content} />
      <IconButton>
        <ExportIcon />
      </IconButton>
    </>
  );
};

export default function ObjectsView() {
  return (
    <ObjectsPage>
      <Stack spacing={2}>
        <ObjectsTabs />
        <ObjectFilterCard />
        <ObjectListControl Actions={Actions} />
      </Stack>
    </ObjectsPage>
  );
}
