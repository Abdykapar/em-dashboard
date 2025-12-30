import { createDocument } from "@/services/document.service";
import React, { useCallback } from "react";

export default function useHandleFiles() {
  const uploadFile = useCallback(async (file: File) => {
    try {
      const fd = new FormData();
      fd.append("file", file);

      return await createDocument(fd);
    } catch (err) {
      console.log(err);
    }
  }, []);

  return {
    uploadFile,
  };
}
