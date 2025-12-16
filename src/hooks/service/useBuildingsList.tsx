/* eslint-disable @typescript-eslint/no-explicit-any */
import { buildingsList } from "@/services/building.service";
import { useEffect, useState } from "react";

export function useBuildingsList(initialize: boolean = true) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = () => {
    setIsLoading(true);
    buildingsList()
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
