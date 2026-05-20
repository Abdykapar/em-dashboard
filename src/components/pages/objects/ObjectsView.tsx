"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, IconButton, Stack } from "@mui/material";
import React, { useCallback, useContext, useState } from "react";
import ObjectFilterCard from "./ObjectFilterCard";
import ObjectListControl from "./ObjectListControl";
import DotsIcon from "@/components/icons/DotsIcon";
import ExportIcon from "@/components/icons/ExportIcon";
import SimplePopover from "@/components/elements/SimplePopover";
import { TextButton } from "@/components/elements/buttons/Buttons";
import ObjectBookModal from "./ObjectBookModal";
import ObjectsPage from "./ObjectsPage";
import { soldApartment } from "@/services/apartment.service";
import { enqueueSnackbar } from "notistack";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { BuildingInterface } from "@/services/building.service";
import SelectObjects from "@/components/elements/SelectObjects";
import Tabs from "@/components/elements/Tabs";
import { objectsPageListTabs } from "@/utils/pages";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setObjectsPage } from "@/store/slices/pagesSlice";

function DotsButton(props: React.PropsWithChildren) {
  return (
    <IconButton {...props}>
      <DotsIcon />
    </IconButton>
  );
}

function Content({
  data,
  fetchSalesData,
}: {
  data: any;
  fetchSalesData?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSold = useCallback(
    (e: any) => {
      e.stopPropagation();
      setLoading(true);
      soldApartment(data.id)
        .then(() => {
          enqueueSnackbar("Квартира успешно обновлена", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          });
          fetchSalesData?.();
        })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    },
    [data.id, fetchSalesData],
  );
  return (
    <>
      <Stack
        sx={{
          backgroundColor: "background.paper",
          borderRadius: "8px",
          padding: "5px 0",
        }}
      >
        <TextButton
          label="Забронировать"
          onClick={(e: any) => {
            e.stopPropagation();
            setOpen(true);
          }}
        />
        <TextButton loading={loading} label="Продано" onClick={handleSold} />
      </Stack>

      <ObjectBookModal openModal={open} setOpenModal={setOpen} data={data} />
    </>
  );
}

const Actions = ({
  data,
  fetchSalesData,
}: {
  data?: any;
  fetchSalesData?: () => void;
}) => {
  return (
    <>
      <SimplePopover
        Component={DotsButton}
        Content={() => <Content fetchSalesData={fetchSalesData} data={data} />}
      />
      <IconButton>
        <ExportIcon />
      </IconButton>
    </>
  );
};

export default function ObjectsView() {
  return (
    <ObjectsPage>
      <ObjectsViewContent />
    </ObjectsPage>
  );
}

function ObjectsViewContent() {
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};
  const { listType, tab } = useAppSelector((s) => s.pages.objectsPage);
  const dispatch = useAppDispatch();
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
          sold: "",
        },
      });
      value?.fetchApartments({ data_source: building?.id });
    },
    [setValue, value],
  );

  return (
    <Stack spacing={2}>
      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <SelectObjects
          options={value?.sourceOptions}
          isLoading={value?.isSourceLoading}
          handleSelect={handleTab}
        />
        <Tabs
          tabs={objectsPageListTabs}
          type="icon"
          selectedTab={listType}
          onTabChange={(t) =>
            dispatch(setObjectsPage({ listType: t.value, tab }))
          }
        />
      </Box>
      <ObjectFilterCard />
      <ObjectListControl
        Actions={(params) => (
          <Actions {...params} fetchSalesData={value?.fetchSalesData} />
        )}
      />
    </Stack>
  );
}
