"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, IconButton, Stack } from "@mui/material";
import React, { useCallback, useContext, useMemo, useState } from "react";
import ObjectFilterCard from "./ObjectFilterCard";
import ObjectListControl from "./ObjectListControl";
import DotsIcon from "@/components/icons/DotsIcon";
import ExportIcon from "@/components/icons/ExportIcon";
import SimplePopover from "@/components/elements/SimplePopover";
import { TextButton } from "@/components/elements/buttons/Buttons";
import ObjectBookModal from "./ObjectBookModal";
import ObjectsPage from "./ObjectsPage";
import { cancelReservation } from "@/services/apartment.service";
import { enqueueSnackbar } from "notistack";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { BuildingInterface } from "@/services/building.service";
import SelectObjects from "@/components/elements/SelectObjects";
import Tabs from "@/components/elements/Tabs";
import { objectsPageListTabs } from "@/utils/pages";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setObjectsPage } from "@/store/slices/pagesSlice";
import CardLayout from "@/components/layouts/CardLayout";
import BaseText, { BigText } from "@/components/elements/Texts";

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

  // const handleSold = useCallback(
  //   (e: any) => {
  //     e.stopPropagation();
  //     setLoading(true);
  //     soldApartment(data.id)
  //       .then(() => {
  //         enqueueSnackbar("Квартира успешно обновлена", {
  //           variant: "success",
  //           anchorOrigin: { vertical: "top", horizontal: "right" },
  //         });
  //         fetchSalesData?.();
  //       })
  //       .catch((err) => console.log(err))
  //       .finally(() => setLoading(false));
  //   },
  //   [data.id, fetchSalesData],
  // );
  const handleBook = useCallback((e: any) => {
    e.stopPropagation();

    if (data.status === "reserved") {
      setLoading(true);
      cancelReservation(data.id)
        .then(() => {
          enqueueSnackbar("Квартира успешно обновлена", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          });
          fetchSalesData?.();
        })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    } else setOpen(true);
  }, []);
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
          label={
            data.status === "reserved"
              ? "Отменить бронирование"
              : "Забронировать"
          }
          onClick={handleBook}
        />
        {/* <TextButton loading={loading} label="Продано" onClick={handleSold} /> */}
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

function StatsItem({ title, content }: { title: string; content: string }) {
  return (
    <CardLayout>
      <Stack spacing={1}>
        <BaseText>{title}</BaseText>
        <BigText>{content}</BigText>
      </Stack>
    </CardLayout>
  );
}

function Stats() {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};
  const salesStats = useMemo(() => {
    const d = value?.salesData ?? {};
    return {
      ...d,
      room1: d.rooms?.find((r: any) => r.room === 1) ?? { sold: 0, total: 0 },
      room2: d.rooms?.find((r: any) => r.room === 2) ?? { sold: 0, total: 0 },
      room3: d.rooms?.find((r: any) => r.room === 3) ?? { sold: 0, total: 0 },
      room4: d.rooms?.find((r: any) => r.room === 4) ?? { sold: 0, total: 0 },
      room5: d.rooms?.find((r: any) => r.room === 5) ?? { sold: 0, total: 0 },
    };
  }, [value?.salesData]);
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "1rem",
      }}
    >
      <StatsItem
        title="Общие квартиры:"
        content={`${salesStats.sold}/${salesStats.total}`}
      />
      <StatsItem
        title="Общие кв2м:"
        content={`${salesStats.sold_area}/${salesStats.total_area}`}
      />
      <StatsItem title="в %:" content={`${salesStats.percent_sold ?? 0}%`} />
      <StatsItem
        title="Пятикомнатные квартира:"
        content={`${salesStats.room5?.sold}/${salesStats.room5?.total}`}
      />
      <StatsItem
        title="Однокомнатная квартиры:"
        content={`${salesStats.room1?.sold}/${salesStats.room1?.total}`}
      />
      <StatsItem
        title="Двухкомнатные квартира:"
        content={`${salesStats.room2?.sold}/${salesStats.room2?.total}`}
      />
      <StatsItem
        title="Трехкомнатные квартира:"
        content={`${salesStats.room3?.sold}/${salesStats.room3?.total}`}
      />
      <StatsItem
        title="Четырехкомнатные квартира:"
        content={`${salesStats.room4?.sold}/${salesStats.room4?.total}`}
      />
    </Box>
  );
}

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
      value?.fetchSalesData({ data_source: building?.id });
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
      <Stats />
      <ObjectFilterCard />
      <ObjectListControl
        Actions={(params) => (
          <Actions {...params} fetchSalesData={value?.fetchSalesData} />
        )}
      />
    </Stack>
  );
}
