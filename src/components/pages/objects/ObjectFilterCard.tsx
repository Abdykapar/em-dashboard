"use client";

import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import Tabs from "@/components/elements/Tabs";
import BaseText, { BigText } from "@/components/elements/Texts";
import FilterSearchIcon from "@/components/icons/FilterSearchIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setObjectsPage } from "@/store/slices/pagesSlice";
import { objectsPageListTabs } from "@/utils/pages";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function ObjectFilterCard() {
  const dispatch = useAppDispatch();
  const { listType, tab } = useAppSelector((s) => s.pages.objectsPage);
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
              <CheckboxForm label="Все" name="all" />
              <CheckboxForm label="Свободные" name="free" />
              <CheckboxForm label="Бронированные" name="armored" />
              <CheckboxForm label="Проданные" name="sold" />
            </Box>

            <InputForm placeholder="Квартира" fullWidth Icon={SearchIcon} />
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
