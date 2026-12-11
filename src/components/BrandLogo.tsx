import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#0F3D34';
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0F3D34]';
  const subColor = variant === 'light' ? 'text-[#C8A96A]' : 'text-[#134E43]';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 30 : 40}
        height={compact ? 26 : 34}
        viewBox="0 0 120 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M60 6C52 34 34 54 10 64"
          stroke={strokeColor}
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <path
          d="M60 6C54 34 40 54 22 64"
          stroke={strokeColor}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M60 6C57 34 48 54 35 64"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M60 6C68 34 86 54 110 64"
          stroke={strokeColor}
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <path
          d="M60 6C66 34 80 54 98 64"
          stroke={strokeColor}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M60 6C63 34 72 54 85 64"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M49 77L60 68L71 77"
          stroke="#C8A96A"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="56.5" y="77" width="3" height="3" fill={strokeColor} />
        <rect x="60.5" y="77" width="3" height="3" fill={strokeColor} />
        <rect x="56.5" y="81" width="3" height="3" fill={strokeColor} />
        <rect x="60.5" y="81" width="3" height="3" fill={strokeColor} />
      </svg>
      <div className="leading-none">
        <div
          className={`font-display font-bold tracking-[0.12em] uppercase ${
            compact ? 'text-[13px]' : 'text-[15px]'
          } ${textColor}`}
        >
          Sri Jayam
        </div>
        <div
          className={`font-mono-tech tracking-[0.34em] uppercase mt-1 ${
            compact ? 'text-[8px]' : 'text-[9px]'
          } ${subColor}`}
        >
          Builders
        </div>
      </div>
    </div>
  );
};
