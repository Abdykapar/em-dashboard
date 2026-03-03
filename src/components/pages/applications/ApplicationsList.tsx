/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ElementType, ReactElement, useCallback, useEffect } from "react";
import ApplicationCard from "./ApplicationCard";
import { Box } from "@mui/material";

export default function ApplicationsList({
  title,
  Icon,
  Actions,
  fetch,
  hasNext,
  currentPage,
  data,
  setData,
  count,
  style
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
  count: number;
  style?: any;
}) {
  const loadMore = useCallback(() => {
    fetch({ append: true, page: currentPage + 1 });
  }, [currentPage, fetch]);

  useEffect(() => {
    fetch?.();
  }, []);

  return (
    <Box sx={{ width: "368px", ...style }}>
      <ApplicationCard
        title={title}
        subtitle={`${count} док`}
        data={data}
        Icon={Icon}
        hasNext={hasNext}
        loadMore={loadMore}
        setData={setData}
        Actions={Actions ? (props: any) => <Actions {...props} /> : undefined}
      />
    </Box>
  );
}
