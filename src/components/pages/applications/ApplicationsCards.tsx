"use client";

import ContainerTitle from "@/components/elements/ContainerTitle";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import BaseText, {
  BaseText2,
  BaseTextSmall,
  BaseTitle,
} from "@/components/elements/Texts";
import UserAvatar from "@/components/elements/UserAvatar";
import ArrowRight2Icon from "@/components/icons/ArrowRight2Icon";
import ClipboardClose from "@/components/icons/ClipboardClose";
import ClipboardText from "@/components/icons/ClipboardText";
import ClipboardTick from "@/components/icons/ClipboardTick";
import Edit2Icon from "@/components/icons/Edit2Icon";
import SearchIcon from "@/components/icons/SearchIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React, { ReactNode } from "react";

function ApplicationItem() {
  return (
    <Stack
      spacing={2}
      sx={{ padding: "16px", backgroundColor: "grey.200", borderRadius: "8px" }}
    >
      <BaseTitle>Название темы</BaseTitle>
      <BaseText>
        Lorem Ipsum has been the industry&apos;s standard dummy text ever since
        the 1500s
      </BaseText>

      <BaseTitle sxStyle={{ color: "green.main" }}>Сумма: 2455 сом</BaseTitle>
      <UserAvatar title="Мирлан Русланов" />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton>
            <Edit2Icon />
          </IconButton>
          <IconButton>
            <ArrowRight2Icon />
          </IconButton>
        </Box>

        <BaseTextSmall>10.02.2025</BaseTextSmall>
      </Box>
    </Stack>
  );
}

function ApplicationCard({
  title,
  Icon,
  subtitle,
  search,
}: {
  title: string;
  Icon: ReactNode;
  subtitle: string;
  search?: boolean;
}) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <ContainerTitle title={title} Icon={Icon} base />
          <BaseText2>{subtitle}</BaseText2>
        </Box>

        {search && (
          <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
            <InputForm
              Icon={SearchIcon}
              fullWidth
              placeholder="Поиск документа"
            />
          </FormikForm>
        )}

        <Stack
          spacing={2}
          sx={{
            height: search ? "66vh" : "73vh",
            overflow: "auto",
            pr: "10px",
            // Firefox
            scrollbarWidth: "thin",
            scrollbarColor: `grey.200 grey.100`,
            // Webkit (Chrome, Edge, Safari)
            "&::-webkit-scrollbar": {
              width: "8px",
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "grey.100",
              borderRadius: 1,
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "grey.200",
              borderRadius: 1,
            },
          }}
        >
          <ApplicationItem />
          <ApplicationItem />
          <ApplicationItem />
          <ApplicationItem />
        </Stack>
      </Stack>
    </CardLayout>
  );
}

export default function ApplicationsCards() {
  return (
    <Box
      sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}
    >
      <ApplicationCard
        title="Утвержденные заявки"
        subtitle="245 док"
        Icon={<ClipboardTick />}
        search
      />
      <ApplicationCard
        title="Новые заявки"
        subtitle="12 новых заявок"
        Icon={<ClipboardText />}
      />
      <ApplicationCard
        title="Отклонен"
        subtitle="14 док"
        Icon={<ClipboardClose />}
      />
    </Box>
  );
}
