/* eslint-disable @typescript-eslint/no-explicit-any */
import { analyticsExpectedPaid } from "@/services/analytics.service";
import { useEffect, useState } from "react";

export function useExpectedPaid(initialize: boolean = false, params?: any) {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params: any) => {
    setIsLoading(true);
    analyticsExpectedPaid(params)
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
