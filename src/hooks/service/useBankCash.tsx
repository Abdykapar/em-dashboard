/* eslint-disable @typescript-eslint/no-explicit-any */
import { analyticsBankCash, AnalyticsBankCashInterface } from "@/services/analytics.service";
import { useEffect, useState } from "react";

export function useBankCash(initialize: boolean = false) {
  const [data, setData] = useState<AnalyticsBankCashInterface | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: any) => {
    setIsLoading(true);
    analyticsBankCash(params)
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
