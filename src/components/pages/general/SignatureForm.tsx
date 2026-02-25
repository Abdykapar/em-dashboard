import PrimaryButton from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import { NotificationIconV2 } from "@/components/icons/NotificationIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React, { useCallback, useState } from "react";
import ImageUploader from "./ImageUploader";
import useHandleFiles from "@/hooks/useHandleFiles";
import { createMetaData } from "@/services/metadata.service";
import { enqueueSnackbar } from "notistack";
import { useMetaDataQuery } from "@/hooks/service/useMetaDataQuery";
import { useAppSelector } from "@/store/hooks";
import { isOwner } from "@/store/slices/userSlice";

export default function SignatureForm() {
  const [stamp, setStamp] = useState<File | null>(null);
  const [signature, setSignature] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const isSuperUser = useAppSelector(isOwner);

  const { data } = useMetaDataQuery(true);

  const { uploadFile } = useHandleFiles();

  const handleUpload = useCallback(
    async (field: string, image: File | null) => {
      try {
        setLoading(true);
        if (image) {
          const res = await uploadFile(image);
          await createMetaData({ [field]: res.id });
          enqueueSnackbar("Файл успешно загружен", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          });
        }
      } catch (err) {
        console.log(err);
        enqueueSnackbar("Что-то пошло не так.", {
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  if (!isSuperUser) return null;

  return (
    <CardLayout>
      <Box sx={{ display: "flex", gap: "1rem" }}>
        <Stack spacing={2}>
          <ContainerTitle title="Подпись" Icon={<NotificationIconV2 />} />

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <ImageUploader
              defaultImage={data?.signature?.file}
              image={signature}
              setImage={setSignature}
            />
            <PrimaryButton
              loading={signature && loading}
              disabled={!signature || loading}
              onClick={() => handleUpload("signature", signature)}
              label="Загрузить"
            />
          </Box>

          {/* <BaseText>Разрешение 350 х 350 пикселей</BaseText> */}
        </Stack>
        <Stack spacing={2}>
          <ContainerTitle title="Печать" Icon={<NotificationIconV2 />} />

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <ImageUploader
              defaultImage={data?.stamp?.file}
              image={stamp}
              setImage={setStamp}
            />
            <PrimaryButton
              disabled={!stamp || loading}
              loading={stamp && loading}
              onClick={() => handleUpload("stamp", stamp)}
              label="Загрузить"
            />
          </Box>

          {/* <BaseText>Разрешение 350 х 350 пикселей</BaseText> */}
        </Stack>
      </Box>
    </CardLayout>
  );
}
