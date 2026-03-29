/* eslint-disable @typescript-eslint/no-explicit-any */

import {
  ApartmentOption,
  apartmentOptions,
} from "@/services/apartment.service";

import { useEffect, useState } from "react";

export function useApartmentOptions(initialize: boolean = true) {
  const [data, setData] = useState<ApartmentOption[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: {
    block?: string;
    floor?: number;
    limit?: number;
    offset?: number;
    search?: string;
    data_source?: string;
  }) => {
    setIsLoading(true);
    apartmentOptions(params)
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
