import { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Clock,
  Map,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Review, Store } from '../types/market';
import { StockBadge } from './StockBadge';

interface StoreDetailScreenProps {
  store: Store;
  reviews: Review[];
  avgRating: number;
  onBack: () => void;
  onCallStore: (store: Store) => void;
  onOpenMap: (store: Store) => void;
  onWriteReview: () => void;
  onSkipComplete: () => void;
}

export function StoreDetailScreen({
  store,
  reviews,
  avgRating,
  onBack,
  onCallStore,
  onOpenMap,
  onWriteReview,
  onSkipComplete,
}: StoreDetailScreenProps) {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const visibleReviews = showAllReviews ? reviews : reviews.slice(0, 2);

  return (
    <div className="animate-screen-in flex flex-1 flex-col bg-[#F3F4F6]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-slate-200/80 bg-white px-3 py-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="가게 목록으로 돌아가기"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <p className="text-[12px] font-semibold text-blue-700">이 가게로 갈까요?</p>
          <h1 className="truncate text-[18px] font-bold text-slate-900">{store.name}</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 space-y-3 px-4 pb-28 pt-4">
        {/* Store Summary Card */}
        <section className="rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-[12px] font-bold text-emerald-800">
              {store.isOpen ? '영업중' : '영업 마감'}
            </span>
            <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1 text-[12px] font-bold text-blue-800">
              {store.openStatusNote}
            </span>
          </div>

          <h2 className="mt-2.5 text-[22px] font-bold tracking-tight text-slate-900">
            {store.name}
          </h2>
          <p className="mt-0.5 text-[14px] text-slate-600">
            {store.zone} · {store.specialty}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-semibold text-blue-800">
            {store.trustBadges.map((badge) => (
              <span key={badge} className="inline-flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                {badge}
              </span>
            ))}
          </div>

          <dl className="mt-4 space-y-2.5 border-t border-slate-100 pt-3.5 text-[14px]">
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-slate-400" />
              <div>
                <dt className="sr-only">영업시간</dt>
                <dd className="tabular-nums font-medium text-slate-800">
                  오늘 영업시간 {store.hours}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-[18px] w-[18px] shrink-0 text-slate-400" />
              <div>
                <dt className="sr-only">전화번호</dt>
                <dd className="tabular-nums font-medium text-slate-800">{store.phone}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blue-700" />
              <div>
                <dt className="sr-only">상세 위치</dt>
                <dd className="leading-snug text-slate-800">{store.locationGuide}</dd>
              </div>
            </div>
          </dl>

          {/* Action Buttons */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onCallStore(store)}
              className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white text-[14px] font-bold text-slate-800 transition-colors hover:bg-slate-50 active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 text-blue-700" />
              <span>전화하기</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenMap(store)}
              className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 text-[14px] font-bold text-blue-800 transition-colors hover:bg-blue-100 active:scale-[0.98]"
            >
              <Map className="h-4 w-4" />
              <span>길찾기/위치 보기</span>
            </button>
          </div>
        </section>

        {/* Product List */}
        <section className="rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <div className="flex items-center justify-between">
            <h3 className="text-[17px] font-bold text-slate-900">오늘 판매 품목</h3>
            <span className="tabular-nums text-[13px] font-medium text-slate-500">
              {store.products.length}개 품목
            </span>
          </div>

          <ul className="mt-3 divide-y divide-slate-100">
            {store.products.map((product) => (
              <li key={product.seafoodId} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-slate-900">{product.name}</p>
                  <p className="mt-0.5 text-[13px] text-slate-500">
                    {product.unitText} · {product.stockNote}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="tabular-nums text-[16px] font-bold text-slate-900">
                    {product.priceText}
                  </span>
                  <StockBadge status={product.stockStatus} size="sm" />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Reviews Summary */}
        <section className="rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <div className="flex items-center justify-between">
            <h3 className="text-[17px] font-bold text-slate-900">실제 구매 리뷰</h3>
            <div className="flex items-center gap-1 tabular-nums">
              <Star className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
              <span className="text-[16px] font-bold text-slate-900">{avgRating.toFixed(1)}</span>
              <span className="text-[13px] text-slate-500">({reviews.length}개)</span>
            </div>
          </div>

          {reviews.length === 0 ? (
            <p className="mt-3 rounded-xl bg-slate-50 px-4 py-6 text-center text-[14px] text-slate-500">
              아직 등록된 리뷰가 없습니다. 첫 후기를 남겨주세요.
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {visibleReviews.map((review) => (
                <article key={review.id} className="rounded-xl bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[13px]">
                      <span className="font-bold text-slate-900">{review.authorName}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500">{review.purchasedItem}</span>
                    </div>
                    <span className="text-[12px] text-slate-500">{review.createdAt}</span>
                  </div>

                  <div className="mt-1 flex items-center gap-0.5" aria-label={`별점 ${review.rating}점`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3.5 w-3.5 ${
                          star <= review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'fill-slate-200 text-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-2 text-[14px] leading-relaxed text-slate-800">{review.comment}</p>

                  {review.photoUrl && (
                    <img
                      src={review.photoUrl}
                      alt={`${store.name} 구매 후기 사진`}
                      className="mt-2.5 h-32 w-full rounded-lg object-cover"
                    />
                  )}
                </article>
              ))}

              {reviews.length > 2 && (
                <button
                  type="button"
                  onClick={() => setShowAllReviews((prev) => !prev)}
                  className="flex h-10 w-full items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <span>
                    {showAllReviews
                      ? '리뷰 접기'
                      : `리뷰 ${reviews.length - 2}개 더 보기`}
                  </span>
                  {showAllReviews ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Fixed Bottom Action Bar */}
      <div className="sticky bottom-0 z-20 border-t border-slate-200 bg-white/95 px-4 pb-3.5 pt-2.5 backdrop-blur">
        <p className="mb-2 text-center text-[13px] font-semibold text-slate-700">
          구매 후 리뷰를 쓸까요?
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onSkipComplete}
            className="h-12 rounded-xl border border-slate-300 bg-white text-[15px] font-bold text-slate-800 transition-colors hover:bg-slate-50 active:scale-[0.98]"
          >
            스킵 (완료)
          </button>
          <button
            type="button"
            onClick={onWriteReview}
            className="h-12 rounded-xl bg-blue-700 text-[15px] font-bold text-white shadow-sm transition-colors hover:bg-blue-800 active:scale-[0.98]"
          >
            리뷰 쓰기
          </button>
        </div>
      </div>
    </div>
  );
}
