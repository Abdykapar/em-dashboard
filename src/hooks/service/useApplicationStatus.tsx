/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  archiveStaffRequest,
  awaitingStaffRequest,
  updateStaffRequest
} from "@/services/staff-request.service";
import { APPLICATION_STATUSES } from "@/utils/contstants";
import handleApiError from "@/utils/handleApiError";
import { enqueueSnackbar } from "notistack";
import { useCallback, useState } from "react";

export default function useApplicationStatus(
  item: any,
  setApprovedData?: any,
  setPendingData?: any,
  setRejectedData?: any,
  setArchivedData?: any,
  setAwaitingData?: any
) {
  const [isLoading, setIsLoading] = useState(false);

  const handleStatus = useCallback(
    (status: string) => {
      setIsLoading(true);
      return updateStaffRequest({ status }, item.id)
        .then(() => {
          enqueueSnackbar("Заявка успешно обновлена", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" }
          });

          if (status === APPLICATION_STATUSES.APPROVED) {
            setApprovedData((s: any) => [...s, { ...item, status: APPLICATION_STATUSES.APPROVED }]);
            setPendingData((s: any) => s.filter((d: any) => d.id !== item.id));
          } else if (status === APPLICATION_STATUSES.REJECTED) {
            if (item.status === APPLICATION_STATUSES.AWAITING_FOR_APPROVAL) {
              setAwaitingData((s: any) => s.filter((d: any) => d.id !== item.id));
            } else if (item.status === APPLICATION_STATUSES.PENDING) {
              setPendingData((s: any) => s.filter((d: any) => d.id !== item.id));
            }
            setRejectedData((s: any) => [...s, { ...item, status: APPLICATION_STATUSES.REJECTED }]);
          } else if (status === APPLICATION_STATUSES.PENDING) {
            if (item.status === APPLICATION_STATUSES.AWAITING_FOR_APPROVAL) {
              setAwaitingData((s: any) => s.filter((d: any) => d.id !== item.id));
            } else if (item.status === APPLICATION_STATUSES.REJECTED) {
              setRejectedData((s: any) => s.filter((d: any) => d.id !== item.id));
            } else if (item.status === APPLICATION_STATUSES.APPROVED) {
              setApprovedData((s: any) => s.filter((d: any) => d.id !== item.id));
            }
            setPendingData((s: any) => [...s, { ...item, status: APPLICATION_STATUSES.PENDING }]);
          } else if (status === APPLICATION_STATUSES.AWAITING_FOR_APPROVAL) {
            if (item.status === APPLICATION_STATUSES.APPROVED) {
              setApprovedData((s: any) => s.filter((d: any) => d.id !== item.id));
            } else if (item.status === APPLICATION_STATUSES.REJECTED) {
              setRejectedData((s: any) => s.filter((d: any) => d.id !== item.id));
            }
            setAwaitingData((s: any) => [
              ...s,
              { ...item, status: APPLICATION_STATUSES.AWAITING_FOR_APPROVAL }
            ]);
          }
        })
        .catch((err) => {
          handleApiError(err);
        })
        .finally(() => setIsLoading(false));
    },
    [item, setApprovedData, setAwaitingData, setPendingData, setRejectedData]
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

  const handleAwaiting = useCallback(() => {
    setIsLoading(true);
    awaitingStaffRequest(item.id)
      .then(() => {
        enqueueSnackbar("Заявка успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });

        setPendingData((s: any) => s.filter((d: any) => d.id !== item.id));
        setAwaitingData((s: any) => [...s, { ...item, status: APPLICATION_STATUSES.AWAITING_FOR_APPROVAL }]);
      })
      .catch((err) => {
        handleApiError(err);
      })
      .finally(() => setIsLoading(false));
  }, [item, setPendingData, setAwaitingData]);

  return {
    handleStatus,
    handleArchive,
    handleAwaiting,
    isLoading
  };
}
