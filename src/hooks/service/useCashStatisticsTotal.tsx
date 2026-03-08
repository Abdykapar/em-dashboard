/* eslint-disable @typescript-eslint/no-explicit-any */
import { analyticsCashStatisticsTotal, AnalyticsInterface } from "@/services/analytics.service";
import { useEffect, useState } from "react";

export function useCashStatisticsTotal(initialize: boolean = false) {
  const [data, setData] = useState<AnalyticsInterface | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: any) => {
    setIsLoading(true);
    analyticsCashStatisticsTotal(params)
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
