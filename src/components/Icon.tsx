const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6", chevron: "m6 9 6 6 6-6", close: "M6 6l12 12M18 6 6 18", menu: "M4 7h16M4 12h16M4 17h10",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6", pin: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  check: "m5 12.5 4.5 4.5L19 7.5", plus: "M12 5v14M5 12h14", left: "M15 6l-6 6 6 6", right: "m9 6 6 6-6 6",
  pause: "M8 5v14M16 5v14", play: "M8 5l11 7-11 7z", cap: "M12 5 2 10l10 5 10-5zM6 12.5V17c3.5 2.5 8.500 2.500 12 0v-4.500",
  heart: "M12 20S4 15 4 9.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15 12 20 12 20z",
  book: "M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z",
  home: "M4 11l8-7 8 7v9H4zM10 20v-6h4v6", bus: "M5 5h14v12H5zM5 11h14M8 17v2M16 17v2M8 14h.01M16 14h.01",
  cross: "M9 4h6v5h5v6h-5v5H9v-5H4V9h5z", users: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3 2.800 3 5.500",
} as const;
export type IconName = keyof typeof paths;
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
