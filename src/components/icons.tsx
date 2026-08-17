import React from "react";

type P = { className?: string };
const base = (cls?: string) => ({
  className: cls ?? "w-5 h-5",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

/* Marchio: impronta piena */
export const PawSolid = ({ className }: P) => (
  <svg className={className ?? "w-6 h-6"} viewBox="0 0 32 32" fill="currentColor">
    <path d="M16 26c-4.1 0-7.2-2.3-7.2-5.1 0-3.3 3.1-6.9 7.2-6.9s7.2 3.6 7.2 6.9C23.2 23.7 20.1 26 16 26zm-8.7-10.6c-1.8 0-3.2-1.9-3.2-4.1s1.4-3.9 3.2-3.9 3.2 1.7 3.2 3.9-1.4 4.1-3.2 4.1zm17.4 0c-1.8 0-3.2-1.9-3.2-4.1s1.4-3.9 3.2-3.9 3.2 1.7 3.2 3.9-1.4 4.1-3.2 4.1zM11.6 8.6c-1.7-.5-2.5-2.5-1.9-4.4.6-1.9 2.4-3 4.1-2.5 1.7.5 2.5 2.5 1.9 4.4-.6 1.9-2.4 3-4.1 2.5zm8.8 0c-1.7.5-3.5-.6-4.1-2.5-.6-1.9.2-3.9 1.9-4.4 1.7-.5 3.5.6 4.1 2.5.6 1.9-.2 3.9-1.9 4.4z" />
  </svg>
);

export const IconBrain = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M12 4.5a3 3 0 0 0-3 3 3.2 3.2 0 0 0-2.4 3.1c0 .7.2 1.3.6 1.8A3.3 3.3 0 0 0 6.5 15a3.3 3.3 0 0 0 3.3 3.3c.3 1 .9 1.9 2.2 1.9s1.9-.9 2.2-1.9A3.3 3.3 0 0 0 17.5 15a3.3 3.3 0 0 0-.7-2.6c.4-.5.6-1.1.6-1.8a3.2 3.2 0 0 0-2.4-3.1 3 3 0 0 0-3-3z" />
    <path d="M12 4.5V20M9.4 9.5c1 .3 1.8 1 2.6 1s1.6-.7 2.6-1M9 14.8c1.1-.6 2-.6 3-.2s1.9.4 3-.2" />
  </svg>
);

export const IconBone = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M7.6 10.2 5.7 8.3a2.4 2.4 0 1 1 3.4-3.4 2.4 2.4 0 1 1 3.4 3.4l-1.9 1.9m3.2 3.2 1.9 1.9a2.4 2.4 0 1 0 3.4 3.4 2.4 2.4 0 1 0-3.4-3.4l1.9-1.9M7.6 10.2l6.4 6.4M7.6 13.6l6.4-6.4" transform="translate(0,1.5)" />
  </svg>
);

export const IconShield = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M12 3.2 5 5.8v5.4c0 4.4 2.9 7.6 7 9.6 4.1-2 7-5.2 7-9.6V5.8L12 3.2z" />
    <path d="m9.2 11.8 2 2 3.8-4" />
  </svg>
);

export const IconMap = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M12 20.5s6.5-5.6 6.5-10A6.5 6.5 0 0 0 5.5 10.5c0 4.4 6.5 10 6.5 10z" />
    <circle cx="12" cy="10.4" r="2.3" />
  </svg>
);

export const IconChat = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V6.5z" />
    <path d="M8 9h8M8 12h5" />
  </svg>
);

export const IconCalendar = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="4" y="5.5" width="16" height="15" rx="2" />
    <path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5M8 14h2.5M13.5 14H16M8 17h2.5" />
  </svg>
);

export const IconTrophy = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M8 4h8v6a4 4 0 0 1-8 0V4z" />
    <path d="M8 5.5H5.5a0 0 0 0 0 0 0c0 2.6 1 4 2.5 4.4M16 5.5h2.5c0 2.6-1 4-2.5 4.4M12 14v3M8.5 20h7M9.5 17h5v3h-5z" />
  </svg>
);

export const IconGauge = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M4 15.5a8 8 0 1 1 16 0" />
    <path d="M12 15.5 15.8 9" />
    <circle cx="12" cy="15.5" r="1.4" />
  </svg>
);

export const IconLayers = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="m12 3.5 8 4-8 4-8-4 8-4z" />
    <path d="m4 11.5 8 4 8-4M4 15.5l8 4 8-4" />
  </svg>
);

export const IconLoop = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3L20 9.5M20 9.5V4.8M20 9.5h-4.7M19.5 12a7.5 7.5 0 0 1-12.8 5.3L4 14.5M4 14.5v4.7M4 14.5h4.7" />
  </svg>
);

export const IconFlag = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M5.5 21V4.5M5.5 4.5c4.5-2.4 8.5 2.4 13 0v9c-4.5 2.4-8.5-2.4-13 0" />
  </svg>
);

export const IconHeartPaw = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M12 20.5S4 15.2 4 9.7A4.4 4.4 0 0 1 8.4 5.3c1.5 0 2.9.8 3.6 2a4.3 4.3 0 0 1 3.6-2A4.4 4.4 0 0 1 20 9.7c0 5.5-8 10.8-8 10.8z" />
    <path d="M12 14.8c-1.3 0-2.3-.8-2.3-1.7 0-1.1 1-2.2 2.3-2.2s2.3 1.1 2.3 2.2c0 .9-1 1.7-2.3 1.7zm-2.7-3.5c-.6 0-1-.6-1-1.3s.4-1.2 1-1.2 1 .5 1 1.2-.4 1.3-1 1.3zm5.4 0c-.6 0-1-.6-1-1.3s.4-1.2 1-1.2 1 .5 1 1.2-.4 1.3-1 1.3z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconEye = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M3.5 12S6.5 6.5 12 6.5 20.5 12 20.5 12 17.5 17.5 12 17.5 3.5 12 3.5 12z" />
    <circle cx="12" cy="12" r="2.6" />
  </svg>
);

export const IconServer = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="4" y="4.5" width="16" height="6" rx="1.5" />
    <rect x="4" y="13.5" width="16" height="6" rx="1.5" />
    <path d="M7.2 7.5h.01M10 7.5h.01M7.2 16.5h.01M10 16.5h.01M16.8 7.5h-3M16.8 16.5h-3" />
  </svg>
);

export const IconArrow = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M4 12h15M13.5 5.5 20 12l-6.5 6.5" />
  </svg>
);

export const IconCheck = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="m4.5 12.5 5 5L19.5 6.5" />
  </svg>
);

export const IconDoc = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M6.5 3.5h7L18.5 8v12.5h-12V3.5z" />
    <path d="M13.5 3.5V8h5M9 12h6M9 15.5h6" />
  </svg>
);

export const IconStamp = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M9.5 10.5c.8-1.5.5-3-.3-4.4A2.9 2.9 0 0 1 12 4.5a2.9 2.9 0 0 1 2.8 1.6c-.8 1.4-1.1 2.9-.3 4.4" />
    <path d="M5 14.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2H5v-2zM6 19.5h12" />
  </svg>
);
