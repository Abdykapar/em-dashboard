import React from "react";
import MainLayout from "../layouts/MainLayout";
import { Box } from "@mui/material";
import CompanyNameForm from "./general/CompanyNameForm";
import LanguageSelectForm from "./general/LanguageSelectForm";
import ThemeSelectForm from "./general/ThemeSelectForm";
import ClientRememberForm from "./general/ClientRememberForm";
import PrintForm from "./general/PrintForm";
import SignatureForm from "./general/SignatureForm";

export default function HomePage() {
  return (
    <MainLayout>
      <Box
        sx={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "1fr 1fr",
        }}
      >
        <CompanyNameForm />
        <LanguageSelectForm />
        <ThemeSelectForm />
        <ClientRememberForm />
        <PrintForm />
        <SignatureForm />
      </Box>
    </MainLayout>
  );
}
