/* eslint-disable @typescript-eslint/no-explicit-any */
import { archiveStaffRequest, updateStaffRequest } from "@/services/staff-request.service";
import { APPLICATION_STATUSES } from "@/utils/contstants";
import handleApiError from "@/utils/handleApiError";
import { enqueueSnackbar } from "notistack";
import { useCallback, useState } from "react";

export default function useApplicationStatus(
  item: any,
  setApprovedData?: any,
  setPendingData?: any,
  setRejectedData?: any,
  setArchivedData?: any
) {
  const [isLoading, setIsLoading] = useState(false);

  const handleStatus = useCallback(
    (status: string) => {
      setIsLoading(true);
      updateStaffRequest({ status }, item.id)
        .then(() => {
          enqueueSnackbar("Заявка успешно обновлена", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" }
          });

          if (status === APPLICATION_STATUSES.APPROVED) {
            setApprovedData((s: any) => [...s, { ...item, status: APPLICATION_STATUSES.APPROVED }]);
            setPendingData((s: any) => s.filter((d: any) => d.id !== item.id));
          } else if (status === APPLICATION_STATUSES.REJECTED) {
            setRejectedData((s: any) => [...s, { ...item, status: APPLICATION_STATUSES.REJECTED }]);
            setPendingData((s: any) => s.filter((d: any) => d.id !== item.id));
          } else if (status === APPLICATION_STATUSES.PENDING) {
            if (item.status === APPLICATION_STATUSES.APPROVED) {
              setApprovedData((s: any) => s.filter((d: any) => d.id !== item.id));
            } else {
              setRejectedData((s: any) => s.filter((d: any) => d.id !== item.id));
            }
            setPendingData((s: any) => [...s, { ...item, status: APPLICATION_STATUSES.PENDING }]);
          }
        })
        .catch((err) => {
          handleApiError(err);
        })
        .finally(() => setIsLoading(false));
    },
    [item, setApprovedData, setPendingData, setRejectedData]
  );

  const handleArchive = useCallback(() => {
    setIsLoading(true);
    archiveStaffRequest(item.id)
      .then(() => {
        enqueueSnackbar("Заявка успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });

        setApprovedData((s: any) => s.filter((d: any) => d.id !== item.id));
        setArchivedData((s: any) => [...s, { ...item, status: APPLICATION_STATUSES.ARCHIVED }]);
      })
      .catch((err) => {
        handleApiError(err);
      })
      .finally(() => setIsLoading(false));
  }, [item, setApprovedData, setArchivedData]);

  return {
    handleStatus,
    handleArchive,
    isLoading
  };
}
