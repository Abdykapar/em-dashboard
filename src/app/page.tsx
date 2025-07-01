import MainLayout from "@/components/layouts/MainLayout";
import ClientRememberForm from "@/components/pages/general/ClientRememberForm";
import CompanyNameForm from "@/components/pages/general/CompanyNameForm";
import LanguageSelectForm from "@/components/pages/general/LanguageSelectForm";
import PrintForm from "@/components/pages/general/PrintForm";
import SignatureForm from "@/components/pages/general/SignatureForm";
import ThemeSelectForm from "@/components/pages/general/ThemeSelectForm";
import { Box, Stack } from "@mui/material";

export default function Home() {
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
