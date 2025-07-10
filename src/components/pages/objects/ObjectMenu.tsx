"use client";

import { GreenButton } from "@/components/elements/buttons/Buttons";
import Tabs from "@/components/elements/Tabs";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import { Box, IconButton } from "@mui/material";
import React from "react";
import ObjectCreateModal from "./ObjectCreateModal";
import { objectsPageTabs } from "@/utils/pages";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setObjectsPage } from "@/store/slices/pagesSlice";

export function ObjectsTabs() {
  const { tab, ...rest } = useAppSelector((s) => s.pages.objectsPage);
  const dispatch = useAppDispatch();
  return (
    <Tabs
      tabs={objectsPageTabs}
      selectedTab={tab}
      onTabChange={(tab) =>
        dispatch(setObjectsPage({ ...rest, tab: tab.value }))
      }
    />
  );
}

export default function ObjectMenu() {
  const [openModal, setOpenModal] = React.useState(false);
  const handleAddDocument = () => {
    setOpenModal(true);
  };

  return (
    <>
      <Box
        sx={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}
      >
        <Box sx={{ display: "flex", gap: "1rem" }}>
          <IconButton onClick={handleAddDocument}>
            <AddSquareIcon />
          </IconButton>
          <ObjectsTabs />
        </Box>
        <GreenButton label='Добавить новую квартиру' />
      </Box>

      <ObjectCreateModal openModal={openModal} setOpenModal={setOpenModal} />
    </>
  );
}
