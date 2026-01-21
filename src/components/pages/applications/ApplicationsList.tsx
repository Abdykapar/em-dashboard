/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ElementType, ReactElement, useCallback, useEffect } from "react";
import { useApplicationList } from "@/hooks/service/useApplicationList";
import { ApplicationCard } from "./ApplicationsCards";
// import { APPLICATION_STATUSES } from "@/utils/contstants";

export default function ApplicationsList({
  status,
  title,
  Icon,
  Actions
}: {
  status: string;
  title: string;
  Icon: ReactElement;
  Actions?: ElementType;
}) {
  const { fetch, data, currentPage, hasNext } = useApplicationList(false);
  const fetchData = useCallback(() => fetch({ status }), [status, fetch]);

  const loadMore = useCallback(() => {
    fetch({ status, append: true, page: currentPage + 1 });
  }, []);

  //   const data = useMemo(() => {
  //     switch (status) {
  //       case APPLICATION_STATUSES.APPROVED:
  //         return approved;
  //       case APPLICATION_STATUSES.PENDING:
  //         return pending;
  //       case APPLICATION_STATUSES.ARCHIVED:
  //         return archived;
  //       case APPLICATION_STATUSES.REJECTED:
  //         return rejected;
  //     }
  //   }, [approved, archived, pending, rejected, status]);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <ApplicationCard
      title={title}
      subtitle={`${data?.length} док`}
      data={data}
      Icon={Icon}
      hasNext={hasNext}
      loadMore={loadMore}
      Actions={Actions ? (props: any) => <Actions {...props} fetchData={fetchData} /> : undefined}
    />
  );
}
