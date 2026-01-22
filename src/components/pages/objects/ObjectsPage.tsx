/* eslint-disable @typescript-eslint/no-explicit-any */
import { useApartmentsList } from "@/hooks/service/useApartmentsList";
import { useBuildingsList } from "@/hooks/service/useBuildingsList";
import SinglePageContext from "@/utils/context/SinglePageContext";
import React, { useEffect, useState } from "react";

export default function ObjectsPage({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data, fetch } = useBuildingsList();
  const { data: apartments, fetch: fetchApartments } = useApartmentsList(false);
  const [value, setValue] = useState<any>(null);

  useEffect(() => {
    if (!value?.tab && data) {
      const first: any = data?.[0];
      const tab = { name: first?.name, value: first?.id };
      setValue({
        ...value,
        tab: first ? tab : null,
        apartmentParams: {
          ...(value?.apartmentParams ?? {}),
          building: tab.value,
          status: "all"
        }
      });
      fetchApartments({ ...value?.apartmentParams, building: tab.value });
    }
  }, [data]);
  return (
    <SinglePageContext.Provider
      value={{
        value: {
          ...value,
          buildings: data,
          fetchBuildings: fetch,
          fetchApartments,
          apartments
        },
        setValue
      }}
    >
      {children}
    </SinglePageContext.Provider>
  );
}
