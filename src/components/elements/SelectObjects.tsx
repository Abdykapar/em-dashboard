import { Box, Button, ClickAwayListener, Stack } from '@mui/material';
import React from 'react';
import ArrowLeft from '../icons/ArrowLeft';
import ArrowRight from '../icons/ArrowRight';
import { BuildingInterface } from '@/services/building.service';
import { WhiteButton } from './buttons/Buttons';
import { useSourceList } from '@/hooks/service/useSourceList';

const modalStyle = {
  width: '100%',
  minWidth: 240
};

type Selection = BuildingInterface | null;

type SelectContentProps<T> = {
  open: boolean;
  onClose: () => void;
  options: T[];
  selectedId: string | null;
  onSelect: (option: T | null) => void;
  isLoading: boolean;
  getOptionId: (option: T) => string;
  getOptionLabel: (option: T) => string;
  allLabel?: string;
  emptyLabel?: string;
  loadingLabel?: string;
};

function SelectContent<T>({
  open,
  onClose,
  options,
  onSelect,
  getOptionId,
  getOptionLabel,
  allLabel = 'Все'
}: SelectContentProps<T>) {
  if (!open) {
    return null;
  }

  return (
    <Box
      sx={{
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        mt: 1,
        zIndex: 1300
      }}
    >
      <ClickAwayListener onClickAway={onClose}>
        <Box
          sx={{
            ...modalStyle,
            bgcolor: 'background.paper',
            boxShadow: 24,
            borderRadius: '8px',
            outline: 'none'
          }}
        >
          <Stack>
            <WhiteButton
              label={allLabel}
              sx={{
                width: '100%',
                borderBottom: '0.5px solid var(--mui-palette-border-main)',
                borderRadius: '0 !important',
                borderTopLeftRadius: '8px !important',
                borderTopRightRadius: '8px !important'
              }}
              onClick={() => onSelect(null)}
            />
            {options.length
              ? options.map((option, index) => (
                  <WhiteButton
                    label={getOptionLabel(option)}
                    key={getOptionId(option)}
                    sx={{
                      width: '100%',
                      borderBottom: '0.5px solid var(--mui-palette-border-main)',
                      borderRadius: '0 !important',
                      ...(index === options.length - 1 && {
                        borderBottomLeftRadius: '8px !important',
                        borderBottomRightRadius: '8px !important'
                      })
                    }}
                    onClick={() => onSelect(option)}
                  />
                ))
              : null}
          </Stack>
        </Box>
      </ClickAwayListener>
    </Box>
  );
}

type GenericSelectProps<T> = {
  options: T[];
  selected: T | null;
  onSelect: (option: T | null) => void;
  isLoading: boolean;
  getOptionId: (option: T) => string;
  getOptionLabel: (option: T) => string;
  allLabel?: string;
  emptyLabel?: string;
  loadingLabel?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  buttonClassName?: string;
};

function GenericSelect<T>({
  options,
  selected,
  onSelect,
  isLoading,
  getOptionId,
  getOptionLabel,
  allLabel = 'Все',
  emptyLabel,
  loadingLabel,
  startAdornment,
  endAdornment,
  buttonClassName = 'white-btn'
}: GenericSelectProps<T>) {
  const [openModal, setOpenModal] = React.useState(false);
  const selectedId = selected ? getOptionId(selected) : null;

  const handleSelect = (option: T | null) => {
    onSelect(option);
    setOpenModal(false);
  };

  return (
    <Box sx={{ display: 'flex', position: 'relative', width: '100%' }}>
      <Button
        onClick={() => setOpenModal(true)}
        className={buttonClassName}
        sx={{ width: '100%', justifyContent: 'space-between' }}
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
  handleSelect
}: {
  handleSelect?: (building: BuildingInterface | null) => void;
}) {
  const [selected, setSelected] = React.useState<Selection>(null);
  const { data, isLoading } = useSourceList();
  const options = (data ?? []) as BuildingInterface[];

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
