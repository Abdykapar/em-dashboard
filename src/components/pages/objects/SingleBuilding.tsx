"use client";

import BackButton from "@/components/elements/buttons/BackButton";
import PrimaryButton, {
  WhiteButton,
} from "@/components/elements/buttons/Buttons";
import { BaseTitle } from "@/components/elements/Texts";
import Edit2Icon from "@/components/icons/Edit2Icon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Box, Button, IconButton, Stack, styled } from "@mui/material";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import ObjectList from "./ObjectsList";
import { useSourceId } from "@/hooks/service/useSourceId";
import { useParams } from "next/navigation";
import { useApartmentsList } from "@/hooks/service/useApartmentsList";
import useHandleFiles from "@/hooks/useHandleFiles";
import { dataSourceUpdate } from "@/services/building.service";
import { enqueueSnackbar } from "notistack";
import BuildingPlans from "./BuildingPlans";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export default function SingleBuilding() {
  const { data, fetch, setData } = useSourceId();
  const [tab, setTab] = useState<"main" | "plan">("plan");
  const params = useParams<{ id: string }>();
  const [photo, setPhoto] = useState<File | null>(null);
  const { data: apartments, fetch: fetchApartments } = useApartmentsList(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { deleteFile, deleting, uploadFile } = useHandleFiles();

  const handlePickImage = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      setPhoto(file);
      const data = await uploadFile(file);
      dataSourceUpdate({ photo: data?.id }, params.id);
      enqueueSnackbar("Файл успешно загружен", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }
  };

  const handleDelete = useCallback(async () => {
    if (data?.photo?.id) {
      await deleteFile(data?.photo?.id);
      setPhoto(null);
      setData({ ...data, photo: undefined });
    }
  }, [data]);

  useEffect(() => {
    fetch(params.id);
  }, []);

  useEffect(() => {
    if (data?.id) {
      fetchApartments({ data_source: data.id });
    }
  }, [data?.id]);

  const imageUrl = useMemo(
    () => (photo ? URL.createObjectURL(photo) : data?.photo?.file),
    [data, photo],
  );

  return (
    <Stack spacing={2}>
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          columnGap: "1rem",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
          <BackButton />
          <Box
            sx={{
              width: "208px",
              height: "208px",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background: "#D9D9D9",
            }}
          >
            {imageUrl ? (
              <img
                src={imageUrl}
                style={{ objectFit: "contain" }}
                width={208}
                height={208}
              />
            ) : (
              <img src={"/images/pic.png"} alt="" />
            )}
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "flex-start",
              height: "208px",
            }}
          >
            <BaseTitle sxStyle={{ fontSize: "18px", mt: "0.5rem" }}>
              {data?.name}
            </BaseTitle>

            <Stack spacing={1}>
              <IconButton onClick={handleDelete} loading={deleting}>
                <TrashIcon />
              </IconButton>
              <IconButton onClick={handlePickImage}>
                <Edit2Icon />
              </IconButton>
              <VisuallyHiddenInput
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </Stack>
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: "1rem" }}>
          <Button
            loadingPosition="end"
            className={tab === "main" ? "primary-btn" : "white-btn"}
            onClick={() => setTab("main")}
          >
            1c квартиры
          </Button>
          <Button
            onClick={() => setTab("plan")}
            loadingPosition="end"
            className={tab === "plan" ? "primary-btn" : "white-btn"}
          >
            Планировки (фото)
          </Button>
        </Box>
      </Box>

      {tab === "main" ? (
        <ObjectList data={apartments ?? []} />
      ) : (
        <BuildingPlans id={params.id} />
      )}
    </Stack>
  );
}
