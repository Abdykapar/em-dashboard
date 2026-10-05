/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import ConfirmModal from "@/components/elements/ConfirmModal";
import BasePagination from "@/components/elements/BasePagination";
import EditIcon from "@/components/icons/EditIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import ArrowLeft from "@/components/icons/ArrowLeft";
import ArrowRight from "@/components/icons/ArrowRight";
import { GreenButton } from "@/components/elements/buttons/Buttons";
import {
  deleteWebsiteBuilding,
  updateWebsiteBuilding,
  websiteBuildingsList
} from "@/services/website-building.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import BaseText from "../elements/Texts";
import { getImageSrc } from "./BuildingForm";

const PAGE_SIZE = 8;

const sortByOrder = (items: any[]) =>
  [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

function BuildingCardPreview({
  building,
  onDeleted,
  canMoveLeft,
  canMoveRight,
  onMove
}: {
  building: any;
  onDeleted: () => void;
  canMoveLeft: boolean;
  canMoveRight: boolean;
  onMove: (direction: -1 | 1) => void;
}) {
  const router = useRouter();
  const { language } = useSiteAdminContext();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const imageUrl = getImageSrc(building.hero_image);
  const name = building.name?.[language.value] || building.name?.ru || "Без названия";

  const handleEdit = () => {
    router.push(`/site-admin/objects/${building.id}/edit`);
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteWebsiteBuilding(building.id);
      enqueueSnackbar("Объект успешно удалён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении объекта.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setDeleting(false);
    }
  };

  return (
    <CardLayout handleClick={handleEdit}>
      <Stack spacing={1.5}>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: "160px",
            borderRadius: "8px",
            background: imageUrl ? `url(${imageUrl})` : "#AEADAD",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <Box sx={{ position: "absolute", top: "0.5rem", right: "0.5rem", display: "flex", gap: "0.5rem" }}>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                handleEdit();
              }}
              sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setConfirmOpen(true);
              }}
              sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
            >
              <TrashIcon />
            </IconButton>
          </Box>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
          <BaseText sxStyle={{ fontWeight: 600 }}>{name}</BaseText>
          <Box sx={{ display: "flex", flexShrink: 0 }}>
            <IconButton
              size="small"
              disabled={!canMoveLeft}
              onClick={(e) => {
                e.stopPropagation();
                onMove(-1);
              }}
              sx={{ opacity: canMoveLeft ? 1 : 0.3 }}
            >
              <ArrowLeft />
            </IconButton>
            <IconButton
              size="small"
              disabled={!canMoveRight}
              onClick={(e) => {
                e.stopPropagation();
                onMove(1);
              }}
              sx={{ opacity: canMoveRight ? 1 : 0.3 }}
            >
              <ArrowRight />
            </IconButton>
          </Box>
        </Box>
      </Stack>

      <Box onClick={(e) => e.stopPropagation()}>
        <ConfirmModal
          open={confirmOpen}
          handleClose={() => setConfirmOpen(false)}
          handleConfirm={handleDelete}
          isDeleting={deleting}
          question="Вы уверены?"
          description="Вы действительно хотите удалить этот объект?"
        />
      </Box>
    </CardLayout>
  );
}

export default function ObjectsBlock() {
  const router = useRouter();
  const [buildingsData, setBuildingsData] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [page, setPage] = useState(1);
  const [reordering, setReordering] = useState(false);

  const fetchBuildings = async () => {
    try {
      const response = await websiteBuildingsList();
      setBuildingsData(sortByOrder(response.results || []));
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchBuildings();
  }, []);

  const pageCount = Math.max(1, Math.ceil(buildingsData.length / PAGE_SIZE));

  const visibleBuildings = useMemo(
    () => buildingsData.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [buildingsData, page]
  );

  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (reordering || target < 0 || target >= buildingsData.length) return;

    const previous = buildingsData;
    const swapped = [...buildingsData];
    [swapped[index], swapped[target]] = [swapped[target], swapped[index]];
    // Renumber the whole list so duplicate/missing order values get fixed too
    const reordered = swapped.map((b, i) => ({ ...b, order: i + 1 }));
    const changed = reordered.filter((b, i) => b.order !== swapped[i].order);

    setBuildingsData(reordered);
    try {
      setReordering(true);
      await Promise.all(changed.map((b) => updateWebsiteBuilding({ order: b.order }, b.id)));
    } catch (err) {
      console.log(err);
      setBuildingsData(previous);
      enqueueSnackbar("Ошибка при изменении порядка.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setReordering(false);
    }
  };

  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <ContainerTitle title="Объекты" base />
          <GreenButton
            label="Добавить"
            startIcon={<PlusIcon />}
            onClick={() => router.push("/site-admin/objects/add")}
          />
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1rem"
          }}
        >
          {isLoaded &&
            visibleBuildings.map((building, i) => {
              const index = (page - 1) * PAGE_SIZE + i;
              return (
                <BuildingCardPreview
                  key={building.id}
                  building={building}
                  onDeleted={fetchBuildings}
                  canMoveLeft={!reordering && index > 0}
                  canMoveRight={!reordering && index < buildingsData.length - 1}
                  onMove={(direction) => handleMove(index, direction)}
                />
              );
            })}
        </Box>

        {isLoaded && buildingsData.length === 0 && <BaseText>Объекты не найдены</BaseText>}

        {pageCount > 1 && (
          <BasePagination
            count={pageCount}
            page={page}
            onChange={(_e, value) => setPage(value)}
          />
        )}
      </Stack>
    </CardLayout>
  );
}
