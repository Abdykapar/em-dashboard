/* eslint-disable @typescript-eslint/no-explicit-any */

import { salesFunnelStatusCount } from "@/services/sales-funnels.service";

import { useEffect, useState } from "react";

export function useSalesFunnelStatusCount(initialize: boolean = true) {
  const [data, setData] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = () => {
    setIsLoading(true);
    salesFunnelStatusCount()
      .then((res: any) => {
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
