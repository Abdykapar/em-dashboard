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
import SelectObjects from "@/components/elements/SelectObjects";
import { BuildingInterface } from "@/services/building.service";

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
          data_source: tab.value,
          search: "",
          all: "",
          reserved: "",
          available: "",
          sold: ""
        }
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

  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};

  const handleTab = useCallback(
    (building: BuildingInterface | null) => {
      setValue?.({
        ...value,
        tab: { name: building?.name, id: building?.id },
        apartmentParams: {
          data_source: building?.id,
          search: "",
          all: "",
          reserved: "",
          available: "",
          sold: ""
        }
      });
      value?.fetchApartments({ data_source: building?.id });
    },
    [setValue, value]
  );

  console.log("value", value);

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
        {/* <Box sx={{ display: "flex", gap: "1rem" }}> */}
        <IconButton onClick={() => setOpen(true)}>
          <AddSquareIcon />
        </IconButton>
        {/* <ObjectsTabs /> */}
        <SelectObjects
          options={value?.sourceOptions ?? []}
          isLoading={value?.isSourceLoading}
          handleSelect={handleTab}
        />
        {/* </Box> */}
        <GreenButton
          sx={{ width: "250px" }}
          label="Добавить квартиру"
          onClick={() => setOpenApartment(true)}
        />
      </Box>

      <Modal />
      <ApartmentModal />
    </>
  );
}
