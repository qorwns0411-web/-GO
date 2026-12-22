import { ChangeEvent, useRef, useState } from 'react';
import { ArrowLeft, Camera, CheckCircle2, Star, Trash2 } from 'lucide-react';
import { Store } from '../types/market';

interface ReviewWriteScreenProps {
  store: Store;
  onSubmitReview: (payload: {
    rating: number;
    comment: string;
    purchasedItem: string;
    photoUrl?: string;
  }) => void;
  onBackDetail: () => void;
  onGoHome: () => void;
  updatedAvgRating: number;
  updatedReviewCount: number;
}

const RATING_LABELS: Record<number, string> = {
  1: '아쉬웠어요',
  2: '조금 아쉬웠어요',
  3: '보통이에요',
  4: '신선하고 좋아요!',
  5: '아주 신선해요!',
};

export function ReviewWriteScreen({
  store,
  onSubmitReview,
  onBackDetail,
  onGoHome,
  updatedAvgRating,
  updatedReviewCount,
}: ReviewWriteScreenProps) {
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [purchasedItem, setPurchasedItem] = useState<string>(
    store.products[0]?.name ?? '수산물'
  );
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPhotoPreview(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = () => {
    const trimmed = comment.trim();
    if (!trimmed) {
      setErrorMessage('한줄 리뷰를 간단히 작성해 주세요.');
      return;
    }
    setErrorMessage('');
    onSubmitReview({
      rating,
      comment: trimmed,
      purchasedItem,
      photoUrl: photoPreview,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="animate-screen-in flex flex-1 flex-col bg-white">
        <header className="border-b border-slate-100 px-4 py-4">
          <h1 className="text-[18px] font-bold text-slate-900">리뷰 완료!</h1>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h2 className="mt-5 text-[24px] font-bold tracking-tight text-slate-900">
            리뷰 완료!
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
            소중한 후기가 <strong className="font-bold text-slate-900">{store.name}</strong>에
            바로 반영되었습니다. 다른 장보기 손님께 큰 도움이 됩니다.
          </p>

          <div className="mt-6 w-full rounded-2xl bg-slate-50 p-4 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-slate-700">반영된 가게 평점</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-[16px] font-bold text-slate-900">
                <Star className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                {updatedAvgRating.toFixed(1)}
                <span className="text-[13px] font-medium text-slate-500">
                  (후기 {updatedReviewCount}개)
                </span>
              </span>
            </div>
            <p className="mt-2 border-t border-slate-200/80 pt-2 text-[14px] text-slate-700">
              “{comment.trim()}”
            </p>
            {photoPreview && (
              <img
                src={photoPreview}
                alt="방금 등록한 후기 사진"
                className="mt-2.5 h-28 w-full rounded-xl object-cover"
              />
            )}
          </div>

          <button
            type="button"
            onClick={onBackDetail}
            className="mt-5 h-12 w-full rounded-xl border border-blue-200 bg-blue-50 text-[15px] font-bold text-blue-800 hover:bg-blue-100"
          >
            가게 상세에서 내 리뷰 확인하기
          </button>
        </main>

        <div className="sticky bottom-0 border-t border-slate-200 bg-white px-4 py-3">
          <button
            type="button"
            onClick={onGoHome}
            className="h-12 w-full rounded-xl bg-blue-800 text-[15px] font-bold text-white transition-colors hover:bg-blue-900 active:scale-[0.98]"
          >
            홈
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-screen-in flex flex-1 flex-col bg-[#F3F4F6]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-slate-200/80 bg-white px-3 py-3">
        <button
          type="button"
          onClick={onBackDetail}
          aria-label="가게 상세로 돌아가기"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <p className="text-[12px] font-semibold text-blue-700">리뷰 쓰기</p>
          <h1 className="truncate text-[18px] font-bold text-slate-900">{store.name}</h1>
        </div>
      </header>

      {/* Form Body */}
      <main className="flex-1 space-y-3 px-4 pb-28 pt-4">
        {/* Purchased Item Selector */}
        <section className="rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <p className="text-[14px] font-bold text-slate-900">어떤 수산물을 구매하셨나요?</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {store.products.map((product) => {
              const selected = purchasedItem === product.name;
              return (
                <button
                  key={product.seafoodId}
                  type="button"
                  onClick={() => setPurchasedItem(product.name)}
                  className={`h-10 rounded-lg px-3.5 text-[14px] font-semibold transition-colors ${
                    selected
                      ? 'bg-blue-800 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {product.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* Star Rating Selector */}
        <section className="rounded-2xl bg-white p-4 text-center shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <p className="text-[15px] font-bold text-slate-900">
            오늘 구매하신 상품의 신선도는 어땠나요?
          </p>
          <div className="mt-3 flex items-center justify-center gap-1.5" role="group" aria-label="별점 선택">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                aria-label={`${value}점 선택`}
                aria-pressed={rating === value}
                className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform hover:scale-105 active:scale-95"
              >
                <Star
                  className={`h-9 w-9 transition-colors ${
                    value <= rating
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-slate-100 text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="mt-2 text-[16px] font-bold text-blue-800">
            {rating}점 · {RATING_LABELS[rating]}
          </p>
        </section>

        {/* One-line Review Textarea */}
        <section className="rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <label htmlFor="review-comment" className="block text-[15px] font-bold text-slate-900">
            한줄 리뷰 작성
          </label>
          <textarea
            id="review-comment"
            rows={4}
            maxLength={200}
            value={comment}
            onChange={(e) => {
              setComment(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="예: 고등어 눈이 맑고 비린내가 없어서 아이들 저녁 반찬으로 딱이었어요."
            className="mt-2.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[15px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
          <div className="mt-1.5 flex items-center justify-between text-[12px]">
            <span className={errorMessage ? 'font-semibold text-red-600' : 'text-slate-500'}>
              {errorMessage || '실제 구매 경험이 다른 손님께 큰 도움이 됩니다.'}
            </span>
            <span className="tabular-nums text-slate-400">{comment.length}/200</span>
          </div>
        </section>

        {/* Photo Upload with Preview */}
        <section className="rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <div className="flex items-center justify-between">
            <label htmlFor="review-photo" className="text-[15px] font-bold text-slate-900">
              사진 첨부 <span className="font-normal text-slate-500">(선택)</span>
            </label>
          </div>

          <input
            ref={fileInputRef}
            id="review-photo"
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="sr-only"
          />

          {photoPreview ? (
            <div className="relative mt-3 overflow-hidden rounded-xl border border-slate-200">
              <img
                src={photoPreview}
                alt="첨부한 수산물 리뷰 사진 미리보기"
                className="h-44 w-full object-cover"
              />
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="absolute right-2.5 top-2.5 inline-flex h-10 items-center gap-1 rounded-lg bg-slate-900/75 px-3 text-[13px] font-semibold text-white backdrop-blur hover:bg-slate-900"
              >
                <Trash2 className="h-4 w-4" />
                삭제
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-3 flex h-24 w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-600 transition-colors hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-800"
            >
              <Camera className="h-6 w-6" />
              <span className="text-[14px] font-semibold">구매한 수산물 사진 올리기</span>
            </button>
          )}
        </section>
      </main>

      {/* Fixed Bottom Controls */}
      <div className="sticky bottom-0 z-20 space-y-2 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
        <button
          type="button"
          onClick={handleSubmit}
          className="h-12 w-full rounded-xl bg-blue-700 text-[15px] font-bold text-white shadow-sm transition-colors hover:bg-blue-800 active:scale-[0.98]"
        >
          리뷰 등록 완료
        </button>
        <button
          type="button"
          onClick={onGoHome}
          className="h-11 w-full rounded-xl border border-slate-300 bg-white text-[14px] font-bold text-slate-800 transition-colors hover:bg-slate-50"
        >
          홈
        </button>
      </div>
    </div>
  );
}
