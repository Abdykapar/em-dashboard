"use client";

import FrameIcon from "@/components/icons/FrameIcon";
import { Stack } from "@mui/material";
import React from "react";
import BaseText from "../Texts";
import { useDropzone } from "react-dropzone";

export default function UploadFileForm() {
  const { acceptedFiles, getRootProps, getInputProps } = useDropzone();

  const files = acceptedFiles.map((file) => (
    <li key={file.path}>
      {file.path} - {file.size} bytes
    </li>
  ));

    console.log("files", files);

  return (
    <>
      <label
        {...getRootProps({ className: "dropzone" })}
        htmlFor='file-upload'
        className='upload-file-form'
      >
        <Stack spacing={1} alignItems={"center"}>
          <FrameIcon />
          <BaseText>Перетащите документ в окошку</BaseText>
          <input {...getInputProps()} />
        </Stack>
      </label>
    </>
  );
}
