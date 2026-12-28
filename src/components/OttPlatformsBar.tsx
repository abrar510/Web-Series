import React from 'react';

export interface OttPlatform {
  id: string;
  name: string;
  accentClass: string;
  borderHoverClass: string;
  icon: React.ReactNode;
}

export const OTT_PLATFORMS: OttPlatform[] = [
  {
    id: 'netflix',
    name: 'Netflix',
    accentClass: 'bg-gradient-to-br from-[#2b090d] to-neutral-950 text-[#e50914]',
    borderHoverClass: 'group-hover:border-[#e50914]/60',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <path fill="#b20710" d="M5 3h3.6v18H5z" />
        <path fill="#b20710" d="M15.4 3H19v18h-3.6z" />
        <path fill="#e50914" d="M5 3h3.6l10.4 18h-3.6z" />
      </svg>
    ),
  },
  {
    id: 'prime-video',
    name: 'Prime Video',
    accentClass: 'bg-gradient-to-br from-[#072133] to-neutral-950 text-[#00a8e1]',
    borderHoverClass: 'group-hover:border-[#00a8e1]/60',
    icon: (
      <svg viewBox="0 0 36 24" className="w-8 h-6 sm:w-9 sm:h-7" aria-hidden="true">
        <text
          x="18"
          y="12"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
          letterSpacing="-0.3"
        >
          prime
        </text>
        <path
          d="M7 16.5c5.5 3.6 14.5 3.6 20.5 0"
          fill="none"
          stroke="#00a8e1"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M25.2 15.2l3.1 1-1.6 2.8"
          fill="none"
          stroke="#00a8e1"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'disney-plus',
    name: 'Disney+',
    accentClass: 'bg-gradient-to-br from-[#071c45] to-neutral-950 text-[#60a5fa]',
    borderHoverClass: 'group-hover:border-blue-500/60',
    icon: (
      <svg viewBox="0 0 36 24" className="w-8 h-6 sm:w-9 sm:h-7" aria-hidden="true">
        <path
          d="M5 14C9.5 6.2 21 5 27.5 11.2"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="16.5"
          y="18.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          D+
        </text>
      </svg>
    ),
  },
  {
    id: 'max',
    name: 'HBO Max',
    accentClass: 'bg-gradient-to-br from-[#1e1042] to-neutral-950 text-[#a855f7]',
    borderHoverClass: 'group-hover:border-purple-500/60',
    icon: (
      <svg viewBox="0 0 36 24" className="w-8 h-6 sm:w-9 sm:h-7" aria-hidden="true">
        <text
          x="18"
          y="15.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          letterSpacing="-0.5"
        >
          max
        </text>
      </svg>
    ),
  },
  {
    id: 'apple-tv',
    name: 'Apple TV+',
    accentClass: 'bg-gradient-to-br from-neutral-800 to-neutral-950 text-white',
    borderHoverClass: 'group-hover:border-neutral-400/60',
    icon: (
      <svg viewBox="0 0 36 24" className="w-8 h-6 sm:w-9 sm:h-7" aria-hidden="true">
        <text
          x="18"
          y="15.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
          letterSpacing="-0.2"
        >
          tv+
        </text>
      </svg>
    ),
  },
  {
    id: 'hulu',
    name: 'Hulu',
    accentClass: 'bg-gradient-to-br from-[#062b1c] to-neutral-950 text-[#1ce783]',
    borderHoverClass: 'group-hover:border-[#1ce783]/60',
    icon: (
      <svg viewBox="0 0 36 24" className="w-8 h-6 sm:w-9 sm:h-7" aria-hidden="true">
        <text
          x="18"
          y="15.5"
          textAnchor="middle"
          fill="#1ce783"
          fontSize="11.5"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          letterSpacing="-0.3"
        >
          hulu
        </text>
      </svg>
    ),
  },
  {
    id: 'hotstar',
    name: 'Hotstar',
    accentClass: 'bg-gradient-to-br from-[#0c1d4a] to-neutral-950 text-[#38bdf8]',
    borderHoverClass: 'group-hover:border-sky-400/60',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <path
          fill="#38bdf8"
          d="M12 2.5l2.6 6.4 6.9.5-5.3 4.5 1.7 6.7L12 17l-5.9 3.6 1.7-6.7L2.5 9.4l6.9-.5z"
        />
        <circle cx="12" cy="12" r="2.2" fill="#0c1d4a" />
      </svg>
    ),
  },
  {
    id: 'hoichoi',
    name: 'Hoichoi',
    accentClass: 'bg-gradient-to-br from-[#350a14] to-neutral-950 text-[#ff1744]',
    borderHoverClass: 'group-hover:border-rose-500/60',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <text
          x="12"
          y="17.5"
          textAnchor="middle"
          fill="#ff2e55"
          fontSize="17"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
        >
          h
        </text>
        <circle cx="17.2" cy="7.2" r="2" fill="#ff2e55" />
      </svg>
    ),
  },
  {
    id: 'chorki',
    name: 'Chorki',
    accentClass: 'bg-gradient-to-br from-[#310a1a] to-neutral-950 text-[#ec4899]',
    borderHoverClass: 'group-hover:border-pink-500/60',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="#f43f5e" strokeWidth="2.2" />
        <polygon points="10.2,8.5 16,12 10.2,15.5" fill="#f43f5e" />
      </svg>
    ),
  },
  {
    id: 'sonyliv',
    name: 'Sony LIV',
    accentClass: 'bg-gradient-to-br from-[#2a1f09] to-neutral-950 text-[#fbbf24]',
    borderHoverClass: 'group-hover:border-amber-400/60',
    icon: (
      <svg viewBox="0 0 36 24" className="w-8 h-6 sm:w-9 sm:h-7" aria-hidden="true">
        <text
          x="18"
          y="15.5"
          textAnchor="middle"
          fill="#fbbf24"
          fontSize="11.5"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          letterSpacing="0.4"
        >
          LIV
        </text>
      </svg>
    ),
  },
  {
    id: 'zee5',
    name: 'ZEE5',
    accentClass: 'bg-gradient-to-br from-[#241038] to-neutral-950 text-[#c084fc]',
    borderHoverClass: 'group-hover:border-fuchsia-400/60',
    icon: (
      <svg viewBox="0 0 36 24" className="w-8 h-6 sm:w-9 sm:h-7" aria-hidden="true">
        <text
          x="18"
          y="15.5"
          textAnchor="middle"
          fill="#e9d5ff"
          fontSize="11"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          letterSpacing="-0.2"
        >
          Z5
        </text>
      </svg>
    ),
  },
  {
    id: 'paramount',
    name: 'Paramount+',
    accentClass: 'bg-gradient-to-br from-[#08224a] to-neutral-950 text-[#3b82f6]',
    borderHoverClass: 'group-hover:border-blue-400/60',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <path
          d="M4 17l5.2-8.5 3.1 4.8L15 9.5 20 17z"
          fill="#60a5fa"
        />
        <circle cx="12" cy="5.5" r="1.2" fill="#e0f2fe" />
      </svg>
    ),
  },
];

export function normalizeOttPlatformId(value?: string | null): string {
  const raw = (value || '').trim().toLowerCase();
  if (!raw) return '';
  const exact = OTT_PLATFORMS.find(
    (p) => p.id === raw || p.name.toLowerCase() === raw
  );
  return exact ? exact.id : raw;
}

interface OttPlatformsBarProps {
  onSelectPlatform: (platformId: string) => void;
}

export const OttPlatformsBar: React.FC<OttPlatformsBarProps> = ({ onSelectPlatform }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-3">
        <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
          OTT Platforms
        </h2>
      </div>
      <div className="flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-2">
        {OTT_PLATFORMS.map((platform) => (
          <button
            key={platform.id}
            type="button"
            onClick={() => onSelectPlatform(platform.id)}
            className="group flex flex-col items-center shrink-0 w-[68px] sm:w-[76px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-xl"
          >
            <div
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-neutral-800 ${platform.borderHoverClass} ${platform.accentClass} flex items-center justify-center shadow-md transition-all duration-200 group-hover:-translate-y-0.5`}
            >
              {platform.icon}
            </div>
            <span className="mt-2 text-[11px] sm:text-xs font-medium text-neutral-300 group-hover:text-white text-center leading-tight whitespace-nowrap transition-colors">
              {platform.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
