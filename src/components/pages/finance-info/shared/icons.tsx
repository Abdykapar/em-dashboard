// Feather-style stroke icons (16px by default) used across the Finance info pages.
import React from "react";

const Svg = ({ size = 16, strokeWidth = 2, children }: { size?: number; strokeWidth?: number; children: React.ReactNode }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden>
    {children}
  </svg>
);

export const TasksIcon = () => (
  <Svg>
    <path d="M9 11l3 3L22 4" />
    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
  </Svg>
);

export const CheckIcon = () => (
  <Svg>
    <polyline points="20 6 9 17 4 12" />
  </Svg>
);

export const ClockIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </Svg>
);

export const AlertIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </Svg>
);

export const WarningIcon = () => (
  <Svg>
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </Svg>
);

export const MoneyIcon = () => (
  <Svg>
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
  </Svg>
);

export const BoxIcon = () => (
  <Svg>
    <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
  </Svg>
);

export const TrendUpIcon = () => (
  <Svg>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </Svg>
);

export const TrendDownIcon = () => (
  <Svg>
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
    <polyline points="17 18 23 18 23 12" />
  </Svg>
);

export const SearchIcon = () => (
  <Svg>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Svg>
);

export const PlusIcon = ({ size = 24 }: { size?: number }) => (
  <Svg size={size} strokeWidth={1.6}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </Svg>
);

export const ImageIcon = () => (
  <Svg size={48} strokeWidth={1.3}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </Svg>
);

export const ChevronLeftIcon = () => (
  <Svg size={20} strokeWidth={1.6}>
    <polyline points="15 18 9 12 15 6" />
  </Svg>
);

export const ChevronRightIcon = () => (
  <Svg size={18} strokeWidth={1.6}>
    <polyline points="9 18 15 12 9 6" />
  </Svg>
);

export const ChevronDownIcon = () => (
  <Svg size={18} strokeWidth={1.6}>
    <polyline points="6 9 12 15 18 9" />
  </Svg>
);

export const ChartIcon = () => (
  <Svg size={22} strokeWidth={1.5}>
    <polyline points="3 3 3 21 21 21" />
    <polyline points="6 15 10 10 14 13 20 6" />
  </Svg>
);

export const ClipboardListIcon = () => (
  <Svg size={22} strokeWidth={1.5}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <polyline points="7 9 8.5 10.5 11 8" />
    <polyline points="7 15 8.5 16.5 11 14" />
    <line x1="13.5" y1="9.5" x2="17" y2="9.5" />
    <line x1="13.5" y1="15.5" x2="17" y2="15.5" />
  </Svg>
);

export const ClipboardCheckIcon = () => (
  <Svg size={22} strokeWidth={1.5}>
    <rect x="4" y="5" width="16" height="16" rx="4" />
    <path d="M9 3h6v4H9z" />
    <polyline points="9 13.5 11 15.5 15 11.5" />
  </Svg>
);

export const AlertCircleIcon = () => (
  <Svg size={22} strokeWidth={1.5}>
    <circle cx="12" cy="12" r="9.5" />
    <line x1="12" y1="7.5" x2="12" y2="13" />
    <line x1="12" y1="16.5" x2="12.01" y2="16.5" />
  </Svg>
);

export const ListChecksIcon = () => (
  <Svg size={22} strokeWidth={1.5}>
    <polyline points="3 5 4.5 6.5 7 4" />
    <polyline points="3 12 4.5 13.5 7 11" />
    <polyline points="3 19 4.5 20.5 7 18" />
    <line x1="10" y1="5.5" x2="21" y2="5.5" />
    <line x1="10" y1="12.5" x2="21" y2="12.5" />
    <line x1="10" y1="19.5" x2="21" y2="19.5" />
  </Svg>
);

export const EditIcon = () => (
  <Svg size={18} strokeWidth={1.6}>
    <path d="M16.5 3.5a2.1 2.1 0 013 3L8 18l-4 1 1-4z" />
    <line x1="3" y1="21.5" x2="21" y2="21.5" />
  </Svg>
);

export const TrashIcon = () => (
  <Svg size={18} strokeWidth={1.6}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
  </Svg>
);

/** Money step (payment from the accountant) */
export const CoinIcon = () => (
  <Svg size={20} strokeWidth={1.6}>
    <path d="M20.5 12a8.5 8.5 0 11-5-7.75" />
    <polyline points="17 3 21 3 21 7" />
    <line x1="21" y1="3" x2="15.5" y2="8.5" />
    <path d="M14.5 9.5c-.5-.8-1.4-1.2-2.5-1.2-1.4 0-2.5.8-2.5 1.9 0 2.6 5 1.3 5 3.9 0 1.1-1.1 1.9-2.5 1.9-1.1 0-2-.4-2.5-1.2M12 7v1.3M12 15.7V17" />
  </Svg>
);

/** Materials step */
export const PackageIcon = () => (
  <Svg size={20} strokeWidth={1.6}>
    <path d="M21 8l-9-5-9 5v8l9 5 9-5z" />
    <polyline points="3 8 12 13 21 8" />
    <line x1="12" y1="13" x2="12" y2="21" />
  </Svg>
);

/** Works step */
export const RulerIcon = () => (
  <Svg size={20} strokeWidth={1.6}>
    <rect x="2" y="8" width="20" height="8" rx="2" />
    <path d="M6 8v3M10 8v4M14 8v3M18 8v4" />
  </Svg>
);

export const CheckCircleIcon = () => (
  <Svg size={20} strokeWidth={1.6}>
    <circle cx="12" cy="12" r="9.5" />
    <polyline points="8 12.5 11 15.5 16.5 9.5" />
  </Svg>
);

export const UsersIcon = () => (
  <Svg>
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
  </Svg>
);

export const WrenchIcon = () => (
  <Svg>
    <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
  </Svg>
);

export const FileTextIcon = () => (
  <Svg>
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </Svg>
);

export const WalletIcon = () => (
  <Svg>
    <path d="M20 7H5a2 2 0 010-4h13v4" />
    <path d="M3 5v14a2 2 0 002 2h15a1 1 0 001-1v-4M21 11h-4a2 2 0 000 4h4z" />
  </Svg>
);

export const HomeIcon = () => (
  <Svg>
    <path d="M3 10l9-7 9 7v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </Svg>
);

export const PhoneIcon = ({ size = 14 }: { size?: number }) => (
  <Svg size={size}>
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" />
  </Svg>
);

export const PieChartIcon = () => (
  <Svg>
    <path d="M21.21 15.89A10 10 0 118 2.83" />
    <path d="M22 12A10 10 0 0012 2v10z" />
  </Svg>
);

export const LayersIcon = () => (
  <Svg>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </Svg>
);

export const TargetIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </Svg>
);

export const GridIcon = () => (
  <Svg>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M3 15h18M9 3v18" />
  </Svg>
);

export const ArrowUpIcon = ({ size = 14 }: { size?: number }) => (
  <Svg size={size}>
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </Svg>
);

export const ArrowDownIcon = ({ size = 14 }: { size?: number }) => (
  <Svg size={size}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </Svg>
);

export const TruckIcon = () => (
  <Svg>
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </Svg>
);
