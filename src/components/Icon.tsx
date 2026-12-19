const paths: Record<string, string> = {
  carpet: "M4 5h13a3 3 0 0 1 3 3v8M4 5v11h13M4 16v3M8 16v3M12 16v3M17 16a3 3 0 1 0 3-3 2 2 0 0 0-2 2M8 9h5",
  chair: "M7 11V6a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v5M4 12a2 2 0 1 1 4 0v3h8v-3a2 2 0 1 1 4 0v6H4zM6 18v3M18 18v3",
  sofa: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M2.5 13a2 2 0 0 1 4 0v2h11v-2a2 2 0 0 1 4 0v5h-19zM12 5v10M5 18v2M19 18v2",
  stairs: "M3 20h4v-4h4v-4h4V8h4V4h2M3 20v-3M21 4v16h-6",
  rug: "M6 4h12v16H6zM9 8h6v8H9zM12 10.5v3M6 4V2M10 4V2M14 4V2M18 4V2M6 20v2M10 20v2M14 20v2M18 20v2",
  mattress: "M3 11a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6H3zM3 13h18M5 17v3M19 17v3M7 8V6a1 1 0 0 1 1-1h3v3M13 8V5h3a1 1 0 0 1 1 1v2",
  paw: "M12 12c-2.8 0-5 2.5-5 4.8C7 18.6 8.2 20 10 20c.8 0 1.3-.4 2-.4s1.2.4 2 .4c1.8 0 3-1.4 3-3.200C17 14.5 14.8 12 12 12zM5 9.500a1.5 2 0 1 0 .01 4 1.5 2 0 0 0 0-4M19 9.500a1.5 2 0 1 0 .01 4 1.5 2 0 0 0 0-4M9 4a1.6 2.3 0 1 0 .01 4.600A1.6 2.3 0 0 0 9 4M15 4a1.6 2.3 0 1 0 .01 4.600A1.6 2.3 0 0 0 15 4",
  phone: "M6.6 10.800c1.4 2.8 3.8 5.1 6.6 6.600l2.2-2.200c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1z",
  message: "M4 5h16v11H9l-5 4zM8 9h8M8 12.500h5",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  quote: "M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7",
  pin: "M12 21s7-6.2 7-11.500A7 7 0 0 0 5 9.500C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4",
  check: "M5 12.500l4.5 4.500L19 7.5",
  arrow: "M9 5l7 7-7 7",
  chevron: "M5 9l7 7 7-7",
  tool: "M14 3l7 7-3 1-5-5zM15.5 8.500L5 19a1.4 1.4 0 0 1-2-2L13.5 6.5",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
  home: "M3 11l9-8 9 8M5.5 9.500V20h13V9.500M10 20v-6h4v6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c.5-4 3.8-6 8-6s7.5 2 8 6",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 11v5.500M12 7.500v.1",
  camera: "M3 8h4l2-3h6l2 3h4v11H3zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7",
};

export type IconName = keyof typeof paths;

export default function Icon({ name, className = "h-5 w-5", strokeWidth = 1.7 }: { name: string; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
