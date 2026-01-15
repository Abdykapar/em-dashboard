import React, { ReactElement } from "react";
import ApplicationsCards from "./ApplicationsCards";
import { useApplicationList } from "@/hooks/service/useApplicationList";

export default function ApplicationsList({
  status,
  title,
  Icon,
  Actions
}: {
  status: string;
  title: string;
  Icon: ReactElement;
  Actions: ReactElement;
}) {
  const { data, fetch } = useApplicationList();
  return (
    <ApplicationsCards
      data={data}
      title={title}
      subtitle={`${data.length} док`}
      Icon={Icon}
      Actions={Actions}
    />
  );
}
