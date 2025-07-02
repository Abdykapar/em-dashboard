import PrimaryButton from "@/components/elements/buttons/Buttons";
import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import BaseText, { BigText } from "@/components/elements/Texts";
import FilterSearchIcon from "@/components/icons/FilterSearchIcon";
import HomeHashTasg from "@/components/icons/HomeHashTasg";
import MenuIcon from "@/components/icons/MenuIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";

export default function ObjectFilterCard() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <FilterSearchIcon />
          <BaseText>Фильтр</BaseText>
        </Box>
        <Box sx={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <CheckboxForm label='Все' name='all' />
            <CheckboxForm label='Свободные' name='free' />
            <CheckboxForm label='Бронированные' name='armored' />
            <CheckboxForm label='Проданные' name='sold' />
          </Box>

          <InputForm placeholder='Квартира' fullWidth Icon={SearchIcon} />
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
            <PrimaryButton label={<MenuIcon />} />

            <IconButton>
              <HomeHashTasg />
            </IconButton>

            <BigText>15/450</BigText>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "2rem",
            }}
          >
            <SelectForm width='200px' label='Комнаты:' inlineLabel />
            <SelectForm width='200px' label='Этажи:' inlineLabel />
          </Box>
        </Box>
      </Stack>
    </CardLayout>
  );
}
