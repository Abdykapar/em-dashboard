/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import BackButton from "@/components/elements/buttons/BackButton";
import { BigText } from "@/components/elements/Texts";
import BankIcon from "@/components/icons/BankIcon";
import WalletIcon from "@/components/icons/WalletIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { useBankDocuments } from "@/hooks/service/useBankDocuments";
import { useBankStatistics } from "@/hooks/service/useBankStatistics";
import { useCashDocuments } from "@/hooks/service/useCashDocuments";
import { useCashStatistics } from "@/hooks/service/useCashStatistics";
import { compactFormatter, FormatNumberWithSpaces } from "@/utils/helpers";
import { Box, IconButton, Stack } from "@mui/material";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo } from "react";

function DetailCard({
  dataSource,
  startDate,
  endDate,
}: {
  dataSource: any[] | null;
  startDate: Date;
  endDate: Date;
}) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <BigText>
          Жунал банковских документов за период с {startDate.toLocaleDateString("ru-RU")} по{" "}
          {endDate.toLocaleDateString("ru-RU")}
        </BigText>
        {/* <Box>
          <BaseText>ОсОО “Нуркелди курулуш” Супара</BaseText>
          <BaseText>
            Банковский счет: 109036480900168, в ФОАО “Оптима банк” (KGS)
          </BaseText>
        </Box> */}

        <table className="analytics-table">
          <thead>
            <tr
              style={{
                color: "var(--mui-palette-info-main)",
                borderBottom: "0.5px solid var(--mui-palette-border-main)"
              }}
            >
              <th style={{ textAlign: "left" }}>Документ</th>
              <th style={{ textAlign: "left" }}>Дата</th>
              <th style={{ textAlign: "left" }}>Контрагент</th>
              <th style={{ textAlign: "left" }}>Корр счет</th>
              <th style={{ textAlign: "left" }}>Приход</th>
              <th style={{ textAlign: "left" }}>Расход</th>
            </tr>
          </thead>
          <tbody>
            {dataSource?.map((item: any) => (
              <tr
                key={item.id}
                style={{
                  borderBottom: "0.5px solid var(--mui-palette-border-main)"
                }}
              >
                <td>{item.type}</td>
                <td>{item.date}</td>
                <td>{item.counterparty}</td>
                <td>-</td>
                <td>
                  {FormatNumberWithSpaces(item.income)} {item.currency ?? "KGS"}
                </td>
                <td>
                  {FormatNumberWithSpaces(item.expense)} {item.currency ?? "KGS"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Stack>
    </CardLayout>
  );
}

export default function AnalyticsDetail() {
  const { data, fetch } = useBankDocuments();
  const { data: dataCash, fetch: fetchCashDocuments } = useCashDocuments();
  const { data: bankStatistics, fetch: fetchBank } = useBankStatistics();
  const { data: cashStatistics, fetch: fetchCash } = useCashStatistics();
  const params = useParams();
  const query = useSearchParams();
  const source = query.get("source");
  const router = useRouter();

  const date = useMemo(() => {
    return new Date();
  }, []);
  const startDate = useMemo(() => {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }, [date]);
  const endDate = useMemo(() => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0);
  }, [date]);

  const dataSource = useMemo(() => {
    if (params.type === "bank") return data?.data?.documents ?? [];
    else if (params.type === "cash")
      return (
        dataCash?.data?.documents?.map((doc: any) => ({
          ...doc,
          income: doc?.type === "ПКО" ? doc.amount : 0,
          expense: doc?.type === "РКО" ? doc.amount : 0
        })) ?? []
      );
    else return null;
  }, [data, dataCash, params.type]);

  const statistics = useMemo(() => {
    const data: any = params.type === "bank" ? bankStatistics : cashStatistics;
    return (
      data?.data?.months.find((m: any) => m.month === date.getMonth()) || null
    );
  }, [bankStatistics, cashStatistics, date, params.type]);

  useEffect(() => {
    if (params.type === "bank") {
      fetchBank({ data_source_id: source || "", year: date.getFullYear() });
      if (source)
        fetch({
          data_source_id: source || "",
          startdate: startDate.toISOString().split("T")[0],
          enddate: endDate.toISOString().split("T")[0],
        });
    } else if (params.type === "cash") {
      fetchCash({ data_source_id: source || "", year: date.getFullYear() });
      if (source)
        fetchCashDocuments({
          data_source_id: source || "",
          startdate: startDate.toISOString().split("T")[0],
          enddate: endDate.toISOString().split("T")[0],
        });
    }
  }, []);

  return (
    <Stack spacing={2}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <BackButton link={`/analytics`} />

        <Box sx={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
          <Box sx={{ display: "flex", gap: "1rem" }}>
            <Box sx={{ color: "green.main" }}>
              п: {compactFormatter.format(statistics?.income || 0)}
            </Box>
            <Box sx={{ color: "red.main" }}>
              р: {compactFormatter.format(statistics?.expense || 0)}
            </Box>
            <Box sx={{ color: "info.main" }}>
              м: {compactFormatter.format(statistics?.profit || 0)}
            </Box>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              onClick={() => router.push(`/analytics/bank?source=${source}`)}
            >
              <BankIcon
                color={
                  params.type === "bank"
                    ? "var(--mui-palette-info-main)"
                    : "var(--mui-palette-text-primary)"
                }
              />
            </IconButton>
            <IconButton
              onClick={() => router.push(`/analytics/cash?source=${source}`)}
            >
              <WalletIcon
                color={
                  params.type === "cash"
                    ? "var(--mui-palette-info-main)"
                    : "var(--mui-palette-text-primary)"
                }
              />
            </IconButton>
          </Box>
        </Box>
      </Box>

      <DetailCard
        dataSource={dataSource}
        startDate={startDate}
        endDate={endDate}
      />
    </Stack>
  );
}
