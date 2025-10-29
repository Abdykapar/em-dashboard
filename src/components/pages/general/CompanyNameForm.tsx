import { GreenButton } from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import InputForm from "@/components/elements/forms/InputForm";
import CopyrightIcon from "@/components/icons/CopyrightIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function CompanyNameForm() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle
          title="Наименование компании"
          Icon={<CopyrightIcon />}
        />

        <InputForm label="Наименование" fullWidth name="company_name" />

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <GreenButton label="Сохранить" sx={{ maxWidth: "150px" }} />
        </Box>
      </Stack>
    </CardLayout>
  );
}
