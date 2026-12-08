import AdminIcon from "@/components/icons/AdminIcon";
import ClientIcon from "@/components/icons/ClientIcon";
import DashboardIcon from "@/components/icons/DashboardIcon";
// import JournalIcon from '@/components/icons/JournalIcon';
import MainIcon from "@/components/icons/MainIcon";
import MainRoleIcon from "@/components/icons/MainRoleIcon";
import Accounting from "@/components/icons/Accounting";
import AnalyticsIcon from "@/components/icons/AnalyticsIcon";
import ObjectsIcon from "@/components/icons/ObjectsIcon";
import NoteIcon from "@/components/icons/NoteIcon";
import EmployeeIcon from "@/components/icons/EmployeeIcon";
import FolderOpenIcon from "@/components/icons/FolderOpenIcon";
import PeopleIcon from "@/components/icons/PeopleIcon";
import MessagesIcon from "@/components/icons/MessagesIcon";
import ArchiveBookIcon from "@/components/icons/ArchiveBookIcon";
import FilterIcon from "@/components/icons/FilterIcon";
import EditIcon from "@/components/icons/EditIcon";
import RatingIcon from "@/components/icons/RatingIcon";
import TaskSquareIcon from "@/components/icons/TaskSquareIcon";
import DollarSquareIcon from "@/components/icons/DollarSquareIcon";
import PresentationIcon from "@/components/icons/PresentationIcon";
import Profile2UserIcon from "@/components/icons/Profile2UserIcon";
import MedalIcon from "@/components/icons/MedalIcon";
import JournalIcon from "@/components/icons/JournalIcon";
import { WebhookIcon } from "lucide-react";
import WalletIcon from "@/components/icons/WalletIcon";

export const roles = [
  {
    title: "Главная",
    icon: MainRoleIcon,
    key: "main",
  },
  {
    title: "Задачи",
    icon: DashboardIcon,
    key: "tasks",
  },
  {
    title: "Бухгалтерия",
    icon: Accounting,
    key: "accounting",
  },
  {
    title: "Аналитика",
    icon: AnalyticsIcon,
    key: "analytics",
  },
  {
    title: "Объекты",
    icon: ObjectsIcon,
    key: "objects",
  },
  {
    title: "Заявки",
    icon: NoteIcon,
    key: "applications",
  },
  {
    title: "Сотрудники",
    icon: EmployeeIcon,
    key: "employee",
  },
  {
    title: "Документы",
    icon: FolderOpenIcon,
    key: "documents",
  },
  {
    title: "Клиенты",
    icon: PeopleIcon,
    key: "clients",
  },
  {
    title: "Чат",
    icon: MessagesIcon,
    key: "chat",
  },
  {
    title: "Блокнот",
    icon: ArchiveBookIcon,
    key: "notebook",
  },
  {
    title: "Воронка",
    icon: FilterIcon,
    key: "funnel",
  },
  {
    title: "На подпись",
    icon: EditIcon,
    key: "for_signature",
  },
  {
    title: "Рейтинг",
    icon: RatingIcon,
    key: "rating",
  },
];

export const month = [
  {
    key: 1,
    name: "Январь",
  },
  {
    key: 2,
    name: "Февраль",
  },
  {
    key: 3,
    name: "Март",
  },
  {
    key: 4,
    name: "Апрель",
  },
  {
    key: 5,
    name: "Май",
  },
  {
    key: 6,
    name: "Июнь",
  },
  {
    key: 7,
    name: "Июль",
  },
  {
    key: 8,
    name: "Август",
  },
  {
    key: 9,
    name: "Сентябрь",
  },
  {
    key: 10,
    name: "Октябрь",
  },
  {
    key: 11,
    name: "Ноябрь",
  },
  {
    key: 12,
    name: "Декабрь",
  },
];

export const CalendarType = {
  MONTHLY: "month",
  WEEKLY: "week",
};

export const PERMISSIONS = {
  MAIN: "main",
  ACCOUNTING: "accounting",
  ANALYTICS: "analytics",
  STAFF_REQUESTS: "staff_requests",
  USERS: "users",
  ISSUES: "issues",
  DOCUMENTS: "documents",
  OBJECTS: "objects",
  NOTEPADS: "notepads",
  CHAT: "chat",
  SALES_FUNNELS: "sales_funnels",
  SIGNATURES: "signatures",
  RATING: "rating",
  ROLES: "roles",
  CLIENTS: "clients",
  OWNER_CLIENTS: "owner_clients",
  BUILDINGS: "buildings",
  GENERAL: "general",
  EMPLOYEE: "users",
  SETTINGS: "settings",
  JOURNAL: "logs",
  WEBSITE: "website",
  FINANCE_INFO: "finance_info",
};

export const PERMISSION_MAINS = {
  [PERMISSIONS.MAIN]: ["full_main_access"],
  [PERMISSIONS.ACCOUNTING]: ["full_accounting_access"],
  [PERMISSIONS.ANALYTICS]: ["full_analytics_access"],
  [PERMISSIONS.STAFF_REQUESTS]: [
    "full_staff_requests_access",
    "manage_staff_requests",
  ],
  [PERMISSIONS.USERS]: ["full_users_access"],
  [PERMISSIONS.ISSUES]: ["full_issues_access"],
  [PERMISSIONS.DOCUMENTS]: ["full_documents_access", "view_documents"],
  // [PERMISSIONS.OBJECTS]: ["objects"],
  [PERMISSIONS.NOTEPADS]: ["full_notepads_access"],
  [PERMISSIONS.CHAT]: ["full_chat_access", "manage_chat"],
  [PERMISSIONS.SALES_FUNNELS]: [
    "full_sales_funnels_access",
    "manage_sales_funnels",
  ],
  [PERMISSIONS.SIGNATURES]: ["full_signatures_access"],
  [PERMISSIONS.ROLES]: ["full_roles_access"],
  [PERMISSIONS.CLIENTS]: ["full_clients_access"],
  [PERMISSIONS.BUILDINGS]: ["full_buildings_access", "manage_buildings"],
  [PERMISSIONS.WEBSITE]: ["full_website_access"],
};

export function filterModulesByMainPermissions<
  T extends {
    code_name: string;
    permissions: {
      full: { codename: string; value: boolean };
      some: { codename: string; value: boolean }[];
    };
  },
>(modules: T[]): T[] {
  return modules.filter((module) => {
    const allPermissions = [
      module.permissions.full,
      ...module.permissions.some,
    ];
    const mainPermissions = PERMISSION_MAINS[module.code_name] ?? [];
    return allPermissions.some(
      (permission) =>
        permission.value && mainPermissions.includes(permission.codename),
    );
  });
}

export const permissionLabels: Record<string, string> = {
  main: "Главная",
  accounting: "Бухгалтерия",
  analytics: "Аналитика",
  staff_requests: "Заявки",
  users: "Сотрудники",
  issues: "Задачи",
  documents: "Документы",
  objects: "Объекты",
  notepads: "Блокнот",
  chat: "Чат",
  sales_funnels: "Воронка",
  signatures: "На подпись",
  rating: "Рейтинг",
  roles: "Роли",
  clients: "Клиенты",
  buildings: "Объекты",
  admin_clients: "Админ Клиенты",
  logs: "Журнал действий",
  website: "Website",
};

export const extraFunctionPermissions = {
  [PERMISSIONS.BUILDINGS]: {
    manage_buildings: "Бронировать & Продажа",
    share: "Только делиться",
  },
  [PERMISSIONS.STAFF_REQUESTS]: {
    manage_issues: "Управлять вопросами",
    view_only: "Только просмотр",
  },
  [PERMISSIONS.USERS]: {
    manage_users: "Управлять пользователями",
    view_only: "Только просмотр",
  },
  [PERMISSIONS.DOCUMENTS]: {
    manage_documents: "Управлять документами",
    view_only: "Только просмотр",
  },
  [PERMISSIONS.CLIENTS]: {
    manage_clients: "Управлять клиентами",
    view_only: "Только просмотр",
  },
  [PERMISSIONS.CHAT]: {
    full_access: "Полный доступ",
    view_only: "Только просмотр",
  },
  [PERMISSIONS.SALES_FUNNELS]: {
    manage_funnels: "Управлять воронками",
    view_only: "Только просмотр",
  },
};

export const extraFunctionsList = [
  PERMISSIONS.BUILDINGS,
  PERMISSIONS.STAFF_REQUESTS,
  // PERMISSIONS.USERS,
  PERMISSIONS.DOCUMENTS,
  // PERMISSIONS.CLIENTS,
  // PERMISSIONS.CHAT,
  PERMISSIONS.SALES_FUNNELS
];

export const PERMISSIONS_LABEL: { [key: string]: string } = {
  full_buildings_access: "Админ",
  full_documents_access: "Админ",
  // share_buildings: "Только делиться",
  full_staff_requests_access: "Бухгалтер",
  manage_staff_requests: "Снабженец",
  // awaiting_approval_staff_requests: "Прораб",
  // manager: "Менеджер",
  // manage_own_clients_only: "Только свои клиенты",
  // download_documents: "Возможность скачать док`ументы",
  view_documents: "Только просмотр",
  // download_excel_clients: "Возможность скачать по Excel",
  // view_clients: "Только просмотр",
  full_chat_access: "Чат",
  manage_chat: "Колл Центр",
  view_others_clients: "Видеть других клиентов",
  full_sales_funnels_access: "Менеджер продаж",
  manage_sales_funnels: "Продавец",
  manage_signatures: "Бухгалтер",
  // full_users_access: "Админ",
  manage_buildings: "Менеджер продаж",
  // full_clients_access: "Клиенты",
  // manage_clients: "Админ клиенты"
};

export const OWNER_PERMISSIONS = ["full_users_access"];

export const PERMISSIONS_LINKS = {
  [PERMISSIONS.STAFF_REQUESTS]: "/applications",
  [PERMISSIONS.EMPLOYEE]: "/employee",
  [PERMISSIONS.DOCUMENTS]: "/documents",
  [PERMISSIONS.CLIENTS]: "/users",
  [PERMISSIONS.OWNER_CLIENTS]: "/users",
  [PERMISSIONS.USERS]: "/employee",
  [PERMISSIONS.CHAT]: "/chat",
  [PERMISSIONS.SALES_FUNNELS]: "/funnel",
  [PERMISSIONS.SIGNATURES]: "/signature",
  [PERMISSIONS.RATING]: "/rating",
  [PERMISSIONS.ROLES]: "/admin",
  [PERMISSIONS.OBJECTS]: "/objects",
  [PERMISSIONS.BUILDINGS]: "/buildings",
  [PERMISSIONS.NOTEPADS]: "/notebook",
  [PERMISSIONS.ANALYTICS]: "/analytics",
  [PERMISSIONS.ACCOUNTING]: "/accounting",
  [PERMISSIONS.MAIN]: "/main",
  [PERMISSIONS.GENERAL]: "/general",
  [PERMISSIONS.SETTINGS]: "/settings",
  [PERMISSIONS.JOURNAL]: "/journal",
  [PERMISSIONS.ISSUES]: "/tasks",
  [PERMISSIONS.WEBSITE]: "/site-admin",
  [PERMISSIONS.FINANCE_INFO]: "/finance-info",
};

export const menuItems = [
  {
    key: PERMISSIONS.MAIN,
    name: "Главная",
    Icon: MainRoleIcon,
    href: "main",
  },
  {
    key: PERMISSIONS.ACCOUNTING,
    name: "Бухгалтерия",
    Icon: DollarSquareIcon,
    href: "accounting",
  },
  {
    key: PERMISSIONS.FINANCE_INFO,
    name: "Finance info",
    Icon: WalletIcon,
    href: "finance-info",
  },
  {
    key: PERMISSIONS.ANALYTICS,
    name: "Аналитика",
    Icon: PresentationIcon,
    href: "analytics",
  },
  {
    key: PERMISSIONS.STAFF_REQUESTS,
    name: "Заявки",
    Icon: NoteIcon,
    href: "applications",
  },
  {
    key: PERMISSIONS.EMPLOYEE,
    name: "Сотрудники",
    Icon: Profile2UserIcon,
    href: "employee",
  },
  {
    key: PERMISSIONS.ISSUES,
    name: "Задачи",
    Icon: TaskSquareIcon,
    href: "tasks",
  },
  {
    key: "general",
    name: "Общие",
    Icon: MainIcon,
    href: "/",
  },
  {
    key: PERMISSIONS.JOURNAL,
    name: "Журнал действии",
    Icon: JournalIcon,
    href: "journal",
  },
  {
    key: "roles",
    name: "Админ",
    Icon: AdminIcon,
    href: "admin",
    children: [
      {
        key: "admin/general",
        code: "full_users_access",
        name: "Общие",
        href: "admin/general",
      },
      {
        key: "admin/role",
        code: "full_roles_access",
        href: "admin/role",
        name: "Роли",
      },
      {
        href: "admin/employee",
        code: "full_users_access",
        key: "admin/employee",
        name: "Новый Сотрудник",
      },
      {
        href: "admin/call-center",
        code: "manage_chat",
        key: "admin/call-center",
        name: "Колл Центр",
      },
    ],
  },
  //   {
  //     key: "dashboard",
  //     name: "Дэшборд",
  //     Icon: DashboardIcon,
  //   },
  //   {
  //     key: "content",
  //     name: "Контент",
  //     Icon: ContentIcon,
  //   },
  // {
  //   key: "admin_clients",
  //   href: "clients",
  //   name: "Клиенты",
  //   Icon: ClientIcon,
  //   children: [
  //     {
  //       href: "clients/main",
  //       code: "clients/main",
  //       name: "Клиенты 1С",
  //     },
  // {
  //   href: 'clients/base',
  //   name: 'База клиентов'
  // }
  // ],
  // },
  {
    href: "users",
    name: "Клиенты",
    Icon: ClientIcon,
    key: "owner_clients",
  },
  {
    key: PERMISSIONS.DOCUMENTS,
    href: "documents",
    name: "Документы",
    Icon: FolderOpenIcon,
  },
  {
    key: PERMISSIONS.OBJECTS,
    href: "objects",
    name: "Объекты",
    Icon: ObjectsIcon,
  },
  {
    key: PERMISSIONS.BUILDINGS,
    href: "buildings",
    name: "Объекты",
    Icon: ObjectsIcon,
  },
  {
    key: PERMISSIONS.WEBSITE,
    name: "Website",
    Icon: WebhookIcon,
    href: "site-admin",
  },
  {
    key: PERMISSIONS.NOTEPADS,
    href: "notebook",
    name: "Блокнот",
    Icon: ArchiveBookIcon,
  },
  {
    href: "chat",
    key: PERMISSIONS.CHAT,
    name: "Чат",
    Icon: MessagesIcon,
  },
  {
    href: "funnel",
    key: PERMISSIONS.SALES_FUNNELS,
    name: "Воронка",
    Icon: FilterIcon,
  },
  {
    key: PERMISSIONS.SIGNATURES,
    href: "signature",
    name: "На подпись",
    Icon: EditIcon,
  },
  {
    href: "rating",
    key: PERMISSIONS.RATING,
    name: "Рейтинг",
    Icon: MedalIcon,
  },
];

export const OWNER_LINKS = [
  PERMISSIONS_LINKS[PERMISSIONS.MAIN],
  PERMISSIONS_LINKS[PERMISSIONS.ACCOUNTING],
  PERMISSIONS_LINKS[PERMISSIONS.FINANCE_INFO],
  PERMISSIONS_LINKS[PERMISSIONS.ANALYTICS],
  PERMISSIONS_LINKS[PERMISSIONS.STAFF_REQUESTS],
  PERMISSIONS_LINKS[PERMISSIONS.EMPLOYEE],
  PERMISSIONS_LINKS[PERMISSIONS.ISSUES],
  PERMISSIONS_LINKS[PERMISSIONS.OBJECTS],
  PERMISSIONS_LINKS[PERMISSIONS.NOTEPADS],
  PERMISSIONS_LINKS[PERMISSIONS.CHAT],
  PERMISSIONS_LINKS[PERMISSIONS.SALES_FUNNELS],
  PERMISSIONS_LINKS[PERMISSIONS.SIGNATURES],
  // PERMISSIONS_LINKS[PERMISSIONS.RATING],
  PERMISSIONS_LINKS[PERMISSIONS.GENERAL],
  PERMISSIONS_LINKS[PERMISSIONS.OWNER_CLIENTS],
  // PERMISSIONS_LINKS[PERMISSIONS.ROLES],
  PERMISSIONS_LINKS[PERMISSIONS.SETTINGS],
];

export const ADMIN_LINKS = [
  PERMISSIONS_LINKS[PERMISSIONS.JOURNAL],
  PERMISSIONS_LINKS[PERMISSIONS.ROLES],
  PERMISSIONS_LINKS[PERMISSIONS.DOCUMENTS],
  PERMISSIONS_LINKS[PERMISSIONS.BUILDINGS],
  PERMISSIONS_LINKS[PERMISSIONS.WEBSITE],
];

export const NOT_NEEDED_TOKEN_LINKS = [
  "/user/setup-password/",
  "/reset-password",
];

export const PAYMENT_STATUSES = {
  PAID: "paid",
  PARTIAL: "partial",
  OVERDUE: "overdue",
  OVERPAYMENT: "overpay",
  COMPLETED: "completed",
};

export const PAYMENT_STATUS_LABELS: { [key: string]: string } = {
  [PAYMENT_STATUSES.PAID]: "Оплачено",
  [PAYMENT_STATUSES.PARTIAL]: "Частично",
  [PAYMENT_STATUSES.OVERDUE]: "Просрочено",
  [PAYMENT_STATUSES.OVERPAYMENT]: "Переплата",
  [PAYMENT_STATUSES.COMPLETED]: "Завершено",
};

export const PAYMENT_STATUS_COLORS: { [key: string]: string } = {
  [PAYMENT_STATUSES.PAID]: "success",
  [PAYMENT_STATUSES.PARTIAL]: "secondary",
  [PAYMENT_STATUSES.OVERDUE]: "error",
  [PAYMENT_STATUSES.OVERPAYMENT]: "info",
  [PAYMENT_STATUSES.COMPLETED]: "default",
};

export const statusTabs = [
  { name: "Все", value: "all" },
  { name: "Просроченные", value: PAYMENT_STATUSES.OVERDUE },
  { name: "Оплачено", value: PAYMENT_STATUSES.PAID },
  { name: "Частично", value: PAYMENT_STATUSES.PARTIAL },
  { name: "Переплата", value: PAYMENT_STATUSES.OVERPAYMENT },
  { name: "Завершено", value: PAYMENT_STATUSES.COMPLETED },
];

export const APPLICATION_STATUSES = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
  ARCHIVED: "ARCHIVED",
  AWAITING_FOR_APPROVAL: "AWAITING_FOR_APPROVAL",
};

export const EXTRA_PERMISSIONS_NEEDED = {
  [PERMISSIONS.MAIN]: ["manage_clients"],
  [PERMISSIONS.ACCOUNTING]: ["manage_clients"],
  [PERMISSIONS.ANALYTICS]: ["manage_clients"],
  [PERMISSIONS.BUILDINGS]: [
    "manage_documents",
    "manage_apartments",
    "mark_apartments_as_sold",
    "view_apartments",
  ],
  [PERMISSIONS.STAFF_REQUESTS]: ["manage_documents", "delete_staff_requests"],
  [PERMISSIONS.CLIENTS]: ["view_clients", "edit_users"],
  [PERMISSIONS.SIGNATURES]: ["manage_documents"],
  [PERMISSIONS.ISSUES]: ["full_planner_access", "view_users"],
  [PERMISSIONS.DOCUMENTS]: ["full_papers_access"],
};

export const FUNNEL_STATUSES = {
  NEW_CLIENT: "new_client",
  IN_PROGRESS: "in_progress",
  DOCUMENT_PREPARATION: "document_preparation",
  DEAL_CLOSING: "deal_closing",
};

export const FUNNEL_STATUSES_LABELS: { [key: string]: string } = {
  [FUNNEL_STATUSES.NEW_CLIENT]: "Новый клиент",
  [FUNNEL_STATUSES.IN_PROGRESS]: "В обработке",
  [FUNNEL_STATUSES.DOCUMENT_PREPARATION]: "Подготовка документов",
  [FUNNEL_STATUSES.DEAL_CLOSING]: "Закрытие сделки",
};

export const CONVERSATION_TYPES = {
  PRIVATE: "private",
  GROUP: "group",
};
