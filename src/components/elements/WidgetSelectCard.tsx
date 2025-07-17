import React from "react";
import CardLayout from "../layouts/CardLayout";
import ContainerTitle from "./ContainerTitle";
import Arrow3Icon from "../icons/Arrow3Icon";
import { Box, Stack } from "@mui/material";
import PrimaryButton, { BlackButton } from "./buttons/Buttons";

export default function WidgetSelectCard() {
  return (
    <CardLayout>
      <Stack spacing={3}>
        <ContainerTitle
          title='Выбор отображаемых выджетов'
          Icon={<Arrow3Icon />}
        />
        <Box
          sx={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}
        >
          <BlackButton label='Включить' />
          <PrimaryButton label='Сохранить' />
        </Box>
      </Stack>
    </CardLayout>
  );
}
