/* eslint-disable @typescript-eslint/no-explicit-any */

import { ApartmentLayout, apartmentOptionsList } from "@/services/apartment.service";

import { useEffect, useState } from "react";

export function useApartmentOptionsList(initialize: boolean = true) {
  const [data, setData] = useState<ApartmentLayout[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = () => {
    setIsLoading(true);
    apartmentOptionsList()
      .then((res: any) => {
        setData(res?.results);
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
