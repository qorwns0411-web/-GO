import { useState } from 'react';
import { Fish } from 'lucide-react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export const NEW_LOGO_SRC = '/assets/aistudio/______24744b9d.png';

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);
  const boxSize = size === 'sm' ? 'h-10 w-10 rounded-full' : 'h-12 w-12 rounded-full';
  const titleSize = size === 'sm' ? 'text-[19px]' : 'text-[22px]';

  return (
    <div className="flex items-center gap-2">
      <div
        className={`relative shrink-0 overflow-hidden bg-white shadow-sm ring-1 ring-slate-200/80 ${boxSize}`}
      >
        {hasError ? (
          <div className="flex h-full w-full items-center justify-center bg-[#1E40AF] text-white">
            <Fish className="h-6 w-6" />
          </div>
        ) : (
          <img
            src={NEW_LOGO_SRC}
            alt="시장GO 로고"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-contain p-0.5"
          />
        )}
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${titleSize} font-extrabold tracking-tight text-slate-900`}>
          시장<span className="text-blue-700">GO</span>
        </span>
        <span className="mt-1 text-[11px] font-medium text-slate-500">
          실시간 장보기 가이드
        </span>
      </div>
    </div>
  );
}
