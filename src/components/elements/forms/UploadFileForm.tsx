/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import FrameIcon from "@/components/icons/FrameIcon";
import { Box, Stack } from "@mui/material";
import React, { useCallback, useState } from "react";
import BaseText from "../Texts";
import { useDropzone } from "react-dropzone";
import { Tab } from "../Tabs";
import PrimaryButton from "../buttons/Buttons";
import { createPaper } from "@/services/papers.service";
import useHandleFiles from "@/hooks/useHandleFiles";
import { enqueueSnackbar } from "notistack";

const maxFileSize = 100 * 1024 * 1024;

export default function UploadFileForm({ tab, fetch }: { tab: Tab | null; fetch: (params: any) => void }) {
  const [acceptedFiles, setAcceptedFiles] = useState<File[]>([]);
  const onDrop = useCallback((files: File[]) => {
    setAcceptedFiles(files);
  }, []);
  const { getRootProps, getInputProps } = useDropzone({ onDrop });
  const [loading, setLoading] = useState(false);
  const { uploadFile } = useHandleFiles(maxFileSize);

  const saveFiles = useCallback(async () => {
    try {
      setLoading(true);

      if (acceptedFiles.length) {
        if (acceptedFiles.some((file) => file.size > maxFileSize)) {
          enqueueSnackbar("File size exceeds 100MB", {
            variant: "error",
            anchorOrigin: { vertical: "top", horizontal: "right" }
          });
          return;
        }

        await Promise.all(
          acceptedFiles.map(async (file) => {
            const res = await uploadFile(file);

            return createPaper({
              name: file.name,
              file: res.id,
              category: tab?.value
            });
          })
        );
        fetch(null);
        setAcceptedFiles([]);
      }
    } catch (err: any) {
      console.log(err);
      const message = err?.status === 413 ? "File is too large" : err.message;
      enqueueSnackbar(message, {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setLoading(false);
    }
  }, [acceptedFiles, fetch, tab?.value, uploadFile]);

  const files = acceptedFiles.map((file) => (
    <Box
      component="li"
      key={`${file.name}-${file.size}-${file.lastModified}`}
      sx={{
        maxWidth: "90%",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }}
      title={file.name}
    >
      {file.name}
    </Box>
  ));

  return (
    <>
      <label {...getRootProps({ className: "dropzone" })} htmlFor="file-upload" className="upload-file-form">
        <Stack spacing={1} alignItems={"center"}>
          {acceptedFiles.length ? (
            <Box
              component="ul"
              sx={{
                m: 0,
                maxHeight: 110,
                overflowY: "auto",
                p: "1rem",
                pl: "2rem",
                width: "100%",
                listStyleType: "disc"
              }}
            >
              {files}
            </Box>
          ) : (
            <>
              <FrameIcon />
              <BaseText>Перетащите документ в окошку</BaseText>
            </>
          )}
          <input {...getInputProps()} />
        </Stack>
      </label>

      {acceptedFiles?.length ? (
        <PrimaryButton loading={loading} onClick={saveFiles} label="Сохранить" />
      ) : null}
    </>
  );
}
