/* eslint-disable @typescript-eslint/no-explicit-any */
import BaseText from "@/components/elements/Texts";
import { FormatNumberWithSpaces } from "@/utils/helpers";
import { Box, Stack } from "@mui/material";
import React from "react";
import ShowImagesDialog from "./ShowImagesDialog";

export default function ObjectList({
  Actions,
  data: apartments,
}: {
  Actions?: React.ComponentType<{ data?: any }>;
  data: any[];
}) {
  const [viewerImages, setViewerImages] = React.useState<string[]>([]);
  const [viewerIndex, setViewerIndex] = React.useState(0);

  const openImageViewer = (images: any[]) => {
    setViewerImages(images);
    setViewerIndex(0);
  };

  return (
    <>
      <table className="objects-list-table">
        <tbody>
          {apartments?.map((a: any) => (
            <tr key={a.id}>
              <td width="200px">
                <Box
                  sx={{
                    gap: "1rem",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {a.apartment_layout &&
                  a.apartment_layout.images &&
                  a.apartment_layout.images?.length ? (
                    <img
                      alt=""
                      onClick={() => openImageViewer(a.apartment_layout.images)}
                      style={{ objectFit: "contain", cursor: "pointer" }}
                      width={56}
                      height={56}
                      src={a.apartment_layout.images[0]?.file}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: "56px",
                        height: "56px",
                        backgroundColor: "var(--mui-palette-grey-300)",
                        borderRadius: "4px",
                      }}
                    ></Box>
                  )}
                  <Stack spacing={2}>
                    <BaseText>Комната:</BaseText>
                    <BaseText>{a.room}</BaseText>
                  </Stack>
                </Box>
              </td>
              <td>
                <Stack spacing={2}>
                  <BaseText>Номер</BaseText>
                  <BaseText>{a.number}</BaseText>
                </Stack>
              </td>
              <td>
                <Stack spacing={2}>
                  <BaseText>кв2м:</BaseText>
                  <BaseText>{a.area}</BaseText>
                </Stack>
              </td>
              <td>
                <Stack spacing={2}>
                  <BaseText>Цена:</BaseText>
                  <BaseText>{FormatNumberWithSpaces(a.price)}</BaseText>
                </Stack>
              </td>
              <td>
                <Stack spacing={2}>
                  <BaseText>Подъезд:</BaseText>
                  <BaseText>{a.entrance}</BaseText>
                </Stack>
              </td>
              <td>
                <Stack spacing={2}>
                  <BaseText>Блок:</BaseText>
                  <BaseText>{a.block}</BaseText>
                </Stack>
              </td>
              <td>
                <Stack spacing={2}>
                  <BaseText>Бронь:</BaseText>
                  <BaseText>
                    {[a?.reserved_by?.first_name, a?.reserved_by?.last_name]
                      .filter((i) => i)
                      .join(" ")}
                  </BaseText>
                </Stack>
              </td>
              <td>
                <Box
                  sx={{
                    display: "flex",
                    gap: "1rem",
                    justifyContent: "flex-end",
                  }}
                >
                  {Actions && <Actions data={a} />}
                </Box>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {viewerImages.length > 0 && (
        <ShowImagesDialog
          viewerImages={viewerImages}
          setViewerImages={setViewerImages}
          setViewerIndex={setViewerIndex}
          viewerIndex={viewerIndex}
        />
      )}
    </>
  );
}
