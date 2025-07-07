import ContainerTitle from "@/components/elements/ContainerTitle";
import { BaseText2, BigText } from "@/components/elements/Texts";
import CoinIcon from "@/components/icons/CoinIcon";
import PeopleIcon from "@/components/icons/PeopleIcon";
import TrendUpIcon from "@/components/icons/TrendUpIcon";
import WalletIcon from "@/components/icons/WalletIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React, { ReactNode } from "react";

const cards = [
  {
    title: "Общие клиенты",
    Icon: <PeopleIcon />,
    mainText: "367",
    extra: "+3",
    date: "Обновлен: 14:45 10.02.2025",
  },
  {
    title: "Поступление",
    Icon: <WalletIcon />,
    mainText: "4 000 000 сом",
    date: "Должен поступить февраль",
  },
  {
    title: "Оплата клиентов",
    Icon: <CoinIcon />,
    mainText: "1 234 432 сом",
    date: "Обновлен: 14:45 10.02.2025",
    extra: "26%",
  },
  {
    title: "Новые продажи",
    Icon: <TrendUpIcon />,
    mainText: "15 кв",
    date: "Обновлен: 14:45 10.02.2025",
  },
];

function AccountingCard({
  title,
  mainText,
  Icon,
  date,
  extra,
}: {
  title: string;
  mainText: string;
  Icon: ReactNode;
  date: string;
  extra?: string;
}) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle base title={title} Icon={Icon} />
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <BigText color='var(--mui-palette-text4-main)'>{mainText}</BigText>
          {extra && (
            <Box
              sx={{
                backgroundColor: "var(--mui-palette-grey-200)",
                padding: "4px 8px",
                color: "var(--mui-palette-warning-main)",
                borderRadius: "8px",
              }}
            >
              {extra}
            </Box>
          )}
        </Box>
        <BaseText2>{date}</BaseText2>
      </Stack>
    </CardLayout>
  );
}

export default function AccountingCards() {
  return (
    <Box
      sx={{
        display: "grid",
        gap: "1rem",
        gridTemplateColumns: "repeat(4, 1fr)",
      }}
    >
      {cards.map((i) => (
        <AccountingCard
          key={i.title}
          title={i.title}
          mainText={i.mainText}
          Icon={i.Icon}
          date={i.date}
          extra={i.extra}
        />
      ))}
    </Box>
  );
}
