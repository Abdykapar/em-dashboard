/* eslint-disable @typescript-eslint/no-explicit-any */

import { salesFunnelCommentsList } from "@/services/sales-funnels.service";

import { useEffect, useState } from "react";

export function useSalesFunnelsCommentsList(
  id: string,
  params?: {
    limit?: number;
    offset?: number;
  },
  initialize: boolean = true,
) {
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: { limit?: number; offset?: number }) => {
    setIsLoading(true);
    salesFunnelCommentsList(id, params)
      .then((res: any) => {
        setData(res.results);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize && id) getData(params);
  }, []);

  return { data, fetch: getData, isLoading };
}
