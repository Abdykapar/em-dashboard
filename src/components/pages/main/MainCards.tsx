/* eslint-disable @typescript-eslint/no-explicit-any */
import ContainerTitle from "@/components/elements/ContainerTitle";
import { BaseText2, BigText } from "@/components/elements/Texts";
import BankIcon from "@/components/icons/BankIcon";
import EyeSlashIcon from "@/components/icons/EyeSlashIcon";
import PeopleIcon from "@/components/icons/PeopleIcon";
import Profile2UserIcon from "@/components/icons/Profile2UserIcon";
import TwotoneEye from "@/components/icons/TwotoneEye";
import WalletIcon from "@/components/icons/WalletIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { useAppSelector } from "@/store/hooks";
import { Box, IconButton, Stack } from "@mui/material";
import React, { ReactNode, useMemo } from "react";
import { useLocalStorage } from "usehooks-ts";

function MainCard({
  title,
  mainText,
  Icon,
  date,
  extra,
  active,
  handleClick,
  showEye = false,
  id,
}: {
  title: string;
  mainText: string;
  Icon: ReactNode;
  date: string;
  extra?: string;
  handleClick?: () => void;
  active: boolean;
  showEye?: boolean;
  id: string;
}) {
  const [showBankCash, setShowBankCash] = useLocalStorage(
    `show-bank-cash-${id}`,
    true,
  );
  return (
    <CardLayout handleClick={handleClick} active={active}>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <ContainerTitle base title={title} Icon={Icon} />
          {showEye && (
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                setShowBankCash((prev) => !prev);
              }}
            >
              {showBankCash ? (
                <TwotoneEye />
              ) : (
                <EyeSlashIcon color="var(--mui-palette-red-main)" />
              )}
            </IconButton>
          )}
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <BigText color="var(--mui-palette-text4-main)">
            {showBankCash ? mainText : "--------"}
          </BigText>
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

export default function MainCards({
  activeCard,
  setActiveCard,
  bankCash,
  employeeStats,
  totalClients,
  source,
}: {
  activeCard?: string;
  setActiveCard?: (card: string) => void;
  bankCash?: any;
  employeeStats?: { total_employees: number; sum_of_salaries: number } | null;
  totalClients?: number;
  source?: any;
}) {
  const syncData = useAppSelector((state) => state.user.syncData);
  const currentUser = useAppSelector((state) => state.user.currentUser);

  const { cashAmountDate, clientsDate } = useMemo(() => {
    let cashAmountSyncDate, clientsSyncDate;
    const syncSources = syncData?.results;
    cashAmountSyncDate = source?.sync_statuses?.find(
      (status: any) => status.entity_type === "bank_cash_amounts",
    )?.last_sync_at;
    clientsSyncDate = source?.sync_statuses?.find(
      (status: any) => status.entity_type === "clients",
    )?.last_sync_at;
    if (syncSources) {
      const cashAmountSync = syncSources?.sync_statuses?.find(
        (status: any) => status.integration === "bank_cash_amounts",
      );
      if (cashAmountSync.status === "success") {
        cashAmountSyncDate = syncData.finished_at;
      }
      const clientsSync = syncSources?.sync_statuses?.find(
        (status: any) => status.integration === "clients",
      );
      if (clientsSync.status === "success") {
        clientsSyncDate = syncData.finished_at;
      }
    }
    return {
      cashAmountDate: cashAmountSyncDate
        ? new Date(cashAmountSyncDate).toLocaleString()
        : "",
      clientsDate: clientsSyncDate
        ? new Date(clientsSyncDate).toLocaleString()
        : "",
    };
  }, [source?.sync_statuses, syncData]);

  const cards = useMemo(
    () => [
      {
        title: "Банковский счет",
        Icon: <BankIcon />,
        mainText: `${bankCash?.data?.bank_total?.toLocaleString() ?? 0} сом`,
        date: `Обновлен: ${cashAmountDate}`,
        key: "bank",
        handleClick: () => {
          setActiveCard?.("bank");
        },
        showEye: true,
      },
      {
        title: "Касса",
        Icon: <WalletIcon />,
        mainText: `${bankCash?.data?.cash_total?.toLocaleString() ?? 0} сом`,
        date: `Обновлен: ${cashAmountDate}`,
        key: "cash",
        handleClick: () => {
          setActiveCard?.("cash");
        },
        showEye: true,
      },
      {
        title: "Клиенты",
        Icon: <PeopleIcon />,
        mainText: `${totalClients?.toLocaleString() ?? 0}`,
        date: `Обновлен: ${clientsDate}`,
        key: "clients",
      },
      {
        title: "Сотрудники",
        Icon: <Profile2UserIcon color="var(--mui-palette-text-secondary)" />,
        mainText: `${employeeStats?.sum_of_salaries?.toLocaleString() ?? 0} сом`,
        date: `Всего ${employeeStats?.total_employees?.toLocaleString() ?? 0} сотрудников`,
        key: "sales",
      },
    ],
    [
      bankCash?.data?.bank_total,
      bankCash?.data?.cash_total,
      employeeStats?.sum_of_salaries,
      employeeStats?.total_employees,
      setActiveCard,
      totalClients,
    ],
  );

  return (
    <Box
      sx={{
        display: "grid",
        gap: "1rem",
        gridTemplateColumns: "repeat(4, 1fr)",
      }}
    >
      {cards.map((i) => (
        <MainCard
          key={i.title}
          id={`${i.key}-${currentUser?.id ?? "unknown"}`}
          title={i.title}
          mainText={i.mainText}
          Icon={i.Icon}
          date={i.date}
          handleClick={i.handleClick}
          active={activeCard === i.key}
          showEye={i.showEye}
        />
      ))}
    </Box>
  );
}
