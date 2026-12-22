import { ArrowLeft, ChevronRight, MapPin, Search, ShieldCheck, Star, X } from 'lucide-react';
import { SeafoodItem, Store } from '../types/market';
import { StockBadge } from './StockBadge';

interface StoreListScreenProps {
  selectedSeafood: SeafoodItem | null;
  stores: Store[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onlyInStock: boolean;
  onToggleOnlyInStock: () => void;
  onSelectStore: (storeId: string) => void;
  onBackHome: () => void;
  getStoreRating: (storeId: string) => { avg: number; count: number };
}

export function StoreListScreen({
  selectedSeafood,
  stores,
  searchQuery,
  onSearchChange,
  onlyInStock,
  onToggleOnlyInStock,
  onSelectStore,
  onBackHome,
  getStoreRating,
}: StoreListScreenProps) {
  return (
    <div className="animate-screen-in flex flex-1 flex-col bg-[#F3F4F6]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white px-4 pb-3 pt-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[12px] font-semibold text-blue-700">
              {selectedSeafood ? `${selectedSeafood.name} 판매처` : '포항 죽도시장 판매처'}
            </p>
            <h1 className="mt-0.5 text-[21px] font-bold tracking-tight text-slate-900">
              어느 가게로 갈까요?
            </h1>
          </div>
          {selectedSeafood && (
            <StockBadge status={selectedSeafood.stockStatus} size="md" />
          )}
        </div>

        {/* Maintained Search */}
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="가게명, 구역 또는 생선 검색"
            aria-label="가게 또는 품목 검색"
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-10 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="검색어 지우기"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-200/70"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-2.5 flex items-center justify-between">
          <span className="tabular-nums text-[13px] font-medium text-slate-600">
            검색 결과 {stores.length}곳
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={onlyInStock}
            onClick={onToggleOnlyInStock}
            className="flex min-h-[36px] items-center gap-2 text-[13px] font-semibold text-slate-800"
          >
            <span>재고 있음만 보기</span>
            <span
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                onlyInStock ? 'bg-blue-700' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                  onlyInStock ? 'translate-x-5.5' : 'translate-x-1'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Store List */}
      <main className="flex-1 space-y-3 px-4 pb-24 pt-4">
        {stores.length === 0 ? (
          <div className="rounded-2xl bg-white px-5 py-12 text-center shadow-sm">
            <p className="text-[16px] font-bold text-slate-900">
              조건에 맞는 가게가 없습니다
            </p>
            <p className="mt-1.5 text-[14px] text-slate-500">
              ‘재고 있음만 보기’를 해제하면 품절 예정 가게도 함께 볼 수 있어요.
            </p>
            {onlyInStock && (
              <button
                type="button"
                onClick={onToggleOnlyInStock}
                className="mt-4 h-11 rounded-xl bg-blue-800 px-5 text-[14px] font-semibold text-white hover:bg-blue-900"
              >
                모든 가게 보기
              </button>
            )}
          </div>
        ) : (
          stores.map((store) => {
            const matchedProduct = selectedSeafood
              ? store.products.find((p) => p.seafoodId === selectedSeafood.id)
              : store.products[0];
            const rating = getStoreRating(store.id);
            const productSummary = store.products.map((p) => p.name).join(' · ');

            return (
              <button
                key={store.id}
                type="button"
                onClick={() => onSelectStore(store.id)}
                className="block w-full rounded-2xl bg-white p-4 text-left shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-all hover:shadow-md active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <h2 className="text-[18px] font-bold text-slate-900">{store.name}</h2>
                      <span className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-blue-800">
                        <MapPin className="h-3.5 w-3.5" />
                        {store.zone}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[13px] text-slate-600">{productSummary}</p>
                  </div>
                  <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-slate-400" />
                </div>

                {/* Price + Stock row */}
                {matchedProduct && (
                  <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium text-slate-500">
                        {matchedProduct.name} · {matchedProduct.unitText}
                      </p>
                      <p className="mt-0.5 tabular-nums text-[17px] font-bold text-slate-900">
                        {matchedProduct.priceText}
                      </p>
                    </div>
                    <StockBadge
                      status={matchedProduct.stockStatus}
                      label={
                        matchedProduct.stockStatus === 'in_stock'
                          ? '재고 있음'
                          : matchedProduct.stockNote
                      }
                      size="md"
                    />
                  </div>
                )}

                {/* Rating + Trust Badges */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                  <div className="flex items-center gap-1 tabular-nums text-[14px]">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-slate-900">{rating.avg.toFixed(1)}</span>
                    <span className="text-slate-500">후기 {rating.count}개</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-semibold text-blue-800">
                    {store.trustBadges.map((badge) => (
                      <span key={badge} className="inline-flex items-center gap-1">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </main>

      {/* Fixed Bottom Navigation */}
      <div className="sticky bottom-0 z-20 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
        <button
          type="button"
          onClick={onBackHome}
          className="flex h-12 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white text-[15px] font-bold text-slate-800 transition-colors hover:bg-slate-50 active:scale-[0.99]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>홈</span>
        </button>
      </div>
    </div>
  );
}
