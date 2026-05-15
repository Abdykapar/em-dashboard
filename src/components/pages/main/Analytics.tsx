/* eslint-disable @typescript-eslint/no-explicit-any */
import SelectObjects from "@/components/elements/SelectObjects";
import { Stack } from "@mui/material";
import React, { useMemo } from "react";
import MainCards from "./MainCards";
import MainCharts from "./MainCharts";
import AnalyticsBottomCards from "../analytics/AnalyticsBottomCards";
import useAnalyticsHook from "@/hooks/useAnalyticsHook";
import { useApartmentSales } from "@/hooks/service/useApartmentSales";
import { useClientsList } from "@/hooks/service/useClientsList";
import { useSourceList } from "@/hooks/service/useSourceList";
import { BuildingInterface } from "@/services/building.service";

export default function Analytics() {
  const {
    data,
    bankCash,
    employeeStats,
    handleSelect,
    handleAvtiveCard,
    activeCard,
    building,
  } = useAnalyticsHook();

  const { data: apartmentSalesData, fetch: fetchApartmentSales } =
    useApartmentSales(true);
  const { count, fetch: fetchClients } = useClientsList();
  const { data: sources } = useSourceList();
  const options = (sources ?? []) as BuildingInterface[];

  const onHandleSelect = (building: any) => {
    handleSelect(building);

    fetchClients({ data_source: building?.id });
    fetchApartmentSales({ data_source_id: building?.id });
  };

  const currentSource = useMemo(() => {
    return options.find((option) => option.id === building?.id) ?? options[0];
  }, [building, options]);

  console.log("bank cash", bankCash);

  return (
    <Stack spacing={2}>
      <SelectObjects options={options} handleSelect={onHandleSelect} />
      <MainCards
        employeeStats={employeeStats}
        bankCash={bankCash}
        activeCard={activeCard || ""}
        setActiveCard={handleAvtiveCard}
        totalClients={count}
        source={currentSource ?? {}}
      />
      <MainCharts data={{ bankStatistics: data }} />
      <AnalyticsBottomCards
        apartmentSalesData={apartmentSalesData}
        data={data}
        source={building?.id || ""}
        activeCard={activeCard}
      />
    </Stack>
  );
}
