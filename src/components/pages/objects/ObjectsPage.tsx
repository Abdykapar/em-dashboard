/* eslint-disable @typescript-eslint/no-explicit-any */
import { useApartmentsList } from "@/hooks/service/useApartmentsList";
import { useApartmentsSalesStats } from "@/hooks/service/useApartmentsSalesStats";
import { useSourceList } from "@/hooks/service/useSourceList";
import { BuildingInterface } from "@/services/building.service";
import SinglePageContext from "@/utils/context/SinglePageContext";
import React, { useEffect, useState } from "react";

export default function ObjectsPage({ children }: { children: React.ReactNode }) {
  const {
    data: apartments,
    fetch: fetchApartments,
    count: apartmentsCount,
    currentPage: apartmentsCurrentPage
  } = useApartmentsList(false);
  const { data: salesData, fetch: fetchSalesData } = useApartmentsSalesStats(true);
  const [value, setValue] = useState<any>(null);
  const { data, isLoading } = useSourceList();
  const options = (data ?? []) as BuildingInterface[];

  useEffect(() => {
    fetchApartments();
  }, []);

  return (
    <SinglePageContext.Provider
      value={{
        value: {
          ...value,
          buildings: data,
          fetchBuildings: fetch,
          fetchApartments,
          apartments,
          apartmentsCount,
          apartmentsCurrentPage,
          isSourceLoading: isLoading,
          sourceOptions: options,
          salesData,
          fetchSalesData
        },
        setValue
      }}
    >
      {children}
    </SinglePageContext.Provider>
  );
}
