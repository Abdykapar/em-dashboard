import PrimaryButton from "@/components/elements/buttons/Buttons";
import InputForm from "@/components/elements/forms/InputForm";
import CardLayout from "@/components/layouts/CardLayout";
import { Box } from "@mui/material";
import React from "react";

export default function EmailForm() {
  return (
    <CardLayout>
      <form>
        <Box
          sx={{
            display: "flex",
            gap: "1rem",
            alignItems: "flex-end",
            width: "100%",
          }}
        >
          <InputForm label='Почта:' fullWidth />
          <PrimaryButton label='Отправить' />
        </Box>
      </form>
    </CardLayout>
  );
}
