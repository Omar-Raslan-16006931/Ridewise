/**
 * Ridewise line icons. One stroke weight, round caps, 24px grid.
 * They inherit colour from the text around them.
 */
import type { ReactNode } from "react";

export type IconName =
  | "car"
  | "gauge"
  | "bars"
  | "space"
  | "toCampus"
  | "toHome"
  | "calendar"
  | "bolt"
  | "bell"
  | "send"
  | "key"
  | "exit"
  | "user"
  | "users"
  | "scale"
  | "chevronLeft"
  | "chevronRight"
  | "plus";

const paths: Record<IconName, ReactNode> = {
  car: (
    <>
      <path d="M4 16.5v-4.1c0-.5.1-1 .4-1.4l1.9-3.4c.4-.6 1-1 1.7-1h8c.7 0 1.3.4 1.7 1l1.9 3.4c.3.4.4.9.4 1.4v4.1" />
      <path d="M3.5 16.5h17M6.5 16.5v2M17.5 16.5v2M4.5 11.5h15" />
      <circle cx="8" cy="14" r=".9" fill="currentColor" stroke="none" />
      <circle cx="16" cy="14" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  gauge: (
    <>
      <path d="M3.5 17a8.5 8.5 0 1 1 17 0" />
      <path d="M12 17l3.6-5" />
      <circle cx="12" cy="17" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  bars: <path d="M5 19.5v-5M10 19.5v-10M15 19.5v-7M20 19.5V5" />,
  space: (
    <>
      <circle cx="9" cy="12" r="5.25" />
      <circle cx="15" cy="12" r="5.25" />
    </>
  ),
  toCampus: <path d="M7 17L17 7M9.5 7H17v7.5" />,
  toHome: <path d="M17 7L7 17M14.5 17H7V9.5" />,
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14" rx="3" />
      <path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5" />
    </>
  ),
  bolt: <path d="M13 3.5L6 13.5h5.5l-1 7 7-10H12l1-7z" />,
  bell: (
    <>
      <path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5l1.5-1.5z" />
      <path d="M10 20.5h4" />
    </>
  ),
  send: <path d="M20 4L4 11l6.5 2.5L13 20l7-16zM10.5 13.5L20 4" />,
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l8.5-8.5M16.5 6.5l2.5 2.5M14 9l2 2" />
    </>
  ),
  exit: (
    <>
      <path d="M13.5 4.5H7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h6.5" />
      <path d="M10.5 12H20M16.5 8.5L20 12l-3.5 3.5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.5" r="4" />
      <path d="M4.5 20c1.4-3.3 4.2-5 7.5-5s6.1 1.7 7.5 5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="9" r="3.5" />
      <path d="M3 19.5c1.1-2.8 3.3-4.3 6-4.3s4.9 1.5 6 4.3" />
      <path d="M15.5 5.6a3.5 3.5 0 0 1 0 6.8M17.5 15.4c1.6.6 2.8 2 3.5 4.1" />
    </>
  ),
  scale: (
    <>
      <path d="M12 4v16M7 20h10M5 7.5h14" />
      <path d="M5 7.5L2.5 13a3 3 0 0 0 5 0L5 7.5zM19 7.5L16.5 13a3 3 0 0 0 5 0L19 7.5z" />
    </>
  ),
  chevronLeft: <path d="M14.5 6l-6 6 6 6" />,
  chevronRight: <path d="M9.5 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
};

export function Icon({ name, size = 22, strokeWidth = 1.8, className }: { name: IconName; size?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
