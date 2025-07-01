import PrimaryButton from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import InputForm from "@/components/elements/forms/InputForm";
import BaseText from "@/components/elements/Texts";
import { NotificationIconV2 } from "@/components/icons/NotificationIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function SignatureForm() {
  return (
    <CardLayout>
      <form>
        <Stack spacing={2}>
          <ContainerTitle title='Подпись' Icon={<NotificationIconV2 />} />

          <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <InputForm fullWidth />
            <PrimaryButton label='Загрузить' />
          </Box>

          <BaseText>Разрешение 350 х 350 пикселей</BaseText>
        </Stack>
      </form>
    </CardLayout>
  );
}
