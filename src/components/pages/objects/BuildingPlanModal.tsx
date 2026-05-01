/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton, { BlackButton } from "@/components/elements/buttons/Buttons";
import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import BaseText, { BigText } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseRedIcon from "@/components/icons/CloseRedIcon";
import FilterSearchIcon from "@/components/icons/FilterSearchIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import { useApartmentOptions } from "@/hooks/service/useApartmentOptions";
import useHandleFiles from "@/hooks/useHandleFiles";
import { createApartmentOptions, updateApartmentOptions } from "@/services/apartment.service";
import handleApiError from "@/utils/handleApiError";
import { Box, IconButton, Stack, styled } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { ReactElement, useCallback, useEffect, useMemo, useState } from "react";
import * as yup from "yup";

function ImageBox({
  children,
  onClose,
  onClick,
  deleting
}: {
  children: ReactElement;
  onClose?: () => void;
  onClick?: () => void;
  deleting?: boolean;
}) {
  return (
    <Box
      onClick={() => onClick?.()}
      sx={{
        height: "96px",
        width: "96px",
        backgroundColor: "var(--mui-palette-background-default)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "4px",
        padding: "4px",
        position: "relative"
      }}
    >
      {onClose ? (
        <IconButton
          loading={deleting}
          onClick={onClose}
          sx={{ position: "absolute", top: "2px", right: "2px", padding: 0 }}
        >
          <CloseRedIcon />
        </IconButton>
      ) : null}
      {children}
    </Box>
  );
}

function Item({ rooms }: { rooms: any[] }) {
  const floorNumber = rooms?.[0].floor;
  return (
    <Stack spacing={1} sx={{ marginLeft: "-10px" }}>
      <BaseText>{floorNumber} этаж</BaseText>
      <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        {rooms.map((r) => (
          <CheckboxForm key={r.id} label={`${r.block}${r.number}`} name={r.id} />
        ))}
      </Box>
    </Stack>
  );
}

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1
});

const schema = yup.object().shape({
  name: yup.string().required("Обязательное поле"),
  room: yup.number(),
  block: yup.string()
});

export default function BuildingPlanModal({
  openModal,
  onClose,
  data: current,
  id,
  fetch: fetchList
}: {
  openModal: boolean;
  onClose: () => void;
  data: any;
  id: string;
  fetch: () => void;
}) {
  const initData = useMemo(() => {
    if (current) {
      const ids: Record<string, boolean> = {};
      current.apartments?.forEach((ap: any) => {
        ids[ap.id] = true;
      });
      return {
        name: current?.name,
        ...ids
      };
    }
    return {};
  }, [current]);
  const { data, fetch } = useApartmentOptions(false);
  const { uploadFile, deleteFile, deleting } = useHandleFiles();
  const [images, setImages] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch({ data_source: id });
  }, []);

  const options = useMemo(() => {
    return data?.reduce((acc: Record<string, any>, item) => {
      const key = `key__${item.floor}`;

      if (Array.isArray(acc[key])) {
        acc[key].push(item);
      } else {
        acc[key] = [item];
      }
      return acc;
    }, {});
  }, [data]);

  const roomOptions = useMemo(() => {
    const floors: any[] = [];
    data?.forEach((d) => {
      if (!floors.includes(d.room)) {
        floors.push(d.room);
      }
    });
    return floors.map((f) => ({ label: f, value: f })).sort((a: any, b: any) => a.label - b.label);
  }, [data]);

  const blockOptions = useMemo(() => {
    const blocks: any[] = [];
    data?.forEach((d) => {
      if (!blocks.includes(d.block)) {
        blocks.push(d.block);
      }
    });
    return blocks.map((f) => ({ label: f, value: f })).sort((a: any, b: any) => a.label - b.label);
  }, [data]);

  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        setIsLoading(true);
        const fileIds = [];
        for await (const image of images) {
          const file = await uploadFile(image);
          fileIds.push(file?.id);
        }
        const ids = data?.filter((d) => values[d.id] === true).map((i) => i.id);
        const body: any = {
          name: values.name,
          apartment_ids: ids,
          data_source: id
        };

        if (fileIds.length) {
          body.images = fileIds;
        }

        if (current && current.id) {
          await updateApartmentOptions(body, current.id);
        } else await createApartmentOptions(body);
        enqueueSnackbar("Операция успешно выполнено", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
        fetchList();
        onClose();
      } catch (err) {
        handleApiError(err);
      } finally {
        setIsLoading(false);
      }
    },
    [current, data, fetchList, id, images, onClose, uploadFile]
  );

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ?? [];
    if (files) {
      const fs = Array.from(files);
      const all = [...images, ...fs];
      if (all.length > 5 || current?.images?.length + all.length > 5) {
        enqueueSnackbar("Вы можете загрузить не более 5 файлов", {
          variant: "warning",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
        return;
      }
      setImages(all);
    }
  };

  const handleClose = (index: number) => {
    setImages(images.filter((i, ind) => index !== ind));
  };

  const handleDeleteImage = async (id: string) => {
    const v = await deleteFile(id);
    if (v) {
      current.images = current.images.filter((i: any) => i.id !== id);
    }
  };

  return (
    <TransitionModal open={openModal} onClose={onClose}>
      <FormikForm schema={schema} init={initData} handleSubmit={handleSubmit}>
        <Stack spacing={2} sx={{ width: "90vw", height: "90vh", padding: "24px" }}>
          <Box sx={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
            <Box sx={{ width: "400px" }}>
              <InputForm name="name" fullWidth label="Наименование" placeholder="Напишите..." />
            </Box>
            <Box
              sx={{
                display: "flex",
                gap: "1rem",
                width: "70vw",
                overflowX: "auto",
                overflowY: "hidden",
                flexWrap: "nowrap",
                "& > *": { flexShrink: 0 }
              }}
            >
              <ImageBox onClick={() => fileInputRef.current?.click()}>
                <>
                  <PlusIcon />
                  <VisuallyHiddenInput
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                  />
                </>
              </ImageBox>

              {current?.images.map((image: any) => (
                <ImageBox deleting={deleting} key={image.id} onClose={() => handleDeleteImage(image.id)}>
                  <img src={image.file} style={{ objectFit: "contain" }} width={"100%"} />
                </ImageBox>
              ))}
              {images.map((image, index) => (
                <ImageBox key={index} onClose={() => handleClose(index)}>
                  <img src={URL.createObjectURL(image)} style={{ objectFit: "contain" }} width={"100%"} />
                </ImageBox>
              ))}
            </Box>
          </Box>

          <Stack spacing={2}>
            <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <FilterSearchIcon />
              <BaseText>Фильтр</BaseText>
            </Box>

            <Box sx={{ display: "flex", gap: "1rem", alignItems: "flex-end" }}>
              <SelectForm width="220px" label="Комнат" name="room" options={roomOptions} />
              <SelectForm width="220px" label="Блок" name="block" options={blockOptions} />
              <InputForm placeholder="42" fullWidth Icon={SearchIcon} name="search" handleChange={() => {}} />
            </Box>

            <Box
              sx={{
                padding: "16px",
                borderRadius: "8px",
                backgroundColor: "var(--mui-palette-background-default)",
                height: "calc(100vh - 480px)",
                overflow: "auto"
              }}
            >
              <Stack spacing={3}>
                <BigText>Выберите этажи</BigText>

                <Stack spacing={2}>
                  {Object.entries(options ?? {})
                    ?.sort((a: any, b: any) => a?.key?.localeCompare(b.key))
                    .map(([key, values]) => (
                      <Item key={key} rooms={values} />
                    ))}
                </Stack>
              </Stack>
            </Box>
          </Stack>

          <Box sx={{ display: "flex", gap: "1rem" }}>
            <PrimaryButton loading={isLoading} type="submit" label="Сохранить" />
            <BlackButton onClick={onClose} label="Отмена" />
          </Box>
        </Stack>
      </FormikForm>
    </TransitionModal>
  );
}
