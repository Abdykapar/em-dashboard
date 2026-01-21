"use client";

import { Stack } from "@mui/material";
import React, { useMemo } from "react";
import { useDropzone } from "react-dropzone";
import { ObjectsIconV2 } from "@/components/icons/ObjectsIcon";
import Image from 'next/image';
import { BaseText2 } from "../Texts";

export default function UploadImageForm({ handleImage }: { handleImage: (images: File[]) => void }) {
  const onDrop = React.useCallback(
    (acceptedFiles: File[]) => {
      if (!acceptedFiles || acceptedFiles.length === 0) return;
      handleImage(acceptedFiles);
    },
    [handleImage]
  );
  const { acceptedFiles, getRootProps, getInputProps } = useDropzone({
    onDrop,
    noClick: true
  });

  const currentFile = useMemo(() => {
    const first = acceptedFiles[0];
    if (!first) return null;
    return URL.createObjectURL(first);
  }, [acceptedFiles]);

  return (
    <Stack spacing={1}>
      <label {...getRootProps({ className: "dropzone" })} className='upload-img-form'>
        <Stack spacing={1} alignItems={"center"}>
          {!currentFile ? (
            <ObjectsIconV2 />
          ) : (
            <Image src={currentFile} width={148} height={150} alt='Uploaded' />
          )}
          <input {...getInputProps()} />
        </Stack>
      </label>

      <BaseText2>Image limit size 5MB</BaseText2>
    </Stack>
  );
}
