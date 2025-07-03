import { Box, Stack } from "@mui/material";
import React from "react";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import NoteIcon from "@/components/icons/NoteIcon";
import BaseText, {
  BaseText2,
  BaseTextSmall,
} from "@/components/elements/Texts";
import MainUsersList from "./MainUsersList";

function ApplicationItem({ grey }: { grey?: boolean }) {
  return (
    <Stack spacing={2} className={`application-item ${grey ? "grey" : ""}`}>
      <BaseText cssClass='application-item__title'>Название темы</BaseText>
      <Stack spacing={1}>
        <BaseText2>
          Lorem Ipsum has been the industry&#39;s standard dummy text ever since
          the 1500s
        </BaseText2>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <BaseTextSmall>10.02.2025</BaseTextSmall>
        </Box>
      </Stack>
      <BaseText>Сумма: 2455 сом</BaseText>
      <BaseText2>Автор: А Иманалиев</BaseText2>
    </Stack>
  );
}

function ApplicationsCard() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title='Заявки' Icon={<NoteIcon />} />

        <ApplicationItem grey />
        <ApplicationItem />
        <ApplicationItem />
      </Stack>
    </CardLayout>
  );
}

export default function MainUsersCards() {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: "1rem" }}>
      <MainUsersList />

      <ApplicationsCard />
    </Box>
  );
}
