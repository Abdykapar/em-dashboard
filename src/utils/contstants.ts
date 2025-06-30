import AdminIcon from "@/components/icons/AdminIcon";
import ClientIcon from "@/components/icons/ClientIcon";
import ContentIcon from "@/components/icons/ContentIcon";
import DashboardIcon from "@/components/icons/DashboardIcon";
import IntegrationIcon from "@/components/icons/IntegrationIcon";
import JournalIcon from "@/components/icons/JournalIcon";
import MainIcon from "@/components/icons/MainIcon";
import StorageIcon from "@/components/icons/StorageIcon";

export const menuItems = [
  {
    key: "main",
    name: "Общие",
    Icon: MainIcon,
  },
  {
    key: "journal",
    name: "Журнал действии",
    Icon: JournalIcon,
  },
  {
    key: "admin/general",
    name: "Админ",
    Icon: AdminIcon,
    children: [
      {
        key: "admin/general",
        name: "Общие",
      },
    ],
  },
  {
    key: "dashboard",
    name: "Дэшборд",
    Icon: DashboardIcon,
  },
  {
    key: "content",
    name: "Контент",
    Icon: ContentIcon,
  },
  {
    key: "clients",
    name: "Клиенты",
    Icon: ClientIcon,
  },
  {
    key: "storage",
    name: "Память",
    Icon: StorageIcon,
  },
  {
    key: "integration",
    name: "Интеграция с 1С",
    Icon: IntegrationIcon,
  },
];
