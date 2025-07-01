import InfoCard from "@/components/elements/cards/InfoCard";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import SearchIcon from "@/components/icons/SearchIcon";
import { Box } from "@mui/material";
import React from "react";

function ClientBaseSearch() {
  return (
    <InputForm
      placeholder='Кого ищите?'
      Icon={SearchIcon}
      fullWidth
      inputProps={{
        style: {
          backgroundColor: "var(--mui-palette-backgroundSecondary-main)",
        },
      }}
    />
  );
}

function ClientBaseSelect() {
  return <SelectForm backgroundSecondary />;
}

export default function ClientBaseCards() {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
      <ClientBaseSearch />
      <ClientBaseSelect />
      <Box
        sx={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}
      >
        <InfoCard status='Новые' count={122} active />
        <InfoCard status='В обработке' count={43} />
        <InfoCard status='Корзина' count={43} />
        <InfoCard status='Отложеные' count={122} />
      </Box>
      <Box
        sx={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}
      >
        <InfoCard status='Подготовка документов' count={122} />
        <InfoCard status='Закрытие сделки' count={43} />
        <InfoCard status='Провальные' count={43} />
        <InfoCard status='Успешные сделки' count={122} />
      </Box>
    </Box>
  );
}
