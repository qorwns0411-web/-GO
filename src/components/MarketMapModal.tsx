import { MapPin, Navigation, X } from 'lucide-react';
import { Store } from '../types/market';

interface MarketMapModalProps {
  store: Store | null;
  allStores: Store[];
  onClose: () => void;
}

export function MarketMapModal({ store, allStores, onClose }: MarketMapModalProps) {
  if (!store) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="market-map-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-[430px] overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <p className="text-xs font-medium text-blue-700">포항 죽도시장 구역 약도</p>
            <h2 id="market-map-title" className="text-lg font-bold text-slate-900">
              {store.name} 찾아가는 길
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="약도 닫기"
            className="flex h-11 w-11 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FB]">
            <svg
              viewBox="0 0 360 340"
              className="h-auto w-full"
              role="img"
              aria-label={`포항 죽도시장 내 ${store.name} 위치 (${store.zone})`}
            >
              {/* Main Market Roads */}
              <rect x="0" y="0" width="360" height="340" fill="#F1F5F9" />
              {/* Vertical Main Alley */}
              <rect x="164" y="28" width="24" height="284" fill="#FFFFFF" rx="4" />
              {/* Horizontal Alleys */}
              <rect x="28" y="138" width="304" height="22" fill="#FFFFFF" rx="4" />
              <rect x="28" y="216" width="304" height="22" fill="#FFFFFF" rx="4" />

              {/* Zone A: Fresh Fish */}
              <rect x="34" y="68" width="122" height="62" rx="10" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1" />
              <text x="44" y="86" fontSize="10" fontWeight="700" fill="#1E40AF">
                A구역 · 어시장 골목
              </text>

              <rect x="196" y="68" width="130" height="62" rx="10" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1" />
              <text x="206" y="86" fontSize="10" fontWeight="700" fill="#1E40AF">
                A구역 · 구이/조림
              </text>

              {/* Zone B: Sashimi */}
              <rect x="34" y="168" width="122" height="40" rx="10" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1" />
              <text x="44" y="185" fontSize="10" fontWeight="700" fill="#0369A1">
                B구역 · 활어회
              </text>

              <rect x="196" y="168" width="130" height="40" rx="10" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1" />
              <text x="206" y="185" fontSize="10" fontWeight="700" fill="#0369A1">
                B구역 · 포장 전문
              </text>

              {/* Zone C: Crab & Shellfish */}
              <rect x="34" y="246" width="122" height="50" rx="10" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1" />
              <text x="44" y="263" fontSize="10" fontWeight="700" fill="#047857">
                C구역 · 조개/전복
              </text>

              <rect x="196" y="246" width="130" height="50" rx="10" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1" />
              <text x="206" y="263" fontSize="10" fontWeight="700" fill="#C2410C">
                C구역 · 대게 거리
              </text>

              {/* Exits */}
              <g>
                <rect x="142" y="14" width="68" height="22" rx="11" fill="#1E3A8A" />
                <text x="176" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
                  1번 출구
                </text>
              </g>
              <g>
                <rect x="292" y="138" width="58" height="22" rx="11" fill="#334155" />
                <text x="321" y="153" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
                  2번 출구
                </text>
              </g>
              <g>
                <rect x="142" y="304" width="68" height="22" rx="11" fill="#334155" />
                <text x="176" y="319" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
                  3번 출구
                </text>
              </g>
              <g>
                <rect x="10" y="216" width="58" height="22" rx="11" fill="#334155" />
                <text x="39" y="231" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
                  4번 출구
                </text>
              </g>

              {/* Walking dashed guide from nearest exit */}
              <line
                x1={
                  store.exitLabel === '1번 출구'
                    ? 176
                    : store.exitLabel === '2번 출구'
                      ? 300
                      : store.exitLabel === '3번 출구'
                        ? 176
                        : 48
                }
                y1={
                  store.exitLabel === '1번 출구'
                    ? 36
                    : store.exitLabel === '2번 출구'
                      ? 149
                      : store.exitLabel === '3번 출구'
                        ? 304
                        : 227
                }
                x2={store.mapCoords.x}
                y2={store.mapCoords.y}
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeDasharray="5 4"
                strokeLinecap="round"
              />

              {/* Other stores */}
              {allStores
                .filter((s) => s.id !== store.id)
                .map((other) => (
                  <g key={other.id}>
                    <circle cx={other.mapCoords.x} cy={other.mapCoords.y} r="5" fill="#94A3B8" />
                    <text
                      x={other.mapCoords.x}
                      y={other.mapCoords.y + 13}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="500"
                      fill="#64748B"
                    >
                      {other.name.length > 5 ? `${other.name.slice(0, 5)}..` : other.name}
                    </text>
                  </g>
                ))}

              {/* Selected store marker */}
              <g>
                <circle cx={store.mapCoords.x} cy={store.mapCoords.y} r="14" fill="#2563EB" fillOpacity="0.18" />
                <circle cx={store.mapCoords.x} cy={store.mapCoords.y} r="8" fill="#1E40AF" stroke="#FFFFFF" strokeWidth="2.5" />
                <rect
                  x={Math.max(12, Math.min(238, store.mapCoords.x - 52))}
                  y={store.mapCoords.y - 34}
                  width="104"
                  height="21"
                  rx="10.5"
                  fill="#1E40AF"
                />
                <text
                  x={Math.max(64, Math.min(290, store.mapCoords.x))}
                  y={store.mapCoords.y - 20}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#FFFFFF"
                >
                  {store.name}
                </text>
              </g>
            </svg>
          </div>

          <div className="mt-4 space-y-2.5 rounded-2xl bg-slate-50 p-4">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
              <div className="text-sm leading-relaxed text-slate-800">
                <p className="font-bold text-slate-900">
                  {store.zone} · {store.exitLabel}에서 도보 약 {store.walkMinutes}분
                </p>
                <p className="mt-0.5 text-slate-600">{store.locationGuide}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 border-t border-slate-200/80 pt-2.5 text-xs font-medium text-slate-600">
              <Navigation className="h-4 w-4 text-blue-600" />
              <span>간단 약도 안내입니다. 시장 입구 표지판의 구역 번호를 함께 확인하세요.</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-4 h-12 w-full rounded-xl bg-blue-800 text-[15px] font-bold text-white transition-colors hover:bg-blue-900 active:scale-[0.99]"
          >
            확인했어요
          </button>
        </div>
      </div>
    </div>
  );
}
