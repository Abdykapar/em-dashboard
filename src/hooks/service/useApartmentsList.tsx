/* eslint-disable @typescript-eslint/no-explicit-any */

import { apartmentsList } from "@/services/apartment.service";

import { useEffect, useState } from "react";

export function useApartmentsList(initialize: boolean = true) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: {
    building?: string;
    floor?: number;
    limit?: number;
    offset?: number;
    room?: number;
    search?: string;
    status?: string;
    data_source?: string;
  }) => {
    setIsLoading(true);
    apartmentsList({
      ...params,
      status: params?.status === "all" ? "" : params?.status,
    })
      .then((res: any) => {
        setData(res.results);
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
