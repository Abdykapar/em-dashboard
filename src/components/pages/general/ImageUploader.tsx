import { Button, styled } from "@mui/material";
import { Upload } from "lucide-react";
import React, { useMemo } from "react";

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
}: {
  image: File | null;
  defaultImage?: string;
  setImage: (image: File) => void;
}) {
  const imageUrl = useMemo(() => {
    return image ? URL.createObjectURL(image) : defaultImage;
  }, [image, defaultImage]);

  return (
    <Button
      component="label"
      role={undefined}
      tabIndex={-1}
      style={{
        width: "150px",
        height: "150px",
        borderRadius: "8px",
        backgroundColor: "var(--mui-palette-secondary-main)",
      }}
    >
      {imageUrl ? (
        <img
          width={150}
          height={150}
          style={{ objectFit: "contain" }}
          src={imageUrl}
        />
      ) : (
        <Upload />
      )}
      <VisuallyHiddenInput
        type="file"
        accept="image/*"
        onChange={(event) =>
          event.target.files?.[0] ? setImage(event.target.files[0]) : null
        }
      />
    </Button>
  );
}
