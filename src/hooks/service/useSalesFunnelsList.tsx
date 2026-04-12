/* eslint-disable @typescript-eslint/no-explicit-any */

import { salesFunnelList } from "@/services/sales-funnels.service";

import { useEffect, useState } from "react";

export function useSalesFunnelsList(
  params?: {
    manager?: string;
    limit?: number;
    offset?: number;
    status?: string;
  },
  initialize: boolean = true,
) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: {
    manager?: string;
    limit?: number;
    offset?: number;
    status?: string;
  }) => {
    setIsLoading(true);
    salesFunnelList(params)
      .then((res: any) => {
        setData(res.results);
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
