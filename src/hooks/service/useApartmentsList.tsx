/* eslint-disable @typescript-eslint/no-explicit-any */

import { apartmentsList } from "@/services/apartment.service";

import { useEffect, useState } from "react";

export function useApartmentsList(initialize: boolean = true) {
  const [data, setData] = useState(null);
  const [count, setCount] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: {
    building?: string;
    floor?: number;
    limit?: number;
    offset?: number;
    page?: number;
    pageSize?: number;
    room?: number;
    search?: string;
    status?: string;
    data_source?: string;
  }) => {
    const { page = 0, pageSize = 10, limit, offset, ...rest } = params ?? {};
    const requestLimit = limit ?? pageSize;
    const requestOffset = offset ?? page * requestLimit;

    setCurrentPage(Math.floor(requestOffset / requestLimit) + 1);
    setIsLoading(true);
    apartmentsList({
      ...rest,
      limit: requestLimit,
      offset: requestOffset,
      status: rest?.status === "all" ? "" : rest?.status,
    })
      .then((res: any) => {
        setData(res.results);
        setCount(res.count);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData();
  }, []);

  return { data, fetch: getData, isLoading, count, currentPage };
}
