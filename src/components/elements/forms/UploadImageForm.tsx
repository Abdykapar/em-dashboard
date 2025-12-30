"use client";

import { Stack } from "@mui/material";
import React, { useMemo } from "react";
import { useDropzone } from "react-dropzone";
import { ObjectsIconV2 } from "@/components/icons/ObjectsIcon";

export default function UploadImageForm({
  handleImage,
}: {
  handleImage: (images: File[]) => void;
}) {
  const onDrop = React.useCallback(
    (acceptedFiles: File[]) => {
      if (!acceptedFiles || acceptedFiles.length === 0) return;
      handleImage(acceptedFiles);
    },
    [handleImage]
  );
  const { acceptedFiles, getRootProps, getInputProps } = useDropzone({
    onDrop,
  });

  const currentFile = useMemo(() => {
    const first = acceptedFiles[0];
    if (!first) return null;
    return URL.createObjectURL(first);
  }, [acceptedFiles]);

  return (
    <>
      <label
        {...getRootProps({ className: "dropzone" })}
        className="upload-img-form"
      >
        <Stack spacing={1} alignItems={"center"}>
          {!currentFile ? (
            <ObjectsIconV2 />
          ) : (
            <img src={currentFile} style={{ width: "100%" }} alt="Uploaded" />
          )}
          <input {...getInputProps()} />
        </Stack>
      </label>
    </>
  );
}
