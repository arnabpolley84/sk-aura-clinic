import React, { useState } from 'react';
import { CLINIC_INFO, DentalProblem, TreatmentCategory } from '../data/clinicData';

export const ClinicLogoMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="10" fill="#0F292E" />
    <path
      d="M20 8.5C15.5 8.5 12.2 11.4 12.2 15.6C12.2 18.2 13.4 20.1 14 22.8C14.7 25.9 15.2 30.8 17.2 31.4C18.7 31.8 19.2 27.6 20 27.6C20.8 27.6 21.3 31.8 22.8 31.4C24.8 30.8 25.3 25.9 26 22.8C26.6 20.1 27.8 18.2 27.8 15.6C27.8 11.4 24.5 8.5 20 8.5Z"
      stroke="#FFFFFF"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.8 13.8C17.1 12.6 19.3 12.3 21.3 13"
      stroke="#B8935A"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

interface ClinicalImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ClinicalImage: React.FC<ClinicalImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = CLINIC_INFO.name,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF3F2] via-[#E4ECEB] to-[#D4E2E0] text-[#0F292E] p-6 text-center ${className}`}
      >
        <ClinicLogoMark className="w-11 h-11 mb-3 opacity-90" />
        <span className="font-display text-base font-semibold tracking-tight">{fallbackTitle}</span>
        <span className="text-xs text-[#526669] mt-1">Kalikapur, Kolkata</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};

export const PreventiveCareIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 480 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="prevBg" x1="0" y1="0" x2="480" y2="360" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EEF3F2" />
        <stop offset="100%" stopColor="#DCE7E5" />
      </linearGradient>
    </defs>
    <rect width="480" height="360" fill="url(#prevBg)" />
    <circle cx="380" cy="80" r="110" fill="#0D6E6E" fillOpacity="0.06" />
    <circle cx="90" cy="290" r="90" fill="#B8935A" fillOpacity="0.08" />
    <rect x="85" y="56" width="310" height="248" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1.5" />
    <path
      d="M240 105C209 105 186 125 186 154C186 172 194 185 198 204C203 226 207 260 220 264C231 267 234 238 240 238C246 238 249 267 260 264C273 260 277 226 282 204C286 185 294 172 294 154C294 125 271 105 240 105Z"
      fill="#F8FAF9"
      stroke="#0D6E6E"
      strokeWidth="2.5"
    />
    <path d="M210 144C220 134 236 132 252 138" stroke="#B8935A" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="315" cy="122" r="22" fill="#0F292E" />
    <path d="M306 122L312 128L324 116" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="125" y1="280" x2="355" y2="280" stroke="#DCE5E4" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const TreatmentCardVisual: React.FC<{ kind: TreatmentCategory['visualKind'] }> = ({ kind }) => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F4F7F6] via-[#E9F0EF] to-[#DCE7E5] flex items-center justify-center p-6">
      <svg viewBox="0 0 180 140" fill="none" className="w-36 h-28" aria-hidden="true">
        <rect x="14" y="14" width="152" height="112" rx="14" fill="#FFFFFF" stroke="#CFDCD9" strokeWidth="1.5" />
        {kind === 'preventive' && (
          <>
            <path
              d="M90 36C74 36 62 46 62 61C62 71 67 78 69 89C72 101 74 114 81 116C86 117 88 103 90 103C92 103 94 117 99 116C106 114 108 101 111 89C113 78 118 71 118 61C118 46 106 36 90 36Z"
              stroke="#0D6E6E"
              strokeWidth="2.2"
              fill="#F8FAF9"
            />
            <path d="M77 56C82 51 90 50 97 53" stroke="#B8935A" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="128" cy="44" r="11" fill="#0F292E" />
            <path d="M123 44L126.5 47.5L133 41" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {kind === 'restoration' && (
          <>
            <path
              d="M90 38C74 38 63 48 63 62C63 72 68 79 70 90C72 101 75 113 81 115C86 116 88 103 90 103C92 103 94 116 99 115C105 113 108 101 110 90C112 79 117 72 117 62C117 48 106 38 90 38Z"
              stroke="#0D6E6E"
              strokeWidth="2.2"
              fill="#F8FAF9"
            />
            <path d="M74 58C80 54 98 54 106 58" stroke="#B8935A" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="78" y="42" width="24" height="10" rx="4" fill="#0D6E6E" fillOpacity="0.18" stroke="#0D6E6E" strokeWidth="1.5" />
          </>
        )}
        {kind === 'consultation' && (
          <>
            <circle cx="72" cy="58" r="14" stroke="#0D6E6E" strokeWidth="2.2" fill="#F8FAF9" />
            <path d="M52 102C52 88 61 80 72 80C83 80 92 88 92 102" stroke="#0D6E6E" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="98" y="44" width="44" height="30" rx="8" fill="#0F292E" />
            <line x1="108" y1="55" x2="132" y2="55" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="108" y1="63" x2="124" y2="63" stroke="#B8935A" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {kind === 'gum' && (
          <>
            <path
              d="M46 92C58 76 74 74 90 82C106 74 122 76 134 92"
              stroke="#B8935A"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M72 44H108V74C108 82 100 88 90 88C80 88 72 82 72 74V44Z"
              fill="#F8FAF9"
              stroke="#0D6E6E"
              strokeWidth="2.2"
            />
            <line x1="90" y1="44" x2="90" y2="86" stroke="#DCE5E4" strokeWidth="1.5" />
          </>
        )}
      </svg>
    </div>
  );
};

export const DentalProblemIcon: React.FC<{ iconKey: DentalProblem['iconKey'] }> = ({ iconKey }) => {
  return (
    <div className="w-11 h-11 rounded-lg bg-[#EEF3F2] border border-[#DCE5E4] flex items-center justify-center shrink-0 text-[#0D6E6E]">
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        {iconKey === 'decay' && (
          <>
            <path
              d="M12 4C8.8 4 6.5 6.1 6.5 9.2C6.5 11.1 7.4 12.6 7.8 14.5C8.3 16.8 8.7 20 10.1 20.4C11.1 20.7 11.5 17.8 12 17.8C12.5 17.8 12.9 20.7 13.9 20.4C15.3 20 15.7 16.8 16.2 14.5C16.6 12.6 17.5 11.1 17.5 9.2C17.5 6.1 15.2 4 12 4Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <circle cx="13.5" cy="8.5" r="1.5" fill="#B8935A" />
          </>
        )}
        {iconKey === 'toothache' && (
          <>
            <path
              d="M12 5C9.2 5 7 6.9 7 9.7C7 11.5 7.8 12.9 8.2 14.6C8.6 16.7 9 19.6 10.2 20C11.1 20.3 11.5 17.6 12 17.6C12.5 17.6 12.9 20.3 13.8 20C15 19.6 15.4 16.7 15.8 14.6C16.2 12.9 17 11.5 17 9.7C17 6.9 14.8 5 12 5Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path d="M4 6L6 8M20 6L18 8M12 2V3.5" stroke="#B8935A" strokeWidth="1.7" strokeLinecap="round" />
          </>
        )}
        {iconKey === 'wisdom' && (
          <>
            <rect x="4.5" y="7" width="6.5" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
            <rect x="13" y="6" width="6.5" height="9" rx="2.5" transform="rotate(14 16 10)" stroke="#B8935A" strokeWidth="1.7" />
          </>
        )}
        {iconKey === 'gums' && (
          <>
            <path d="M4 16C7 12.5 9.5 12.5 12 14.5C14.5 12.5 17 12.5 20 16" stroke="#B8935A" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M8 5H16V12.5C16 13.8 14.2 14.8 12 14.8C9.8 14.8 8 13.8 8 12.5V5Z" stroke="currentColor" strokeWidth="1.7" />
          </>
        )}
        {iconKey === 'sensitivity' && (
          <>
            <path d="M12 4V20M5.5 7.5L18.5 16.5M18.5 7.5L5.5 16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="12" cy="12" r="2.5" fill="#B8935A" />
          </>
        )}
        {iconKey === 'missing' && (
          <>
            <rect x="4" y="6.5" width="4.5" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" />
            <rect x="15.5" y="6.5" width="4.5" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" />
            <path d="M10.5 11.5H13.5" stroke="#B8935A" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1.5 2" />
          </>
        )}
        {iconKey === 'chipped' && (
          <>
            <path
              d="M7 6H14.5L13.5 9.5L17 10.5V15.5C17 17.5 15 19 12 19C9 19 7 17.5 7 15.5V6Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M14.5 6L17 8.5" stroke="#B8935A" strokeWidth="1.7" strokeLinecap="round" />
          </>
        )}
        {iconKey === 'discolored' && (
          <>
            <path
              d="M12 4C8.8 4 6.5 6.1 6.5 9.2C6.5 11.1 7.4 12.6 7.8 14.5C8.3 16.8 8.7 20 10.1 20.4C11.1 20.7 11.5 17.8 12 17.8C12.5 17.8 12.9 20.7 13.9 20.4C15.3 20 15.7 16.8 16.2 14.5C16.6 12.6 17.5 11.1 17.5 9.2C17.5 6.1 15.2 4 12 4Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path d="M9.5 8.5H14.5M10 11.5H14" stroke="#B8935A" strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
};
