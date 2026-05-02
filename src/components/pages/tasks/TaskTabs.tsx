/* eslint-disable @typescript-eslint/no-explicit-any */
import DefaultTable, {
  DefaultTableColumnType,
} from "@/components/elements/table/DefaultTable";
import TransitionModal from "@/components/elements/TransitionModal";
import Edit2Icon from "@/components/icons/Edit2Icon";
import TrashIcon from "@/components/icons/TrashIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { useBoardList } from "@/hooks/service/useBoardList";
import useModalHook from "@/hooks/useModalHook";
import { Box, IconButton } from "@mui/material";
import React, { useCallback, useMemo } from "react";
import TaskCreateTab from "./TaskCreateTab";
import ConfirmModal from "@/components/elements/ConfirmModal";
import { deleteBoard } from "@/services/tasks.service";
import { useAppSelector } from "@/store/hooks";

const columns: DefaultTableColumnType[] = [
  { key: "name", title: "Название" },
  { key: "actions", title: "Actions" },
];

const TableActions = ({ user, fetch }: any) => {
  const { setOpen, Modal: TaskModal } = useModalHook(TaskCreateTab);
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  const handleEdit = () => {
    setOpen(true);
  };

  const handleDelete = () => {
    setConfirmOpen(true);
  };

  function onDelete() {
    if (user?.id) {
      deleteBoard(user?.id).then(() => {
        fetch();
        setConfirmOpen(false);
      });
    }
  }

  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <IconButton onClick={handleEdit}>
        <Edit2Icon />
      </IconButton>
      <IconButton onClick={handleDelete}>
        <TrashIcon />
      </IconButton>

      <TaskModal data={user} fetchBoard={fetch} />

      {confirmOpen && (
        <ConfirmModal
          open={confirmOpen}
          handleClose={() => setConfirmOpen(false)}
          handleConfirm={onDelete}
          question="Вы уверены?"
          description="Вы действительно хотите удалить?"
        />
      )}
    </Box>
  );
};

export default function TaskTabs({
  openModal,
  setOpenModal,
  fetchBoards,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  fetchBoards: () => void;
}) {
  const { data, fetch, count } = useBoardList();
  const ferchData = useCallback(() => {
    fetch();
    fetchBoards();
  }, [fetch, fetchBoards]);
  const currentUser = useAppSelector((state) => state.user.currentUser);

  const isEditable = useCallback(
    (data: any) => {
      if (!data) return true;
      if (data?.created_by.id === currentUser?.id) return true;
      return false;
    },
    [data, currentUser],
  );
  const rows: any[] = useMemo(() => {
    return (data || []).map((user: any) => ({
      name: user.name,
      actions: isEditable(user) && (
        <TableActions user={user} fetch={ferchData} />
      ),
    }));
  }, [data, ferchData]);

  const handlePagination = useCallback((e: any, page: number) => {
    fetch({ page: page - 1 });
  }, []);

  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <CardLayout>
        <DefaultTable
          rows={rows}
          columns={columns}
          paginationProps={{
            count: Math.ceil(count / 10),
            onChange: handlePagination,
          }}
        />
      </CardLayout>
    </TransitionModal>
  );
}
