import SelectObjects from "@/components/elements/SelectObjects";
import { Stack } from "@mui/material";
import React, { useCallback, useEffect, useMemo } from "react";
import MainCards from "./MainCards";
import MainCharts from "./MainCharts";
import AnalyticsBottomCards from "../analytics/AnalyticsBottomCards";
import { useBankStatistics } from "@/hooks/service/useBankStatistics";
import { BuildingInterface } from "@/services/building.service";
import { useCashStatistics } from "@/hooks/service/useCashStatistics";
import { useBankCash } from "@/hooks/service/useBankCash";

export default function Analytics() {
  const { data: bankStatistics, fetch: fetchBank } = useBankStatistics();
  const { data: cashStatistics, fetch: fetchCash } = useCashStatistics();
  const { data: bankCashStatistics, fetch: fetchBankCash } = useBankCash();
  const [activeCard, setActiveCard] = React.useState<string | undefined>("bank");
  const [building, setBuilding] = React.useState<BuildingInterface | null>(null);

  const year = new Date().getFullYear();

  useEffect(() => {
    fetchBankCash({ data_source_id: building?.id || "" });
    if (activeCard === "cash") fetchCash({ data_source_id: "", year });
    else fetchBank({ data_source_id: "", year });
  }, []);

  const handleSelect = useCallback(
    (building?: BuildingInterface | null) => {
      setBuilding(building || null);
      if (activeCard === "cash") fetchCash({ data_source_id: building?.id, year });
      else fetchBank({ data_source_id: building?.id, year: year });
      fetchBankCash({ data_source_id: building?.id || "" });
    },
    [activeCard, fetchBank, fetchBankCash, fetchCash, year]
  );

  const handleAvtiveCard = useCallback(
    (card: string) => {
      setActiveCard(card || undefined);
      if (card === "cash") fetchCash({ data_source_id: building?.id, year });
      else fetchBank({ data_source_id: building?.id, year: year });
    },
    [fetchBank, fetchCash, building, year]
  );

  const data = useMemo(
    () => (activeCard === "bank" ? bankStatistics : cashStatistics),
    [activeCard, bankStatistics, cashStatistics]
  );

  return (
    <Stack spacing={2}>
      <SelectObjects handleSelect={handleSelect} />
      <MainCards
        bankCash={bankCashStatistics}
        activeCard={activeCard || ""}
        setActiveCard={handleAvtiveCard}
      />
      <MainCharts data={{ bankStatistics: data }} />
      <AnalyticsBottomCards data={data} source={building?.id || ""} activeCard={activeCard} />
    </Stack>
  );
}
