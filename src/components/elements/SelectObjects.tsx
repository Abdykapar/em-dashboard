import { Box, Button, ClickAwayListener, Stack } from "@mui/material";
import React from "react";
import ArrowLeft from "../icons/ArrowLeft";
import ArrowRight from "../icons/ArrowRight";
import { BuildingInterface } from "@/services/building.service";
import { WhiteButton } from "./buttons/Buttons";
import BaseText from "./Texts";

const modalStyle = {
  width: "100%",
  minWidth: 240,
};

type Selection = BuildingInterface | null;

type SelectContentProps = {
  open: boolean;
  onClose: () => void;
  options: BuildingInterface[];
  selectedId: string | null;
  onSelect: (option: BuildingInterface | null) => void;
  isLoading: boolean;
  getOptionId: (option: BuildingInterface) => string;
  getOptionLabel: (option: BuildingInterface) => string;
  allLabel?: string;
  emptyLabel?: string;
  loadingLabel?: string;
};

function Building({
  option,
  onClick,
}: {
  option: BuildingInterface;
  onClick: () => void;
}) {
  return (
    <Stack spacing={1} onClick={onClick} sx={{ cursor: "pointer" }}>
      <Box
        sx={{
          display: "flex",
          width: "124px",
          height: "124px",
          borderRadius: "8px",
          backgroundColor: "var(--mui-palette-background-default)",
        }}
      >
        {option?.photo?.file ? (
          <img
            src={option.photo.file}
            width={124}
            height={124}
            style={{ objectFit: "contain" }}
          />
        ) : null}
      </Box>
      <BaseText sxStyle={{ color: "text6.main" }}>{option.name}</BaseText>
    </Stack>
  );
}

function SelectContent({
  open,
  onClose,
  options,
  onSelect,
  allLabel = "Все",
}: SelectContentProps) {
  if (!open) {
    return null;
  }

  return (
    <Box
      sx={{
        position: "absolute",
        top: "100%",
        left: 0,
        right: 0,
        mt: 1,
        zIndex: 1300,
      }}
    >
      <ClickAwayListener onClickAway={onClose}>
        <Box
          sx={{
            ...modalStyle,
            bgcolor: "whiteDark.main",
            boxShadow: 24,
            borderRadius: "8px",
            outline: "none",
          }}
        >
          <Stack>
            <Button
              sx={{
                width: "100%",
                borderRadius: "0 !important",
                borderTopLeftRadius: "8px !important",
                borderTopRightRadius: "8px !important",
                bgcolor: "whiteDark.main",
                color: "text6.main",
              }}
              className="btn"
              onClick={() => onSelect(null)}
            >
              {allLabel}
            </Button>
            <Box
              sx={{
                display: "flex",
                gap: "1rem",
                padding: "0 1rem 1rem",
                flexWrap: "wrap",
              }}
            >
              {options?.length
                ? options.map((option, index) => (
                    <Building
                      onClick={() => onSelect(option)}
                      option={option}
                      key={index}
                    />
                  ))
                : null}
            </Box>
          </Stack>
        </Box>
      </ClickAwayListener>
    </Box>
  );
}

type GenericSelectProps = {
  options: BuildingInterface[];
  selected: BuildingInterface | null;
  onSelect: (option: BuildingInterface | null) => void;
  isLoading: boolean;
  getOptionId: (option: BuildingInterface) => string;
  getOptionLabel: (option: BuildingInterface) => string;
  allLabel?: string;
  emptyLabel?: string;
  loadingLabel?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  buttonClassName?: string;
};

function GenericSelect({
  options,
  selected,
  onSelect,
  isLoading,
  getOptionId,
  getOptionLabel,
  allLabel = "Все",
  emptyLabel,
  loadingLabel,
  startAdornment,
  endAdornment,
  buttonClassName = "white-btn",
}: GenericSelectProps) {
  const [openModal, setOpenModal] = React.useState(false);
  const selectedId = selected ? getOptionId(selected) : null;

  const handleSelect = (option: BuildingInterface | null) => {
    onSelect(option);
    setOpenModal(false);
  };

  return (
    <Box sx={{ display: "flex", position: "relative", width: "100%" }}>
      <Button
        onClick={() => setOpenModal(true)}
        className={buttonClassName}
        sx={{ width: "100%", justifyContent: "space-between" }}
      >
        {startAdornment}
        {selected ? getOptionLabel(selected) : allLabel}
        {endAdornment}
      </Button>

      <SelectContent
        open={openModal}
        onClose={() => setOpenModal(false)}
        options={options}
        selectedId={selectedId}
        onSelect={handleSelect}
        isLoading={isLoading}
        getOptionId={getOptionId}
        getOptionLabel={getOptionLabel}
        allLabel={allLabel}
        emptyLabel={emptyLabel}
        loadingLabel={loadingLabel}
      />
    </Box>
  );
}

export default function SelectObjects({
  handleSelect,
  options,
  isLoading = false,
}: {
  handleSelect?: (building: BuildingInterface | null) => void;
  options: BuildingInterface[];
  isLoading?: boolean;
}) {
  const [selected, setSelected] = React.useState<Selection>(null);

  const onSelect = (building: BuildingInterface | null) => {
    setSelected(building);
    if (handleSelect) {
      handleSelect(building);
    }
  };

  return (
    <GenericSelect
      options={options}
      selected={selected}
      onSelect={onSelect}
      isLoading={isLoading}
      getOptionId={(option) => option.id}
      getOptionLabel={(option) => option.name}
      startAdornment={<ArrowLeft />}
      endAdornment={<ArrowRight />}
    />
  );
}
