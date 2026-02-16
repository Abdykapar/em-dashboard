/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ElementType, ReactElement, useCallback, useEffect } from "react";
import { ApplicationCard } from "./ApplicationsCards";

export default function ApplicationsList({
  title,
  Icon,
  Actions,
  fetch,
  hasNext,
  currentPage,
  data,
  setData
}: {
  status: string;
  title: string;
  Icon: ReactElement;
  Actions?: ElementType;
  hasNext: boolean;
  currentPage: number;
  data: any;
  fetch: (params?: any) => void;
  setData?: (params: any) => void;
}) {
  const loadMore = useCallback(() => {
    fetch({ append: true, page: currentPage + 1 });
  }, [currentPage, fetch]);

  useEffect(() => {
    fetch?.();
  }, []);

  return (
    <ApplicationCard
      title={title}
      subtitle={`${data?.length} док`}
      data={data}
      Icon={Icon}
      hasNext={hasNext}
      loadMore={loadMore}
      setData={setData}
      Actions={Actions ? (props: any) => <Actions {...props} /> : undefined}
    />
  );
}
