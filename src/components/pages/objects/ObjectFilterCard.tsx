"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import BaseCheckboxForm from "@/components/elements/forms/BaseCheckboxForm";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import Tabs from "@/components/elements/Tabs";
import BaseText, { BigText } from "@/components/elements/Texts";
import FilterSearchIcon from "@/components/icons/FilterSearchIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import CardLayout from "@/components/layouts/CardLayout";
import useSearchHook from "@/hooks/useSearchHook";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setObjectsPage } from "@/store/slices/pagesSlice";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { objectsPageListTabs } from "@/utils/pages";
import { Box, Stack } from "@mui/material";
import React, { useCallback, useContext, useMemo } from "react";

const statuses = [
  { label: "Все", value: "all", name: "all" },
  { label: "Свободные", value: "available", name: "available" },
  { label: "Бронированные", value: "reserved", name: "reserved" },
  { label: "Проданные", value: "sold", name: "sold" },
];

function ApartmentStatus() {
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};

  const handleStatus = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const params = {
        ...(value.apartmentParams ?? {}),
        status: e.target.value
      };
      setValue?.({ ...value, apartmentParams: params });
      value?.fetchApartments(params);
    },
    [value, setValue]
  );

  return (
    <>
      {statuses.map((s) => (
        <BaseCheckboxForm
          key={s.name}
          label={s.label}
          name={s.name ?? ""}
          value={s.value}
          onChange={handleStatus}
          checked={value?.apartmentParams?.status === s.value}
        />
      ))}
    </>
  );
}

export default function ObjectFilterCard() {
  const dispatch = useAppDispatch();
  const { listType, tab } = useAppSelector((s) => s.pages.objectsPage);
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};
  const fetchSearchFunc = (params: any) =>
    value?.fetchApartments({ ...(value.apartmentParams ?? {}), ...params });
  const { debouncedRef } = useSearchHook(fetchSearchFunc);

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue?.({
        ...value,
        apartmentParams: {
          ...(value?.apartmentParams ?? {}),
          search: e.target.value,
        },
      });
      debouncedRef.current({ search: e.target.value, page: 0 });
    },
    [setValue, value, debouncedRef]
  );

  const handleFloorRoom = useCallback(
    (v: string, type: string) => {
      setValue?.({
        ...value,
        apartmentParams: {
          ...(value?.apartmentParams ?? {}),
          [type]: v,
        },
      });
      debouncedRef.current({ [type]: v, page: 0 });
    },
    [setValue, value, debouncedRef]
  );

  const salesStats = useMemo(() => {
    const d = value?.salesData ?? {};
    return {
      ...d,
      room1: d.rooms?.find((r: any) => r.room === 1) ?? { sold: 0, total: 0 },
      room2: d.rooms?.find((r: any) => r.room === 2) ?? { sold: 0, total: 0 },
      room3: d.rooms?.find((r: any) => r.room === 3) ?? { sold: 0, total: 0 },
      room4: d.rooms?.find((r: any) => r.room === 4) ?? { sold: 0, total: 0 },
      room5: d.rooms?.find((r: any) => r.room === 5) ?? { sold: 0, total: 0 }
    };
  }, [value?.salesData]);

  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <FilterSearchIcon />
          <BaseText>Фильтр</BaseText>
        </Box>
        <Box sx={{ display: "flex", gap: "2rem", alignItems: "flex-end" }}>
          <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <ApartmentStatus />
          </Box>
          <BaseInputForm
            placeholder="Квартира"
            fullWidth
            Icon={SearchIcon}
            value={value?.apartmentParams?.search}
            name="search"
            handleChange={handleSearch}
          />
          {/* <Box
            sx={{
              display: "flex",
              gap: "2rem"
            }}
          > */}
          <BaseInputForm
            label="Комнаты:"
            fullWidth
            inputProps={{ type: "number" }}
            name="room"
            handleChange={(e) => handleFloorRoom(e.target.value, "room")}
          />
          <BaseInputForm
            label="Этажи:"
            fullWidth
            name="floor"
            inputProps={{ type: "number" }}
            handleChange={(e) => handleFloorRoom(e.target.value, "floor")}
          />
          {/* </Box> */}
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: "0.5rem",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <Box sx={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <Tabs
              tabs={objectsPageListTabs}
              type="icon"
              selectedTab={listType}
              onTabChange={(t) => dispatch(setObjectsPage({ listType: t.value, tab }))}
            />

            <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <BaseText>Общие кв:</BaseText>
              <BigText>
                {salesStats.sold}/{salesStats.total}
              </BigText>
            </Box>
            <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <BaseText>1 кв:</BaseText>
              <BigText>
                {salesStats.room1?.sold}/{salesStats.room1?.total}
              </BigText>
            </Box>
            <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <BaseText>2 кв:</BaseText>
              <BigText>
                {salesStats.room2?.sold}/{salesStats.room2?.total}
              </BigText>
            </Box>
            <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <BaseText>3 кв:</BaseText>
              <BigText>
                {salesStats.room3?.sold}/{salesStats.room3?.total}
              </BigText>
            </Box>
            <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <BaseText>4 кв:</BaseText>
              <BigText>
                {salesStats.room4?.sold}/{salesStats.room4?.total}
              </BigText>
            </Box>
            <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <BaseText>5 кв:</BaseText>
              <BigText>
                {salesStats.room5?.sold}/{salesStats.room5?.total}
              </BigText>
            </Box>
            <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <BaseText>в %:</BaseText>
              <BigText>{salesStats.percent_sold ?? 0}%</BigText>
            </Box>
          </Box>
        </Box>
      </Stack>
    </CardLayout>
  );
}
