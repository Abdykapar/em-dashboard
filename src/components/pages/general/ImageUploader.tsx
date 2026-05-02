import PrimaryButton from "@/components/elements/buttons/Buttons";
import { Button, Stack, styled } from "@mui/material";
import { Upload } from "lucide-react";
import React, { useEffect, useMemo } from "react";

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

export default function ImageUploader({
  image,
  setImage,
  defaultImage,
  loading = false,
  onSave,
  saveLabel = "Сохранить",
  uploadLabel = "Загрузить",
}: {
  image: File | null;
  defaultImage?: string;
  setImage: (image: File) => void;
  loading?: boolean;
  onSave?: () => void;
  saveLabel?: string;
  uploadLabel?: string;
}) {
  const imageUrl = useMemo(() => {
    return image ? URL.createObjectURL(image) : defaultImage;
  }, [image, defaultImage]);

  useEffect(() => {
    return () => {
      if (imageUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);

  return (
    <Stack spacing={1.5} alignItems="center">
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          width: "150px",
          height: "150px",
          borderRadius: "8px",
          backgroundColor: "var(--mui-palette-secondary-main)",
          overflow: "hidden",
        }}
      >
        {imageUrl ? (
          <img
            width={150}
            height={150}
            style={{ objectFit: "contain" }}
            src={imageUrl}
            alt=""
          />
        ) : (
          <Upload />
        )}
      </Stack>

      <Button
        component="label"
        role={undefined}
        tabIndex={-1}
        startIcon={<Upload size={18} />}
        className="secondary-btn"
      >
        {uploadLabel}
        <VisuallyHiddenInput
          type="file"
          accept="image/*"
          onChange={(event) =>
            event.target.files?.[0] ? setImage(event.target.files[0]) : null
          }
        />
      </Button>

      {onSave ? (
        <PrimaryButton
          loading={loading}
          disabled={!image || loading}
          onClick={onSave}
          label={saveLabel}
        />
      ) : null}
    </Stack>
  );
}
