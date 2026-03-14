import { createDocument, deleteDocument } from "@/services/document.service";
import { enqueueSnackbar } from "notistack";
import { useCallback } from "react";

export default function useHandleFiles() {
  const uploadFile = useCallback(async (file: File) => {
    const maxSizeBytes = 5 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      enqueueSnackbar("File size exceeds 5MB", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      throw new Error("File size exceeds 5MB");
    }
    const fd = new FormData();
    fd.append("file", file);

    return await createDocument(fd);
  }, []);

  const deleteFile = useCallback(async (id: string) => {
    try {
      await deleteDocument(id);
      enqueueSnackbar("Файл успешно удален", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении файла", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }
  }, []);

  return {
    uploadFile,
    deleteFile,
  };
}
