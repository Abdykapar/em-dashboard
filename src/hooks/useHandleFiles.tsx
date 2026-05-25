import { createDocument, deleteDocument } from "@/services/document.service";
import { enqueueSnackbar } from "notistack";
import { useCallback, useState } from "react";
const maxSizeBytes = 5 * 1024 * 1024;

export default function useHandleFiles(fileSize = maxSizeBytes) {
  const [deleting, setDeleting] = useState(false);
  const uploadFile = useCallback(async (file: File) => {
    if (file.size > fileSize) {
      enqueueSnackbar("File size exceeds 5MB", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      throw new Error("File size exceeds 5MB");
    }
    const fd = new FormData();
    fd.append("file", file);

    return await createDocument(fd);
  }, []);

  const deleteFile = useCallback(async (id: string) => {
    try {
      setDeleting(true);
      await deleteDocument(id);
      enqueueSnackbar("Файл успешно удален", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      return true;
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении файла", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setDeleting(false);
    }
  }, []);

  return {
    uploadFile,
    deleteFile,
    deleting
  };
}
