/* eslint-disable @typescript-eslint/no-explicit-any */
import { analyticsEmployeeStats } from "@/services/analytics.service";
import { useEffect, useState } from "react";

export function useEmployeeStats(initialize: boolean = false) {
  const [data, setData] = useState<{ total_employees: number; sum_of_salaries: number } | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: any) => {
    setIsLoading(true);
    analyticsEmployeeStats(params)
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
