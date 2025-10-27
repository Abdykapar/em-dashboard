import InputForm from "@/components/elements/forms/InputForm";
import BaseText from "@/components/elements/Texts";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";

export default function UserForm() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <BaseText>Добавление нового сотрудника</BaseText>
        <Box sx={{ display: "flex", alignItems: "flex-end", gap: "0.4rem" }}>
          <Box
            sx={{
              width: "166px",
              height: "172px",
              background: "#AEADAD",
              borderRadius: "8px",
            }}
          ></Box>
          <Stack>
            <IconButton>
              <GalleryEdit />
            </IconButton>
            <IconButton>
              <TrashIcon />
            </IconButton>
          </Stack>
        </Box>

        <Stack spacing={2} sx={{ width: { xs: "100%", md: "60%" } }}>
          <InputForm fullWidth label="Имя:" name="first_name" />
          <InputForm fullWidth label="Фамилия:" name="last_name" />
          <InputForm fullWidth label="Номер телефон:" name="phone" />
        </Stack>
      </Stack>
    </CardLayout>
  );
}
