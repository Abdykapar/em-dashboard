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
  const { data: apartments, fetch: fetchApartments } = useApartmentsList();
  const [value, setValue] = useState<any>(null);

  useEffect(() => {
    if (!value?.tab) {
      const first: any = data?.[0];
      setValue({
        ...value,
        tab: first ? { name: first.name, value: first.id } : null,
      });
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
          apartments,
        },
        setValue,
      }}
    >
      {children}
    </SinglePageContext.Provider>
  );
}
