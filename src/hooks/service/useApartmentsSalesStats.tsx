/* eslint-disable @typescript-eslint/no-explicit-any */
import { apartmentSalesStats } from "@/services/apartment.service";
import { useEffect, useState } from "react";

export function useApartmentsSalesStats(initialize: boolean = false, params?: any) {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params: any) => {
    setIsLoading(true);
    apartmentSalesStats(params)
      .then((res) => {
        setData(res);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData(params);
  }, []);

  return { data, fetch: getData, isLoading };
}
