/* eslint-disable @typescript-eslint/no-explicit-any */

import { salesFunnelById } from "@/services/sales-funnels.service";

import { useEffect, useState } from "react";

export function useSalesFunnelsById(id: string, initialize: boolean = true) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (id: string) => {
    setIsLoading(true);
    salesFunnelById(id)
      .then((res: any) => {
        setData(res.results);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData(id);
  }, []);

  return { data, fetch: getData, isLoading };
}
