"use client";

import React, { useMemo, useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import BaseText from "@/components/elements/Texts";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import ObjectsBlock from "@/components/site/ObjectsBlock";
import NewsBlock from "@/components/site/NewsBlock";
import ReviewsBlock from "@/components/site/ReviewsBlock";
import PlusIcon from "../icons/PlusIcon";
import { GreenButton } from "../elements/buttons/Buttons";
import { updateWebsiteHome } from "@/services/website.service";
import { enqueueSnackbar } from "notistack";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import useHandleFiles from "@/hooks/useHandleFiles";

interface StatItem {
  number: string;
  text: string;
}

function PhoneNumbers({
  phones,
  onPhonesChange,
}: {
  phones: string[];
  onPhonesChange: (phones: string[]) => void;
}) {
  return (
    <Stack spacing={2}>
      {phones.map((phone, index) => (
        <Box
          key={index}
          sx={{ display: "flex", alignItems: "flex-end", gap: "1rem" }}
        >
          <BaseInputForm
            label="Номер телефона"
            fullWidth
            value={phone}
            handleChange={(e) => {
              const newPhones = [...phones];
              newPhones[index] = e.target.value;
              onPhonesChange(newPhones);
            }}
          />
          {index > 0 && (
            <IconButton
              onClick={() => {
                const newPhones = phones.filter((_, i) => i !== index);
                onPhonesChange(newPhones);
              }}
              size="small"
              disabled={phones.length <= 1}
            >
              <TrashIcon />
            </IconButton>
          )}
        </Box>
      ))}
      {phones.length < 3 && (
        <Box sx={{ display: "flex", gap: "1rem" }}>
          <IconButton
            onClick={() => onPhonesChange([...phones, ""])}
            size="small"
            disabled={phones.length >= 3}
          >
            <PlusIcon />
          </IconButton>
        </Box>
      )}
    </Stack>
  );
}

function Statistics({
  stats,
  onStatsChange,
}: {
  stats: StatItem[];
  onStatsChange: (stats: StatItem[]) => void;
}) {
  return (
    <Stack spacing={2}>
      <BaseText>Статистика</BaseText>
      {stats.map((stat, index) => (
        <Box
          key={index}
          sx={{ display: "flex", alignItems: "flex-end", gap: "1rem" }}
        >
          <BaseInputForm
            label="Число"
            fullWidth
            value={stat.number}
            handleChange={(e) => {
              const newStats = [...stats];
              newStats[index].number = e.target.value;
              onStatsChange(newStats);
            }}
          />
          <BaseInputForm
            label="Текст"
            fullWidth
            value={stat.text}
            handleChange={(e) => {
              const newStats = [...stats];
              newStats[index].text = e.target.value;
              onStatsChange(newStats);
            }}
          />
          {index > 0 && (
            <IconButton
              onClick={() => {
                const newStats = stats.filter((_, i) => i !== index);
                onStatsChange(newStats);
              }}
              size="small"
              disabled={stats.length <= 1}
            >
              <TrashIcon />
            </IconButton>
          )}
        </Box>
      ))}
      {stats.length < 5 && (
        <Box sx={{ display: "flex", gap: "1rem" }}>
          <IconButton
            onClick={() => onStatsChange([...stats, { number: "", text: "" }])}
            size="small"
            disabled={stats.length >= 5}
          >
            <PlusIcon />
          </IconButton>
        </Box>
      )}
    </Stack>
  );
}

export default function SiteContent() {
  const { language } = useSiteAdminContext();

  const [mainText, setMainText] = useState("");
  const [description, setDescription] = useState("");
  const [phones, setPhones] = useState([""]);

  const [whatsapp, setWhatsapp] = useState("");
  const [facebook, setFacebook] = useState("");
  const [instagram, setInstagram] = useState("");
  const [telegram, setTelegram] = useState("");

  const [image, setImage] = useState<File | null>(null);
  const imageUrl = useMemo(
    () => (image ? URL.createObjectURL(image) : null),
    [image],
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { uploadFile } = useHandleFiles();

  const [stats, setStats] = useState<StatItem[]>([{ number: "", text: "" }]);

  const handlePickImage = () => fileInputRef.current?.click();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImage(file);
  };

  const handleSave = async () => {
    try {
      const data = {
        main_text: { [language.value]: mainText },
        main_description: { [language.value]: description },
        phones: phones,
        whatsapp: whatsapp,
        facebook: facebook,
        instagram: instagram,
        telegram: telegram,
        statistics: stats,
        main_image: "",
      };
      if (image) {
        const uploadedDocument = await uploadFile(image);
        data.main_image = uploadedDocument.id;
      }
      await updateWebsiteHome(data);
      enqueueSnackbar("Данные успешно сохранены.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } catch (error) {
      enqueueSnackbar("Ошибка при сохранении данных.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }
  };

  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 0,
        padding: "24px",
        backgroundColor: "var(--mui-palette-background-default)",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
      }}
    >
      <CardLayout>
        <Stack spacing={3}>
          <ContainerTitle title="Главный блок" base />

          <Box sx={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            <Stack spacing={2} sx={{ flex: 1, minWidth: "260px" }}>
              <BaseInputForm
                label="Главный текст"
                fullWidth
                value={mainText}
                handleChange={(e) => setMainText(e.target.value)}
              />
              <BaseInputForm
                label="Описание"
                fullWidth
                value={description}
                handleChange={(e) => setDescription(e.target.value)}
              />
              <PhoneNumbers phones={phones} onPhonesChange={setPhones} />

              <Statistics stats={stats} onStatsChange={setStats} />

              {/* <Box sx={{ display: "flex", gap: "1rem" }}>
                <Stack spacing={1} sx={{ flex: 1 }}>
                  <BaseText>Главная кнопка</BaseText>
                  <BaseInputForm
                    fullWidth
                    placeholder="Напишите"
                    value={mainButtonText}
                    handleChange={(e) => setMainButtonText(e.target.value)}
                  />
                  <BaseInputForm
                    fullWidth
                    placeholder="Ссылка"
                    value={mainButtonLink}
                    handleChange={(e) => setMainButtonLink(e.target.value)}
                  />
                </Stack>
                <Stack spacing={1} sx={{ flex: 1 }}>
                  <BaseText>Вторая кнопка</BaseText>
                  <BaseInputForm
                    fullWidth
                    placeholder="Напишите"
                    value={secondButtonText}
                    handleChange={(e) => setSecondButtonText(e.target.value)}
                  />
                  <BaseInputForm
                    fullWidth
                    placeholder="Ссылка"
                    value={secondButtonLink}
                    handleChange={(e) => setSecondButtonLink(e.target.value)}
                  />
                </Stack>
              </Box> */}
            </Stack>

            <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
              <BaseInputForm
                label="Whatsapp"
                fullWidth
                placeholder="Ссылка"
                value={whatsapp}
                handleChange={(e) => setWhatsapp(e.target.value)}
              />
              <BaseInputForm
                label="Facebook"
                fullWidth
                placeholder="Ссылка"
                value={facebook}
                handleChange={(e) => setFacebook(e.target.value)}
              />
              <BaseInputForm
                label="Instagram"
                fullWidth
                placeholder="Ссылка"
                value={instagram}
                handleChange={(e) => setInstagram(e.target.value)}
              />
              <BaseInputForm
                label="Telegram"
                fullWidth
                placeholder="Ссылка"
                value={telegram}
                handleChange={(e) => setTelegram(e.target.value)}
              />
            </Stack>

            <Stack spacing={2} sx={{ width: "280px" }}>
              <BaseText>Главная фотография</BaseText>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  height: "192px",
                  borderRadius: "8px",
                  background: imageUrl ? `url(${imageUrl})` : "#AEADAD",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{ position: "absolute", bottom: "8px", right: "8px" }}
                >
                  <IconButton
                    onClick={handlePickImage}
                    size="small"
                    sx={{
                      backgroundColor: "var(--mui-palette-background-paper)",
                      "&:hover": {
                        backgroundColor: "var(--mui-palette-background-paper)",
                      },
                    }}
                  >
                    <GalleryEdit width={18} height={18} />
                  </IconButton>
                  <IconButton
                    onClick={() => setImage(null)}
                    size="small"
                    sx={{
                      backgroundColor: "var(--mui-palette-background-paper)",
                      "&:hover": {
                        backgroundColor: "var(--mui-palette-background-paper)",
                      },
                    }}
                  >
                    <TrashIcon width={18} height={18} />
                  </IconButton>
                </Stack>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </Box>
              {/* 
              <BaseInputForm
                label="Ссылка"
                fullWidth
                value={bannerLink}
                handleChange={(e) => setBannerLink(e.target.value)}
              /> */}

              {/* <Stack spacing={1}>
                <BaseText>Статистика</BaseText>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                  }}
                >
                  {stats.map((stat, index) => (
                    <Stack spacing={1} key={index}>
                      <BaseInputForm
                        label="Номер"
                        fullWidth
                        value={stat.number}
                        handleChange={(e) =>
                          handleStatChange(index, "number", e.target.value)
                        }
                      />
                      <BaseInputForm
                        label="Текст"
                        fullWidth
                        value={stat.text}
                        handleChange={(e) =>
                          handleStatChange(index, "text", e.target.value)
                        }
                      />
                    </Stack>
                  ))}
                </Box>
              </Stack> */}
            </Stack>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "1rem",
            }}
          >
            <GreenButton onClick={handleSave} label="Сохранить" />
          </Box>
        </Stack>
      </CardLayout>

      <ObjectsBlock />

      <NewsBlock />

      <ReviewsBlock />
    </Box>
  );
}
