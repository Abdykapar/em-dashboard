"use client";

import BaseCheckboxForm from "@/components/elements/forms/BaseCheckboxForm";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import SelectForm from "@/components/elements/forms/SelectForm";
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
  const fetchFunc = (params: any) =>
    value?.fetchApartments({ ...(value.apartmentParams ?? {}), ...params });
  const { debouncedRef } = useSearchHook(fetchFunc);

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue?.({
        ...value,
        apartmentParams: {
          ...(value?.apartmentParams ?? {}),
          search: e.target.value,
        },
      });
      debouncedRef.current(e.target.value);
    },
    [setValue, value, debouncedRef]
  );

  return (
    <CardLayout>
      <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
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
              <SelectForm
                width="200px"
                label="Комнаты:"
                inlineLabel
                name="room"
              />
              <SelectForm
                width="200px"
                label="Этажи:"
                inlineLabel
                name="etaj"
              />
            </Box>
          </Box>
        </Stack>
      </FormikForm>
    </CardLayout>
  );
}
