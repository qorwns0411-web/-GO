import { useState } from 'react';
import { ArrowRight, Fish, MapPin, Smartphone } from 'lucide-react';
import { NEW_LOGO_SRC } from './BrandLogo';
import { CrabCharacter, ShrimpCharacter, SquidCharacter } from './SeafoodCharacters';

interface AppLauncherScreenProps {
  onLaunch: () => void;
}

const LAUNCHER_CHARACTERS = [
  { id: 'shrimp', label: '새우', Icon: ShrimpCharacter, bg: 'bg-orange-50/90 ring-orange-200/70' },
  { id: 'squid', label: '오징어', Icon: SquidCharacter, bg: 'bg-rose-50/90 ring-rose-200/70' },
  { id: 'crab', label: '게', Icon: CrabCharacter, bg: 'bg-amber-50/90 ring-amber-200/70' },
];

/**
 * 사용자가 직접 스마트폰에서 앱을 실행하는 입장을 체험하는 진입 화면
 */
export function AppLauncherScreen({ onLaunch }: AppLauncherScreenProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="animate-screen-in relative flex min-h-screen w-full flex-1 flex-col bg-gradient-to-b from-[#EDF4FC] via-[#E4EEF9] to-[#D6E5F5] px-6 pb-10 pt-5 sm:min-h-[844px]">
      {/* Subtle Mock Phone Status Header */}
      <div className="flex items-center justify-between text-[13px] font-bold text-slate-700">
        <span className="tabular-nums">오후 2:00</span>
        <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-slate-600">
          <MapPin className="h-3.5 w-3.5 text-blue-700" />
          포항
        </span>
      </div>

      {/* Main Launcher Content */}
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1.5 text-[12.5px] font-semibold text-blue-800 shadow-sm">
          <Smartphone className="h-3.5 w-3.5" />
          <span>포항 죽도시장 장보기 체험</span>
        </div>

        {/* Tappable App Icon using the user's attached 시장GO logo */}
        <button
          type="button"
          onClick={onLaunch}
          aria-label="시장GO 앱 실행하기"
          className="group mt-10 flex flex-col items-center rounded-[34px] focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40"
        >
          <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-[28px] bg-white p-1.5 shadow-[0_18px_40px_rgba(30,64,175,0.2)] ring-1 ring-slate-200/80 transition-transform duration-200 group-hover:scale-[1.04] group-active:scale-[0.95]">
            {imgError ? (
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#1E40AF] text-white">
                <Fish className="h-12 w-12" />
              </div>
            ) : (
              <img
                src={NEW_LOGO_SRC}
                alt="시장GO 앱 아이콘"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-contain"
              />
            )}
          </div>
          <span className="mt-3.5 text-[19px] font-extrabold tracking-tight text-slate-900">
            시장<span className="text-blue-700">GO</span>
          </span>
          <span className="mt-1 text-[13px] font-medium text-slate-600">
            오늘 재고·시세 미리 확인
          </span>
        </button>

        {/* Seafood Character App Tiles (Shrimp, Squid, Crab) */}
        <div className="mt-8 grid w-full max-w-[276px] grid-cols-3 gap-3.5">
          {LAUNCHER_CHARACTERS.map(({ id, label, Icon, bg }) => (
            <button
              key={id}
              type="button"
              onClick={onLaunch}
              aria-label={`${label}와 함께 시장GO 접속`}
              className="group flex flex-col items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 rounded-2xl"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl shadow-[0_8px_18px_rgba(15,23,42,0.08)] ring-1 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105 group-active:scale-95 ${bg}`}
              >
                <Icon className="h-11 w-11" />
              </div>
              <span className="text-[12.5px] font-bold text-slate-700">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Clear Enter App CTA */}
      <div className="space-y-2.5 pt-6">
        <button
          type="button"
          onClick={onLaunch}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#1E40AF] text-[16px] font-bold text-white shadow-[0_10px_24px_rgba(30,64,175,0.28)] transition-all hover:bg-blue-900 active:scale-[0.98]"
        >
          <span>시장GO 어플 접속하기</span>
          <ArrowRight className="h-5 w-5" />
        </button>
        <p className="text-center text-[12.5px] font-medium text-slate-600">
          버튼이나 캐릭터 아이콘을 누르면 로딩 후 첫 페이지가 열립니다
        </p>
      </div>
    </div>
  );
}

/**
 * 첨부한 시장GO 로고와 함께 새우·오징어 친구들이 헤엄치는 밝은 로딩 화면
 */
export function SplashLoadingScreen() {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="relative flex min-h-screen w-full flex-1 flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-white via-white to-[#E0F2FE] px-6 py-12 sm:min-h-[844px]"
      role="status"
      aria-live="polite"
      aria-label="시장GO 앱을 불러오는 중입니다"
    >
      {/* Subtle Rising Water Bubbles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span
          className="animate-bubble-rise absolute bottom-32 left-[18%] h-3.5 w-3.5 rounded-full border border-sky-300 bg-sky-100/70"
          style={{ animationDelay: '0s' }}
        />
        <span
          className="animate-bubble-rise absolute bottom-28 left-[32%] h-2.5 w-2.5 rounded-full border border-blue-300 bg-white/80"
          style={{ animationDelay: '0.45s' }}
        />
        <span
          className="animate-bubble-rise absolute bottom-36 right-[24%] h-4 w-4 rounded-full border border-sky-300 bg-sky-100/65"
          style={{ animationDelay: '0.25s' }}
        />
        <span
          className="animate-bubble-rise absolute bottom-24 right-[15%] h-2.5 w-2.5 rounded-full border border-blue-300 bg-white/80"
          style={{ animationDelay: '0.8s' }}
        />
      </div>

      {/* Subtle Bottom Decorative Ocean Waves */}
      <svg
        viewBox="0 0 430 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 w-full"
        aria-hidden="true"
      >
        <path
          d="M0 78 Q90 36, 180 72 T360 66 T430 74 L430 160 L0 160 Z"
          fill="#BAE6FD"
          fillOpacity="0.65"
        />
        <path
          d="M0 100 Q110 64, 215 98 T430 86 L430 160 L0 160 Z"
          fill="#38BDF8"
          fillOpacity="0.45"
        />
        <path
          d="M0 120 Q130 96, 260 122 T430 112 L430 160 L0 160 Z"
          fill="#0284C7"
          fillOpacity="0.28"
        />
      </svg>

      {/* Top floating buddies row */}
      <div className="relative z-10 flex w-full items-center justify-between px-3 pt-4">
        <div className="animate-squid-bob flex flex-col items-center" aria-hidden="true">
          <SquidCharacter className="h-16 w-16 drop-shadow-[0_6px_12px_rgba(244,63,94,0.18)]" />
        </div>
        <div className="animate-shrimp-float flex flex-col items-center" aria-hidden="true">
          <ShrimpCharacter className="h-16 w-16 drop-shadow-[0_6px_12px_rgba(249,115,22,0.2)]" />
        </div>
      </div>

      {/* Center Attached Logo */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="animate-mascot-bob flex h-64 w-64 items-center justify-center">
          {imgError ? (
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#1E40AF] text-white shadow-xl">
              <Fish className="h-20 w-20" />
            </div>
          ) : (
            <img
              src={NEW_LOGO_SRC}
              alt="시장GO 공식 로고"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(30,64,175,0.14)]"
            />
          )}
        </div>

        <p className="mt-2 text-[15px] font-semibold text-blue-900">
          포항 죽도시장 실시간 재고·리뷰
        </p>
        <p className="mt-1.5 text-[12.5px] font-medium text-sky-800/80">
          고등어 · 생물 새우 · 싱싱 오징어 오늘 시세 확인 중
        </p>
      </div>

      {/* Loading Progress Bar with companion mini icons */}
      <div className="relative z-10 mb-5 w-full max-w-[260px]">
        <div className="mb-3 flex items-end justify-between px-1" aria-hidden="true">
          <div className="animate-shrimp-float scale-[0.72]" style={{ animationDelay: '0.35s' }}>
            <ShrimpCharacter flipped className="h-16 w-16 drop-shadow-[0_6px_12px_rgba(249,115,22,0.2)]" />
          </div>
          <div className="animate-squid-bob scale-[0.72]" style={{ animationDelay: '0.2s' }}>
            <SquidCharacter className="h-16 w-16 drop-shadow-[0_6px_12px_rgba(244,63,94,0.18)]" />
          </div>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-blue-900/15">
          <div className="animate-progress-fill h-full w-full rounded-full bg-[#1E40AF]" />
        </div>
        <p className="mt-3 text-center text-[13px] font-semibold text-blue-900/85">
          오늘의 죽도시장 재고를 불러오는 중...
        </p>
      </div>
    </div>
  );
}
