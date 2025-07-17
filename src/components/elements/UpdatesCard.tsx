import React from "react";
import CardLayout from "../layouts/CardLayout";
import BaseText, { BaseTitle } from "./Texts";
import { Box, Stack } from "@mui/material";
import PrimaryButton from "./buttons/Buttons";

export default function UpdatesCard() {
  return (
    <CardLayout>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <Stack spacing={1}>
          <BaseTitle sxStyle={{ color: "info.main" }}>
            Вышло новое обновление EM16 0.15.45
          </BaseTitle>
          <BaseText sxStyle={{ maxWidth: "392px" }}>
            Что нового вышло в данном обновлении, вы можете прочитать далее
          </BaseText>
        </Stack>
        <PrimaryButton label='Обновить' />
      </Box>
    </CardLayout>
  );
}
