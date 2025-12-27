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
import React, { useCallback, useContext } from "react";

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
        status: e.target.checked
          ? e.target.value === "all"
            ? ""
            : e.target.value
          : "",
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

  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <FilterSearchIcon />
          <BaseText>Фильтр</BaseText>
        </Box>
        <Box sx={{ display: "flex", gap: "2rem", alignItems: "center" }}>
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
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: "0.5rem",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <Tabs
              tabs={objectsPageListTabs}
              type="icon"
              selectedTab={listType}
              onTabChange={(t) =>
                dispatch(setObjectsPage({ listType: t.value, tab }))
              }
            />

            <BigText>15/450</BigText>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "2rem",
            }}
          >
            <BaseInputForm
              label="Комнаты:"
              inputProps={{ type: "number" }}
              name="room"
              handleChange={(e) => handleFloorRoom(e.target.value, "room")}
            />
            <BaseInputForm
              label="Этажи:"
              name="floor"
              inputProps={{ type: "number" }}
              handleChange={(e) => handleFloorRoom(e.target.value, "floor")}
            />
          </Box>
        </Box>
      </Stack>
    </CardLayout>
  );
}
