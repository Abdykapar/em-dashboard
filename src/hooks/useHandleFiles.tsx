import { createDocument } from "@/services/document.service";
import { enqueueSnackbar } from "notistack";
import { useCallback } from 'react';

export default function useHandleFiles() {
  const uploadFile = useCallback(async (file: File) => {
    const maxSizeBytes = 5 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      enqueueSnackbar("File size exceeds 5MB", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      throw new Error("File size exceeds 5MB");
    }
    try {
      const fd = new FormData();
      fd.append("file", file);

      return await createDocument(fd);
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Error on image upload", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    }
  }, []);

  return {
    uploadFile,
  };
}
