"use client";

import { Stack } from "@mui/material";
import React from "react";
import { useDropzone } from "react-dropzone";
import { ObjectsIconV2 } from "@/components/icons/ObjectsIcon";

export default function UploadImageForm() {
  const { acceptedFiles, getRootProps, getInputProps } = useDropzone();

  //   const files = acceptedFiles.map((file) => (
  //     <li key={file.path}>
  //       {file.path} - {file.size} bytes
  //     </li>
  //   ));

  return (
    <>
      <label
        {...getRootProps({ className: "dropzone" })}
        className='upload-img-form'
      >
        <Stack spacing={1} alignItems={"center"}>
          <ObjectsIconV2 />
          <input {...getInputProps()} />
        </Stack>
      </label>
    </>
  );
}
