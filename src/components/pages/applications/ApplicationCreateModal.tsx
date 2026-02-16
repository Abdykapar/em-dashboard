/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton, { BlackButton, SecondaryButton } from "@/components/elements/buttons/Buttons";
import FormikForm from '@/components/elements/forms/FormikForm';
import InputForm from '@/components/elements/forms/InputForm';
import TextAreaForm from '@/components/elements/forms/TextAreaForm';
import BaseText, { BigText } from "@/components/elements/Texts";
import TransitionModal from '@/components/elements/TransitionModal';
import ViewImage from "@/components/elements/ViewImage";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import useHandleFiles from "@/hooks/useHandleFiles";
import { deleteDocument } from "@/services/document.service";
import { createStaffRequest, updateStaffRequest } from "@/services/staff-request.service";
import handleApiError from '@/utils/handleApiError';
import { Box, IconButton, Stack, styled } from "@mui/material";
import { enqueueSnackbar } from 'notistack';
import React, { useMemo, useState } from "react";
import * as yup from 'yup';

const schema = yup.object().shape({
  name: yup.string().required('Обязательное поле'),
  description: yup.string().required('Обязательное поле'),
  price: yup.number().required('Обязательное поле'),
  quantity: yup.number().required('Обязательное поле')
});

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

export function FilePreview({ link, handleDelete }: { link: string; handleDelete?: (file: File) => void }) {
  const [preview, setPreview] = useState(false);
  return (
    <Box sx={{ position: "relative" }}>
      {handleDelete && (
        <IconButton sx={{ position: "absolute", top: "-10px", right: "-10px" }} onClick={handleDelete as any}>
          <CloseSquare color="var(--mui-palette-grey-300)" />
        </IconButton>
      )}

      <img
        onClick={() => setPreview(true)}
        style={{
          maxWidth: "152px",
          objectFit: "contain",
          maxHeight: "164px"
        }}
        src={link}
      />

      <ViewImage open={preview} onClose={() => setPreview(false)} link={link} />
    </Box>
  );
}

export default function ApplicationCreateModal({
  openModal,
  setOpenModal,
  data,
  fetchPending
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
  setPendingData: any;
  fetchPending: () => void;
}) {
  const [isLoading, setLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const { uploadFile } = useHandleFiles();

  const initData = useMemo(
    () => ({
      name: data?.name ?? "",
      description: data?.description ?? "",
      price: data?.price ?? "",
      quantity: data?.quantity ?? ""
    }),
    [data]
  );

  const handleSubmit = async (body: any, { resetForm }: any) => {
    try {
      setLoading(true);
      if (files.length > 0) {
        const uploadedFiles = [];
        for (const file of files) {
          const res = await uploadFile(file);
          if (res && res.id) uploadedFiles.push(res.id);
        }
        body.images = uploadedFiles;
      }
      if (data && data.id) {
        updateStaffRequest(body, data.id)
          .then(() => {
            enqueueSnackbar("Заявка успешно обновлена", {
              variant: "success",
              anchorOrigin: { vertical: "top", horizontal: "right" }
            });
            setOpenModal(false);
            resetForm();
            fetchPending();
          })
          .catch((err) => {
            handleApiError(err);
          })
          .finally(() => setLoading(false));
      } else {
        createStaffRequest(body)
          .then(() => {
            enqueueSnackbar("Заявка успешно создан", {
              variant: "success",
              anchorOrigin: { vertical: "top", horizontal: "right" }
            });
            setOpenModal(false);
            resetForm();
            fetchPending();
          })
          .catch((err) => {
            handleApiError(err);
          })
          .finally(() => setLoading(false));
      }
    } catch (err) {
      handleApiError(err);
      return err;
    }
  };

  const handleFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const images = event.target.files;
    // add warming if more than 5 files are selected
    if (images && images.length + files.length > 5) {
      enqueueSnackbar("Вы можете загрузить не более 5 файлов", {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      return;
    }
    if (images) {
      setFiles((prevFiles) => [...prevFiles, ...Array.from(images)]);
    }
  };

  function handleDelete(file: File) {
    setFiles((prevFiles) => prevFiles.filter((f) => f !== file));
  }

  function handleDeleteImage(image: any) {
    if (image.id) {
      deleteDocument(image.id)
        .then(() => {
          enqueueSnackbar("Изображение успешно удалено", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" }
          });
          if (data?.id) {
            updateStaffRequest(
              { images: data.images.filter((i: any) => i.id !== image.id).map((i: any) => i.id) },
              data.id
            )
              .then(() => {
                setOpenModal(false);
                fetchPending();
              })
              .catch((err) => {
                handleApiError(err);
              });
          }
        })
        .catch((err) => {
          handleApiError(err);
        });
    }
  }

  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <CardLayout>
        <FormikForm
          schema={schema}
          init={initData}
          handleSubmit={(...props) => {
            console.log("props", ...props);
            handleSubmit(...props);
          }}
        >
          <Stack spacing={3}>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <BigText>Заявка</BigText>
            </Box>
            <InputForm fullWidth label="Наименование:" name="name" />
            <TextAreaForm label="Описание:" name="description" />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem"
              }}
            >
              <InputForm label="Цена:" name="price" inputProps={{ type: "number" }} />
              <InputForm label="Количество:" name="quantity" inputProps={{ type: "number" }} />
            </Box>

            <Stack spacing={1}>
              <Stack spacing={2}>
                <BaseText>Прикрепить файл:</BaseText>
                <Box>
                  <BlackButton component="label" role={undefined} variant="contained" tabIndex={-1}>
                    <BaseText>Загрузить</BaseText>
                    <VisuallyHiddenInput type="file" onChange={handleFiles} multiple accept="image/*" />
                  </BlackButton>
                </Box>
                <Box
                  sx={{ display: "flex", gap: "1rem", alignItems: "center", overflowX: "auto", py: "0.7rem" }}
                >
                  {files.map((file, index) => (
                    <FilePreview
                      link={URL.createObjectURL(file)}
                      handleDelete={() => handleDelete(file)}
                      key={index}
                    />
                  ))}
                  {data?.images?.map((image: any, index: number) => (
                    <FilePreview
                      handleDelete={() => handleDeleteImage(image)}
                      key={index}
                      link={image?.file}
                    />
                  ))}
                </Box>
              </Stack>
            </Stack>

            <Box
              sx={{
                display: "flex",
                gap: "1rem",
                justifyContent: "flex-end",
                pt: "1rem"
              }}
            >
              <PrimaryButton disabled={isLoading} label="Отправить" sx={{ width: "150px" }} type="submit" />
              <SecondaryButton onClick={() => setOpenModal(false)} label="Отмена" sx={{ width: "150px" }} />
            </Box>
          </Stack>
        </FormikForm>
      </CardLayout>
    </TransitionModal>
  );
}
