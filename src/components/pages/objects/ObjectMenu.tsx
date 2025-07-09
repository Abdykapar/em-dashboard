"use client";

import { GreenButton } from "@/components/elements/buttons/Buttons";
import Tabs, { Tab } from "@/components/elements/Tabs";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import { Box, IconButton } from "@mui/material";
import React from "react";
import ObjectCreateModal from "./ObjectCreateModal";

const tabs = [
  { name: "Алинур 3", value: "all" },
  { name: "Эверест", value: "folders" },
];

export default function ObjectMenu() {
  const [openModal, setOpenModal] = React.useState(false);
  const [selectedTab, setSelectedTab] = React.useState<Tab>(tabs[0]);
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
          <Tabs
            tabs={tabs}
            selectedTab={selectedTab.value}
            onTabChange={(tab) => setSelectedTab(tab)}
          />
        </Box>
        <GreenButton label='Добавить новую квартиру' />
      </Box>

      <ObjectCreateModal openModal={openModal} setOpenModal={setOpenModal} />
    </>
  );
}
