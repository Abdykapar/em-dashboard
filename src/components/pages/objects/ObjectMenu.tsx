/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { GreenButton } from "@/components/elements/buttons/Buttons";
import Tabs, { Tab } from "@/components/elements/Tabs";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import { Box, IconButton } from "@mui/material";
import React, { useCallback, useContext, useMemo } from "react";
import ObjectCreateModal from "./ObjectCreateModal";
import SinglePageContext from "@/utils/context/SinglePageContext";
import useModalHook from "@/hooks/useModalHook";
import ApartmentCreateModal from "./ApartmentCreateModal";

export function ObjectsTabs() {
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};

  const tabs = useMemo(
    () =>
      value?.buildings?.map((b: any) => ({ name: b.name, value: b.id })) ?? [],
    [value]
  );

  const handleTab = useCallback(
    (tab: Tab) => {
      setValue?.({
        ...value,
        tab,
        apartmentParams: {
          building: tab.value,
          search: "",
          all: "",
          reserved: "",
          available: "",
          sold: "",
        },
      });
      value?.fetchApartments({ building: tab.value });
    },
    [value]
  );

  return (
    <Tabs tabs={tabs} selectedTab={value?.tab?.value} onTabChange={handleTab} />
  );
}

export default function ObjectMenu() {
  const { setOpen, Modal } = useModalHook(ObjectCreateModal);
  const { setOpen: setOpenApartment, Modal: ApartmentModal } =
    useModalHook(ApartmentCreateModal);

  return (
    <>
      <Box
        sx={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}
      >
        <Box sx={{ display: "flex", gap: "1rem" }}>
          <IconButton onClick={() => setOpen(true)}>
            <AddSquareIcon />
          </IconButton>
          <ObjectsTabs />
        </Box>
        <GreenButton
          label="Добавить новую квартиру"
          onClick={() => setOpenApartment(true)}
        />
      </Box>

      <Modal />
      <ApartmentModal />
    </>
  );
}
