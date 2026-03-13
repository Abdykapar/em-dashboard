/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  analyticsApartmentSales,
  AnalyticsApartmentSalesInterface,
} from "@/services/analytics.service";
import { useEffect, useState } from "react";

export function useApartmentSales(initialize: boolean = false) {
  const [data, setData] = useState<AnalyticsApartmentSalesInterface | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: any) => {
    setIsLoading(true);
    analyticsApartmentSales(params)
      .then((res) => {
        setData(res);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData();
  }, []);

  return { data, fetch: getData, isLoading };
}
