/* eslint-disable @typescript-eslint/no-explicit-any */
import { AnalyticsBankCashInterface, analyticsBankCashTotal } from "@/services/analytics.service";
import { useEffect, useState } from "react";

export function useBankCashTotal(initialize: boolean = false) {
  const [data, setData] = useState<AnalyticsBankCashInterface | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: any) => {
    setIsLoading(true);
    analyticsBankCashTotal(params)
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
