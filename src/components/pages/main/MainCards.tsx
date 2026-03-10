import ContainerTitle from "@/components/elements/ContainerTitle";
import { BaseText2, BigText } from "@/components/elements/Texts";
import BankIcon from "@/components/icons/BankIcon";
import PeopleIcon from "@/components/icons/PeopleIcon";
import Profile2UserIcon from "@/components/icons/Profile2UserIcon";
import WalletIcon from "@/components/icons/WalletIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { AnalyticsBankCashInterface } from "@/services/analytics.service";
import { Box, Stack } from "@mui/material";
import React, { ReactNode, useMemo } from "react";

function MainCard({
  title,
  mainText,
  Icon,
  date,
  extra,
  active,
  handleClick
}: {
  title: string;
  mainText: string;
  Icon: ReactNode;
  date: string;
  extra?: string;
  handleClick?: () => void;
  active: boolean;
}) {
  return (
    <CardLayout handleClick={handleClick} active={active}>
      <Stack spacing={2}>
        <ContainerTitle base title={title} Icon={Icon} />
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <BigText color="var(--mui-palette-text4-main)">{mainText}</BigText>
          {extra && (
            <Box
              sx={{
                backgroundColor: "var(--mui-palette-grey-200)",
                padding: "4px 8px",
                color: "var(--mui-palette-warning-main)",
                borderRadius: "8px"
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

export default function MainCards({
  activeCard,
  setActiveCard,
  bankCash,
  employeeStats
}: {
  activeCard?: string;
  setActiveCard?: (card: string) => void;
  bankCash?: AnalyticsBankCashInterface | null;
  employeeStats?: { total_employees: number; sum_of_salaries: number } | null;
}) {
  const cards = useMemo(
    () => [
      {
        title: "Банковский счет",
        Icon: <BankIcon />,
        mainText: `${bankCash?.data?.bank_total?.toLocaleString() ?? 0} сом`,
        date: "Обновлен: 14:45 10.02.2025",
        key: "bank",
        handleClick: () => {
          setActiveCard?.("bank");
        }
      },
      {
        title: "Касса",
        Icon: <WalletIcon />,
        mainText: `${bankCash?.data?.cash_total?.toLocaleString() ?? 0} сом`,
        date: "Обновлен: 14:45 10.02.2025",
        extra: "+03%",
        key: "cash",
        handleClick: () => {
          setActiveCard?.("cash");
        }
      },
      {
        title: "Общие клиенты",
        Icon: <PeopleIcon />,
        mainText: "367",
        date: "Обновлен: 14:45 10.02.2025",
        extra: "+3",
        key: "clients"
      },
      {
        title: "Сотрудники",
        Icon: <Profile2UserIcon color="var(--mui-palette-text-secondary)" />,
        mainText: `${employeeStats?.sum_of_salaries?.toLocaleString() ?? 0} сом`,
        date: `Всего ${employeeStats?.total_employees?.toLocaleString() ?? 0} сотрудников`,
        key: "sales"
      }
    ],
    [
      bankCash?.data?.bank_total,
      bankCash?.data?.cash_total,
      employeeStats?.sum_of_salaries,
      employeeStats?.total_employees,
      setActiveCard
    ]
  );

  return (
    <Box
      sx={{
        display: "grid",
        gap: "1rem",
        gridTemplateColumns: "repeat(4, 1fr)"
      }}
    >
      {cards.map((i) => (
        <MainCard
          key={i.title}
          title={i.title}
          mainText={i.mainText}
          Icon={i.Icon}
          date={i.date}
          extra={i.extra}
          handleClick={i.handleClick}
          active={activeCard === i.key}
        />
      ))}
    </Box>
  );
}
