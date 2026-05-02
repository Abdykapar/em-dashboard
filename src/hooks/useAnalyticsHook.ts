import { BuildingInterface } from "@/services/building.service";
import React, { useCallback, useEffect, useMemo } from "react";
import { useBankStatistics } from "./service/useBankStatistics";
import { useCashStatistics } from "./service/useCashStatistics";
import { useCashStatisticsTotal } from "./service/useCashStatisticsTotal";
import { useBankStatisticsTotal } from "./service/useBankStatisticsTotal";
import { useBankCashTotal } from "./service/useBankCashTotal";
import { useEmployeeStats } from "./service/useEmployeeStats";
import { useBankCash } from "./service/useBankCash";

export default function useAnalyticsHook() {
  const { data: bankStatistics, fetch: fetchBank } = useBankStatistics();
  const { data: cashStatistics, fetch: fetchCash } = useCashStatistics();
  const { data: cashStatisticsTotal, fetch: fetchCashTotal } =
    useCashStatisticsTotal();
  const { data: bankStatisticsTotal, fetch: fetchBankTotal } =
    useBankStatisticsTotal();
  const { data: bankCashStatisticsTotal, fetch: fetchBankCashTotal } =
    useBankCashTotal();
  const { data: employeeStats, fetch: fetchEmployeeStats } = useEmployeeStats();
  const { data: bankCashStatistics, fetch: fetchBankCash } = useBankCash();
  const [activeCard, setActiveCard] = React.useState<string | undefined>(
    "bank",
  );
  const [building, setBuilding] = React.useState<BuildingInterface | null>(
    null,
  );

  const year = new Date().getFullYear();

  useEffect(() => {
    if (!building) {
      fetchBankCashTotal();
      if (activeCard === "cash") fetchCashTotal({ year });
      else fetchBankTotal({ year });
    } else {
      fetchBankCash({ data_source_id: building?.id || "" });
      if (activeCard === "cash")
        fetchCash({ data_source_id: building?.id, year });
      else fetchBank({ data_source_id: building?.id, year });
    }
    fetchEmployeeStats();
  }, []);

  const handleSelect = useCallback(
    (building?: BuildingInterface | null) => {
      setBuilding(building || null);
      if (!building) return;
      if (activeCard === "cash")
        fetchCash({ data_source_id: building?.id, year });
      else fetchBank({ data_source_id: building?.id, year: year });
      fetchBankCash({ data_source_id: building?.id || "" });
    },
    [activeCard, fetchBank, fetchBankCash, fetchCash, year],
  );

  const handleAvtiveCard = useCallback(
    (card: string) => {
      setActiveCard(card || undefined);
      if (!building) {
        if (activeCard === "cash") fetchCashTotal({ year });
        else fetchBankTotal({ year });
      } else {
        if (card === "cash") fetchCash({ data_source_id: building?.id, year });
        else fetchBank({ data_source_id: building?.id, year: year });
      }
    },
    [
      building,
      activeCard,
      fetchCashTotal,
      year,
      fetchBankTotal,
      fetchCash,
      fetchBank,
    ],
  );

  const data = useMemo(
    () =>
      !building
        ? activeCard === "bank"
          ? bankStatisticsTotal
          : cashStatisticsTotal
        : activeCard === "bank"
          ? bankStatistics
          : cashStatistics,
    [
      activeCard,
      bankStatistics,
      bankStatisticsTotal,
      building,
      cashStatistics,
      cashStatisticsTotal,
    ],
  );

  const bankCash = useMemo(
    () =>
      !building
        ? bankCashStatisticsTotal
        : {
            ...bankCashStatistics,
            data: {
              ...(bankCashStatistics?.data[0] ?? {}),
            },
          },
    [bankCashStatistics, bankCashStatisticsTotal, building],
  );

  return {
    data,
    bankCash,
    employeeStats,
    handleSelect,
    handleAvtiveCard,
    activeCard,
    building,
  };
}
