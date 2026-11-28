import React from "react";

export const CoRaCrest: React.FC<{ size?: "sm" | "md" | "lg" }> = ({
  size = "md",
}) => {
  const dim = size === "sm" ? "w-10 h-10" : size === "lg" ? "w-20 h-20" : "w-12 h-12";
  return (
    <div
      className={`${dim} rounded-full border border-[#d4a84f] bg-gradient-to-br from-[#fff9e8] to-[#f2dc9b] flex items-center justify-center shrink-0 shadow-xs`}
      aria-label="Biểu tượng Cô Ra AI"
    >
      <svg
        viewBox="0 0 64 64"
        className="w-4/5 h-4/5 text-[#7f1811]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
        <circle cx="32" cy="24" r="7.5" fill="#f3d997" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M18 47c0-7.5 6.3-12 14-12s14 4.5 14 12"
          fill="#f3d997"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M21 18l11-5 11 5-11 4-11-4z" fill="#7f1811" />
        <path d="M40 19v6" stroke="#c98614" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export const NgoiSaoCrest: React.FC = () => (
  <svg
    viewBox="0 0 80 54"
    className="w-14 h-10 shrink-0"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Logo Trường THCS, THPT Ngôi Sao"
  >
    <path
      d="M8 29c0 11 11 19 26 19 10 0 18-3.5 23-9-6 3.5-13 5-21 5-12 0-21-6-21-15 0-6 5-11 12-13-11 1-19 6.5-19 13z"
      fill="#d4931b"
    />
    <path
      d="M14 25c0 8.5 9 14.5 21 14.5 8 0 15-2.5 19-6.5-5 2.5-11 3.8-17 3.8-10 0-17-4.5-17-11.5 0-4 3-7.5 8-9.3-8.5 1-14 4.5-14 9z"
      fill="#eab64a"
    />
    <path
      d="M46 6l3.4 9.6 10.2.2-8.1 6.1 3 9.7-8.5-5.7-8.5 5.7 3-9.7-8.1-6.1 10.2-.2L46 6z"
      fill="#fff8e3"
      stroke="#801812"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuillBookEmblem: React.FC = () => (
  <svg
    viewBox="0 0 110 100"
    className="w-20 h-20 md:w-24 md:h-24 shrink-0"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Open Book */}
    <path
      d="M10 74c15-6 30-5 44 4 14-9 29-10 44-4l-7 13c-13-5-26-4-37 4-11-8-24-9-37-4L10 74z"
      fill="#f5d996"
      stroke="#6e2e0e"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M15 69c14-5 27-4 39 5 12-9 25-10 39-5l-4 9c-12-4-23-3-35 4-12-7-23-8-35-4l-4-9z"
      fill="#fffaf0"
      stroke="#6e2e0e"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M54 74v14" stroke="#6e2e0e" strokeWidth="1.8" />
    <path d="M23 70c8-2 16-1 24 3M62 73c8-4 16-5 24-3" stroke="#b98b44" strokeWidth="1.3" strokeLinecap="round" />
    {/* Quill Feather */}
    <path
      d="M84 9C66 15 54 34 52 57l-4 14 7-11c17-10 29-28 29-51z"
      fill="#b47323"
      stroke="#5c280a"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M82 11C71 25 61 44 50 69"
      stroke="#fde8b0"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path d="M64 25l8 2M59 35l10 2M56 45l9 2" stroke="#5c280a" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const TeacherCapEmblem: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    className="w-10 h-10 shrink-0"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M24 6L4 15l20 9 20-9-20-9z" fill="#6b3410" stroke="#471f07" strokeWidth="1.5" />
    <path d="M13 19v7c0 3 5 6 11 6s11-3 11-6v-7" fill="#9a5c1d" stroke="#471f07" strokeWidth="1.4" />
    <path d="M40 17v11" stroke="#c98614" strokeWidth="2" strokeLinecap="round" />
    <circle cx="40" cy="29" r="2.2" fill="#c98614" />
    <circle cx="24" cy="34" r="4" fill="#6b3410" />
    <path d="M14 45c0-5 4.5-8 10-8s10 3 10 8" fill="#6b3410" />
  </svg>
);

export const HeroBackdropArtwork: React.FC = () => (
  <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Dong Son concentric bronze drum watermark behind center title */}
    <svg
      viewBox="0 0 500 500"
      className="absolute left-1/2 -top-24 -translate-x-1/2 w-[520px] h-[520px] opacity-[0.14]"
      fill="none"
    >
      <circle cx="250" cy="250" r="230" stroke="#9b6a1f" strokeWidth="2" />
      <circle cx="250" cy="250" r="195" stroke="#9b6a1f" strokeWidth="1.5" strokeDasharray="8 6" />
      <circle cx="250" cy="250" r="158" stroke="#9b6a1f" strokeWidth="2" />
      <circle cx="250" cy="250" r="115" stroke="#9b6a1f" strokeWidth="1.5" strokeDasharray="5 5" />
      <circle cx="250" cy="250" r="65" stroke="#9b6a1f" strokeWidth="2" />
      {Array.from({ length: 16 }).map((_, idx) => {
        const a = (idx * 22.5 * Math.PI) / 180;
        return (
          <line
            key={idx}
            x1={250 + Math.cos(a) * 70}
            y1={250 + Math.sin(a) * 70}
            x2={250 + Math.cos(a) * 155}
            y2={250 + Math.sin(a) * 155}
            stroke="#9b6a1f"
            strokeWidth="1.4"
          />
        );
      })}
    </svg>

    {/* Left Colosseum architectural silhouette */}
    <svg
      viewBox="0 0 360 220"
      className="hidden md:block absolute left-0 top-12 w-[310px] lg:w-[370px] opacity-35"
      fill="none"
    >
      <path
        d="M20 205V86c45-22 105-32 180-32 52 0 100 10 135 28v123H20z"
        fill="#dfb56b"
        stroke="#a7742a"
        strokeWidth="1.6"
      />
      <path d="M20 112c70-20 180-22 315-2M20 144c75-18 185-18 315 0M20 176c80-14 190-14 315 0" stroke="#9b6620" strokeWidth="1.4" />
      {Array.from({ length: 10 }).map((_, i) => {
        const x = 35 + i * 29;
        return (
          <g key={i}>
            <path d={`M${x} 105v-16a7 7 0 0 1 14 0v16`} fill="#f7e2a8" stroke="#9b6620" strokeWidth="1.1" />
            <path d={`M${x} 138v-17a7 7 0 0 1 14 0v17`} fill="#f7e2a8" stroke="#9b6620" strokeWidth="1.1" />
            <path d={`M${x} 171v-17a7 7 0 0 1 14 0v17`} fill="#f7e2a8" stroke="#9b6620" strokeWidth="1.1" />
          </g>
        );
      })}
    </svg>

    {/* Right Hoang Thanh Thang Long / Imperial Gate silhouette */}
    <svg
      viewBox="0 0 360 220"
      className="hidden md:block absolute right-0 top-14 w-[310px] lg:w-[370px] opacity-35"
      fill="none"
    >
      <rect x="35" y="135" width="290" height="70" fill="#dfb56b" stroke="#9b6620" strokeWidth="1.6" />
      <path d="M128 205v-34a20 20 0 0 1 40 0v34M190 205v-34a20 20 0 0 1 40 0v34M70 205v-28a16 16 0 0 1 32 0v28M256 205v-28a16 16 0 0 1 32 0v28" fill="#f7e2a8" stroke="#9b6620" strokeWidth="1.3" />
      <path d="M62 135l18-26h196l18 26H62z" fill="#c78a34" stroke="#8b5514" strokeWidth="1.5" />
      <rect x="112" y="80" width="136" height="30" fill="#e5be75" stroke="#9b6620" strokeWidth="1.4" />
      <path d="M92 80l24-22h128l24 22H92z" fill="#b86b24" stroke="#7d4310" strokeWidth="1.5" />
      <path d="M135 58l20-16h50l20 16H135z" fill="#c78a34" stroke="#7d4310" strokeWidth="1.4" />
    </svg>
  </div>
);

export const OpenBookCardIcon: React.FC = () => (
  <svg viewBox="0 0 72 54" className="w-14 h-11 mx-auto" fill="none">
    <path
      d="M6 12c11-3 21-1 30 5 9-6 19-8 30-5v31c-11-3-21-1-30 5-9-6-19-8-30-5V12z"
      fill="#7aa5cc"
      stroke="#233952"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M9 10c10-3 19-1 27 5 8-6 17-8 27-5v28c-10-3-19-1-27 5-8-6-17-8-27-5V10z"
      fill="#fffdf7"
      stroke="#233952"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <line x1="36" y1="15" x2="36" y2="43" stroke="#233952" strokeWidth="1.8" />
    <path d="M14 18c5-1 11 0 16 2M14 25c5-1 11 0 16 2M14 32c5-1 11 0 16 2M42 20c5-2 11-3 16-2M42 27c5-2 11-3 16-2M42 34c5-2 11-3 16-2" stroke="#8597aa" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const BookStackCardIcon: React.FC = () => (
  <svg viewBox="0 0 72 60" className="w-14 h-12 mx-auto" fill="none">
    <path d="M12 41h44l6-6H18l-6 6z" fill="#5e9972" stroke="#233952" strokeWidth="1.6" />
    <rect x="12" y="41" width="44" height="11" rx="2" fill="#3a6e4c" stroke="#233952" strokeWidth="1.6" />
    <path d="M16 27h42l5-6H21l-5 6z" fill="#e69e4a" stroke="#233952" strokeWidth="1.6" />
    <rect x="16" y="27" width="42" height="11" rx="2" fill="#c76e1d" stroke="#233952" strokeWidth="1.6" />
    <path d="M14 14h42l6-6H20l-6 6z" fill="#5a88b8" stroke="#233952" strokeWidth="1.6" />
    <rect x="14" y="14" width="42" height="11" rx="2" fill="#2d557e" stroke="#233952" strokeWidth="1.6" />
    <line x1="22" y1="19" x2="50" y2="19" stroke="#fff8e8" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="24" y1="32" x2="52" y2="32" stroke="#fff8e8" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="20" y1="46" x2="50" y2="46" stroke="#fff8e8" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const ChecklistClipboardIcon: React.FC<{ withPencil?: boolean }> = ({
  withPencil = false,
}) => (
  <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" fill="none">
    <rect x="12" y="10" width="36" height="46" rx="4" fill="#fffdf7" stroke="#7f1811" strokeWidth="2.4" />
    <rect x="22" y="6" width="16" height="8" rx="2" fill="#d99a26" stroke="#7f1811" strokeWidth="2" />
    <rect x="18" y="20" width="6" height="6" rx="1" stroke="#7f1811" strokeWidth="1.6" />
    <path d="M19 23l1.5 1.5 3-3" stroke="#7f1811" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="28" y1="23" x2="42" y2="23" stroke="#7f1811" strokeWidth="2" strokeLinecap="round" />
    <rect x="18" y="31" width="6" height="6" rx="1" stroke="#7f1811" strokeWidth="1.6" />
    <path d="M19 34l1.5 1.5 3-3" stroke="#7f1811" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="28" y1="34" x2="42" y2="34" stroke="#7f1811" strokeWidth="2" strokeLinecap="round" />
    <rect x="18" y="42" width="6" height="6" rx="1" stroke="#7f1811" strokeWidth="1.6" />
    <line x1="28" y1="45" x2="42" y2="45" stroke="#7f1811" strokeWidth="2" strokeLinecap="round" />
    {withPencil && (
      <g transform="translate(36 22) rotate(35)">
        <rect x="0" y="0" width="7" height="26" rx="1.5" fill="#e59c24" stroke="#5c280a" strokeWidth="1.5" />
        <polygon points="0,26 7,26 3.5,32" fill="#f7e2b2" stroke="#5c280a" strokeWidth="1.3" />
      </g>
    )}
  </svg>
);

export const ScalesEmblem: React.FC = () => (
  <svg viewBox="0 0 64 56" className="w-11 h-10 shrink-0" fill="none">
    <circle cx="32" cy="28" r="24" fill="#faecc6" stroke="#d49b2d" strokeWidth="1.8" />
    <line x1="32" y1="12" x2="32" y2="42" stroke="#b97710" strokeWidth="2.2" />
    <line x1="20" y1="18" x2="44" y2="18" stroke="#b97710" strokeWidth="2" strokeLinecap="round" />
    <path d="M20 18l-5 12h10l-5-12zM44 18l-5 12h10l-5-12z" stroke="#b97710" strokeWidth="1.5" fill="#f4cf7a" />
    <path d="M24 42h16" stroke="#b97710" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const DiplomaCapIcon: React.FC = () => (
  <svg viewBox="0 0 68 58" className="w-12 h-11 shrink-0" fill="none">
    <path d="M34 8L8 19l26 11 26-11L34 8z" fill="#3a2c24" stroke="#221710" strokeWidth="1.6" />
    <path d="M18 24v8c0 4 7 7 16 7s16-3 16-7v-8" fill="#4f3d32" stroke="#221710" strokeWidth="1.5" />
    <line x1="54" y1="21" x2="54" y2="33" stroke="#d49b2d" strokeWidth="2" />
    <rect x="14" y="38" width="38" height="10" rx="5" fill="#f6e7c4" stroke="#855825" strokeWidth="1.6" />
    <rect x="29" y="37" width="8" height="12" fill="#9c1c14" />
  </svg>
);

export const GrowthBarChartIcon: React.FC = () => (
  <svg viewBox="0 0 72 64" className="w-14 h-12 shrink-0" fill="none">
    <path d="M8 54h56" stroke="#5c4328" strokeWidth="2" strokeLinecap="round" />
    <rect x="12" y="38" width="10" height="16" rx="1.5" fill="#3b82b6" stroke="#24537a" strokeWidth="1.4" />
    <rect x="26" y="30" width="10" height="24" rx="1.5" fill="#eab308" stroke="#996d04" strokeWidth="1.4" />
    <rect x="40" y="23" width="10" height="31" rx="1.5" fill="#d95326" stroke="#8c2e10" strokeWidth="1.4" />
    <rect x="54" y="14" width="10" height="40" rx="1.5" fill="#2e8b57" stroke="#1b5936" strokeWidth="1.4" />
    <path d="M10 34L32 22l12 4L62 8" stroke="#7f1811" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M54 8h8v8" stroke="#7f1811" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const AiTutorBotEmblem: React.FC = () => (
  <svg viewBox="0 0 92 96" className="w-20 h-20 shrink-0" fill="none">
    {/* Antenna */}
    <line x1="46" y1="8" x2="46" y2="16" stroke="#475569" strokeWidth="2.5" />
    <circle cx="46" cy="7" r="4" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.5" />
    {/* Head */}
    <rect x="20" y="16" width="52" height="36" rx="16" fill="#eef4fb" stroke="#64748b" strokeWidth="2" />
    <rect x="27" y="23" width="38" height="22" rx="10" fill="#1e293b" />
    <circle cx="38" cy="34" r="4" fill="#38bdf8" />
    <circle cx="54" cy="34" r="4" fill="#38bdf8" />
    <path d="M41 40c2.5 2 7.5 2 10 0" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    {/* Body */}
    <rect x="26" y="54" width="40" height="28" rx="12" fill="#e2ecf7" stroke="#64748b" strokeWidth="2" />
    {/* Open AI book */}
    <path d="M16 62l22 6v20l-22-6V62z" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="1.6" />
    <path d="M60 62l-22 6v20l22-6V62z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.6" />
    <text x="23" y="79" fill="#ffffff" fontSize="10" fontWeight="bold">AI</text>
  </svg>
);

export const LotusScrollAccent: React.FC = () => (
  <svg viewBox="0 0 88 64" className="w-20 h-14 shrink-0" fill="none">
    <ellipse cx="44" cy="54" rx="28" ry="6" fill="#4f8b5a" stroke="#2c5935" strokeWidth="1.4" />
    <path d="M44 12c-7 10-8 22 0 34 8-12 7-24 0-34z" fill="#f7a8c4" stroke="#a63c65" strokeWidth="1.4" />
    <path d="M44 46c-14-4-20-16-14-26 8 6 13 15 14 26z" fill="#f48cb3" stroke="#a63c65" strokeWidth="1.4" />
    <path d="M44 46c14-4 20-16 14-26-8 6-13 15-14 26z" fill="#f48cb3" stroke="#a63c65" strokeWidth="1.4" />
    <path d="M44 48c-19 0-27-10-24-18 10 3 18 10 24 18z" fill="#fbcfe8" stroke="#a63c65" strokeWidth="1.3" />
    <path d="M44 48c19 0 27-10 24-18-10 3-18 10-24 18z" fill="#fbcfe8" stroke="#a63c65" strokeWidth="1.3" />
  </svg>
);
