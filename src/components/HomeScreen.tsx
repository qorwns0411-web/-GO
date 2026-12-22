import { FormEvent, useRef, useState } from 'react';
import {
  ChevronRight,
  Clock,
  Fish,
  Flame,
  MapPin,
  Search,
  ShieldCheck,
  Soup,
  Star,
  Utensils,
  X,
} from 'lucide-react';
import { CategoryFilter, IllustratedVisualKey, Review, SeafoodItem } from '../types/market';
import { NEW_LOGO_SRC } from './BrandLogo';
import {
  AbaloneCharacter,
  CrustaceanCharacter,
  FishCharacter,
  OctopusCharacter,
  SashimiCharacter,
  SeaweedCharacter,
  ShellCharacter,
  ShrimpCharacter,
  SquidCharacter,
} from './SeafoodCharacters';
import { SeafoodImage } from './SeafoodImage';
import { StockBadge } from './StockBadge';

interface HomeScreenProps {
  items: SeafoodItem[];
  allItems: SeafoodItem[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  onlyInStock: boolean;
  onToggleOnlyInStock: () => void;
  onSelectSeafood: (seafoodId: string) => void;
  onSelectStore: (storeId: string) => void;
  storeCountsBySeafood: Record<string, number>;
  getSeafoodRating: (seafoodId: string) => { avg: number; count: number };
  recentReviews: Review[];
  getStoreName: (storeId: string) => string;
  openStoreCount: number;
  totalReviewCount: number;
}

const CATEGORIES: CategoryFilter[] = [
  '전체',
  '생선',
  '갑각류',
  '조개류',
  '전복',
  '오징어',
  '문어',
  '해조류',
  '회/횟감',
];

interface CategoryTile {
  id: Exclude<CategoryFilter, '전체'>;
  label: string;
  Icon: typeof FishCharacter;
}

const CATEGORY_TILES: CategoryTile[] = [
  { id: '생선', label: '생선', Icon: FishCharacter },
  { id: '갑각류', label: '갑각류', Icon: CrustaceanCharacter },
  { id: '조개류', label: '조개류', Icon: ShellCharacter },
  { id: '전복', label: '전복', Icon: AbaloneCharacter },
  { id: '오징어', label: '오징어', Icon: SquidCharacter },
  { id: '문어', label: '문어', Icon: OctopusCharacter },
  { id: '해조류', label: '해조류', Icon: SeaweedCharacter },
  { id: '회/횟감', label: '회/횟감', Icon: SashimiCharacter },
];

interface MealPurposeOption {
  id: string;
  label: string;
  sub: string;
  seafoodIds: string[];
  icon: typeof Flame;
}

const MEAL_PURPOSES: MealPurposeOption[] = [
  {
    id: 'grill',
    label: '아이 구이용',
    sub: '고등어·대하',
    seafoodIds: ['mackerel', 'shrimp'],
    icon: Flame,
  },
  {
    id: 'braise',
    label: '칼칼한 국·조림',
    sub: '갈치·조개·미역',
    seafoodIds: ['hairtail', 'clam', 'seaweed'],
    icon: Soup,
  },
  {
    id: 'sashimi',
    label: '가족 회·숙회',
    sub: '광어·문어·방어',
    seafoodIds: ['flounder', 'octopus', 'yellowtail'],
    icon: Utensils,
  },
  {
    id: 'steam',
    label: '보양식/찜',
    sub: '대게·전복·오징어',
    seafoodIds: ['snowcrab', 'abalone', 'squid'],
    icon: ShieldCheck,
  },
];

function IllustratedCardVisual({ visualKey, name }: { visualKey: IllustratedVisualKey; name: string }) {
  const map: Record<
    IllustratedVisualKey,
    { bg: string; Icon: typeof ShrimpCharacter; caption: string }
  > = {
    shrimp: {
      bg: 'from-orange-50 via-amber-50 to-orange-100',
      Icon: ShrimpCharacter,
      caption: '생물 갑각류',
    },
    shell: {
      bg: 'from-amber-50 via-orange-50 to-sky-100',
      Icon: ShellCharacter,
      caption: '당일 해감 조개',
    },
    squid: {
      bg: 'from-rose-50 via-pink-50 to-sky-100',
      Icon: SquidCharacter,
      caption: '싱싱 오징어',
    },
    octopus: {
      bg: 'from-red-50 via-rose-50 to-orange-100',
      Icon: OctopusCharacter,
      caption: '포항 돌문어',
    },
    seaweed: {
      bg: 'from-emerald-50 via-teal-50 to-sky-100',
      Icon: SeaweedCharacter,
      caption: '동해 산지 해조류',
    },
  };

  const cfg = map[visualKey];
  const Icon = cfg.Icon;

  return (
    <div
      role="img"
      aria-label={name}
      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${cfg.bg}`}
    >
      <Icon className="h-16 w-16 drop-shadow-[0_6px_12px_rgba(15,23,42,0.12)]" />
      <span className="mt-1 text-[11px] font-semibold text-slate-600">{cfg.caption}</span>
    </div>
  );
}

export function HomeScreen({
  items,
  allItems,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onlyInStock,
  onToggleOnlyInStock,
  onSelectSeafood,
  onSelectStore,
  storeCountsBySeafood,
  getSeafoodRating,
  recentReviews,
  getStoreName,
  openStoreCount,
  totalReviewCount,
}: HomeScreenProps) {
  const [selectedPurposeId, setSelectedPurposeId] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);
  const productSectionRef = useRef<HTMLElement>(null);

  const inStockItemCount = allItems.filter((i) => i.stockStatus !== 'sold_out').length;
  const featuredItem =
    allItems.find((i) => i.id === 'mackerel') ??
    allItems.find((i) => i.stockStatus === 'in_stock') ??
    allItems[0];

  const activePurpose = MEAL_PURPOSES.find((p) => p.id === selectedPurposeId) ?? null;

  const displayedItems = activePurpose
    ? items.filter((item) => activePurpose.seafoodIds.includes(item.id))
    : items;

  const scrollToProducts = () => {
    productSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    scrollToProducts();
  };

  const handlePurposeClick = (purposeId: string) => {
    setSelectedPurposeId((prev) => (prev === purposeId ? null : purposeId));
  };

  const handleCategoryTileClick = (cat: Exclude<CategoryFilter, '전체'>) => {
    setSelectedPurposeId(null);
    if (selectedCategory === cat) {
      onCategoryChange('전체');
      return;
    }
    onCategoryChange(cat);
    scrollToProducts();
  };

  const handleResetFilters = () => {
    onSearchChange('');
    onCategoryChange('전체');
    setSelectedPurposeId(null);
    if (onlyInStock) onToggleOnlyInStock();
  };

  return (
    <div className="animate-screen-in flex flex-1 flex-col bg-[#F3F4F6]">
      {/* Hero Header with Centered 시장GO Logo, Floating Pill Search & 8 Illustrated Category Tiles */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5FAFF] to-[#DFF0FF] pb-5 pt-3">
        {/* Soft Decorative Bubbles & Splash Rays */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="absolute left-7 top-28 h-10 w-10 rounded-full bg-white/70 ring-1 ring-sky-200/60" />
          <span className="absolute left-12 top-44 h-4 w-4 rounded-full bg-sky-200/65" />
          <span className="absolute right-8 top-48 h-5 w-5 rounded-full bg-sky-200/60" />
          <span className="absolute right-12 top-56 h-3 w-3 rounded-full bg-white/80" />
          <svg
            viewBox="0 0 60 60"
            className="absolute right-9 top-20 h-11 w-11 text-sky-400/55"
            fill="none"
          >
            <path d="M12 24 L36 10" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            <path d="M18 35 L48 29" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M16 46 L38 48" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>

        {/* Bottom Soft Ocean Wave Backing */}
        <svg
          viewBox="0 0 430 140"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full"
          aria-hidden="true"
        >
          <path
            d="M0 44 Q110 8, 220 40 T430 34 L430 140 L0 140 Z"
            fill="#C7E4FF"
            fillOpacity="0.65"
          />
          <path
            d="M0 84 Q120 52, 240 82 T430 74 L430 140 L0 140 Z"
            fill="#EBF5FF"
            fillOpacity="0.88"
          />
        </svg>

        {/* Quiet Top Location Badge */}
        <div className="relative z-10 flex justify-end px-4">
          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white/90 px-3 py-1 text-[12px] font-bold text-blue-800 shadow-sm ring-1 ring-blue-100">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            포항 죽도시장
          </span>
        </div>

        {/* Big Centered 시장GO Logo */}
        <div className="relative z-10 flex flex-col items-center px-4 text-center">
          <div className="flex h-44 w-44 items-center justify-center">
            {logoError ? (
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#1E40AF] text-white shadow-lg">
                <Fish className="h-14 w-14" />
              </div>
            ) : (
              <img
                src={NEW_LOGO_SRC}
                alt="시장GO 로고"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-full object-contain drop-shadow-[0_10px_22px_rgba(30,64,175,0.14)]"
              />
            )}
          </div>

          <h1 className="mt-1 text-[21px] font-extrabold leading-[1.35] tracking-tight text-slate-900">
            <span className="block text-[19px] font-bold text-slate-800">
              죽도시장의 신선한 수산물을
            </span>
            <span className="relative mt-0.5 inline-block text-blue-700">
              더 쉽고,{' '}
              <span className="relative inline-block">
                더 믿고!
                <svg
                  viewBox="0 0 110 12"
                  className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full text-sky-400/75"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9 Q55 2 107 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>
        </div>

        {/* Floating Pill Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative z-10 mt-5 px-4">
          <div className="flex h-[58px] items-center rounded-full bg-white pl-4 pr-2 shadow-[0_10px_28px_rgba(30,64,175,0.13)] ring-1 ring-blue-100/80 transition-shadow focus-within:ring-2 focus-within:ring-blue-500/40">
            <Search className="h-5 w-5 shrink-0 text-blue-950" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (selectedPurposeId) setSelectedPurposeId(null);
              }}
              placeholder="원하는 수산물을 검색해보세요!"
              aria-label="수산물 검색"
              className="mx-2.5 h-full w-full bg-transparent text-[15px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="검색어 지우기"
                className="mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              aria-label="검색 실행"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1D68E8] text-white shadow-sm transition-colors hover:bg-blue-700 active:scale-95"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
        </form>

        {/* 4x2 Illustrated Seafood Category Tiles (생선, 갑각류, 조개류, 전복, 오징어, 문어, 해조류, 회/횟감) */}
        <div className="relative z-10 mt-4 grid grid-cols-4 gap-2.5 px-4">
          {CATEGORY_TILES.map((tile) => {
            const { Icon } = tile;
            const active = selectedCategory === tile.id;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => handleCategoryTileClick(tile.id)}
                className={`flex min-h-[82px] flex-col items-center justify-center rounded-2xl bg-white px-1 py-2 transition-all active:scale-[0.96] ${
                  active
                    ? 'shadow-[0_6px_16px_rgba(37,99,235,0.2)] ring-2 ring-blue-600'
                    : 'shadow-[0_6px_16px_rgba(15,23,42,0.06)] ring-1 ring-slate-100 hover:ring-blue-200'
                }`}
              >
                <Icon className="h-11 w-11" />
                <span
                  className={`mt-1 whitespace-nowrap text-[12.5px] font-bold ${
                    active ? 'text-blue-700' : 'text-slate-800'
                  }`}
                >
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <main className="flex-1 pb-8">
        {/* Live Trust Summary Strip */}
        <section className="px-4 pt-3.5">
          <div className="grid grid-cols-3 divide-x divide-slate-200/80 rounded-2xl bg-white py-3 text-center shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
            <div>
              <p className="text-[11px] font-medium text-slate-500">영업 가게</p>
              <p className="mt-0.5 tabular-nums text-[15px] font-bold text-slate-900">
                {openStoreCount}곳
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500">구매 가능</p>
              <p className="mt-0.5 tabular-nums text-[15px] font-bold text-emerald-700">
                {inStockItemCount}종
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500">이웃 리뷰</p>
              <p className="mt-0.5 tabular-nums text-[15px] font-bold text-blue-800">
                {totalReviewCount}건
              </p>
            </div>
          </div>
        </section>

        {/* Featured Today's Pick Banner */}
        {featuredItem && (
          <section className="px-4 pt-4">
            <button
              type="button"
              onClick={() => onSelectSeafood(featuredItem.id)}
              className="flex w-full items-center gap-3.5 overflow-hidden rounded-2xl bg-[#1E40AF] p-3.5 text-left text-white shadow-[0_6px_18px_rgba(30,64,175,0.22)] transition-transform active:scale-[0.99]"
            >
              <div className="h-[74px] w-[86px] shrink-0 overflow-hidden rounded-xl bg-blue-900/40 ring-1 ring-white/20">
                {featuredItem.imageUrl ? (
                  <SeafoodImage
                    src={featuredItem.imageUrl}
                    alt={featuredItem.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <FishCharacter className="h-full w-full p-2" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[12px] font-semibold text-blue-100">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>오후 2시 장보기 대표 추천</span>
                </div>
                <p className="mt-0.5 text-[17px] font-extrabold leading-tight">
                  {featuredItem.name} ·{' '}
                  <span className="tabular-nums text-amber-200">
                    {featuredItem.referencePrice}
                  </span>
                </p>
                <p className="mt-1 text-[12px] text-blue-100/95">
                  손질·소금간 무료 가게 {storeCountsBySeafood[featuredItem.id] ?? 0}곳 확인
                </p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-blue-100" />
            </button>
          </section>
        )}

        {/* Meal Purpose Quick Picks */}
        <section className="px-4 pt-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-slate-900">오늘 저녁 어떤 요리 하세요?</h2>
            {selectedPurposeId && (
              <button
                type="button"
                onClick={() => setSelectedPurposeId(null)}
                className="text-[12px] font-semibold text-blue-700 hover:underline"
              >
                선택 해제
              </button>
            )}
          </div>

          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {MEAL_PURPOSES.map((purpose) => {
              const Icon = purpose.icon;
              const active = selectedPurposeId === purpose.id;
              return (
                <button
                  key={purpose.id}
                  type="button"
                  onClick={() => handlePurposeClick(purpose.id)}
                  className={`flex min-h-[78px] flex-col items-center justify-center rounded-2xl border px-1.5 py-2.5 text-center transition-all active:scale-[0.97] ${
                    active
                      ? 'border-blue-700 bg-blue-50 text-blue-900 shadow-sm'
                      : 'border-slate-200/80 bg-white text-slate-800 hover:border-blue-200'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                      active ? 'bg-blue-700 text-white' : 'bg-slate-100 text-blue-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="mt-1.5 whitespace-nowrap text-[11.5px] font-bold leading-tight">
                    {purpose.label}
                  </span>
                  <span className="mt-0.5 truncate w-full text-[10px] font-medium text-slate-500">
                    {purpose.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Category Filters & In-Stock Toggle + Product Grid */}
        <section ref={productSectionRef} className="scroll-mt-4 px-4 pt-5">
          <div className="flex items-baseline justify-between">
            <h2 className="text-[18px] font-bold text-slate-900">
              {activePurpose
                ? `${activePurpose.label} 추천 수산물`
                : selectedCategory !== '전체'
                  ? `${selectedCategory} 수산물`
                  : '오늘의 수산물'}
            </h2>
            <div className="flex items-center gap-2">
              {(selectedPurposeId || selectedCategory !== '전체' || searchQuery) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-[12px] font-semibold text-blue-700 hover:underline"
                >
                  전체 보기
                </button>
              )}
              <span className="tabular-nums text-[13px] font-medium text-slate-500">
                총 {displayedItems.length}종
              </span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    onCategoryChange(category);
                    setSelectedPurposeId(null);
                  }}
                  className={`h-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 text-[14px] font-semibold transition-colors ${
                    active
                      ? 'bg-blue-800 text-white shadow-sm'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center justify-between">
            <p className="text-[12.5px] font-medium text-slate-500">
              품절 걱정 없이 지금 살 수 있는 품목만 보기
            </p>
            <button
              type="button"
              role="switch"
              aria-checked={onlyInStock}
              onClick={onToggleOnlyInStock}
              className="flex min-h-[36px] shrink-0 items-center gap-2 rounded-lg pl-2 text-[13px] font-bold text-slate-800"
            >
              <span>재고 있음만</span>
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

          {displayedItems.length === 0 ? (
            <div className="mt-3 rounded-2xl bg-white px-5 py-12 text-center shadow-sm">
              <p className="text-[16px] font-bold text-slate-900">
                조건에 맞는 수산물이 없습니다
              </p>
              <p className="mt-1.5 text-[14px] text-slate-500">
                필터를 초기화하시면 오늘의 전체 수산물을 볼 수 있어요.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 h-11 rounded-xl bg-blue-800 px-5 text-[14px] font-semibold text-white hover:bg-blue-900"
              >
                전체 품목 보기
              </button>
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-2 gap-3">
              {displayedItems.map((item) => {
                const storeCount = storeCountsBySeafood[item.id] ?? 0;
                const rating = getSeafoodRating(item.id);
                const isLow = item.stockStatus === 'low_stock';
                const isSoldOut = item.stockStatus === 'sold_out';

                return (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      {item.imageUrl ? (
                        <SeafoodImage
                          src={item.imageUrl}
                          alt={item.name}
                          className={`h-full w-full object-cover ${
                            isSoldOut ? 'opacity-80 grayscale-[45%]' : ''
                          }`}
                        />
                      ) : item.visualKey ? (
                        <IllustratedCardVisual visualKey={item.visualKey} name={item.name} />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-sky-50">
                          <FishCharacter className="h-14 w-14" />
                        </div>
                      )}
                      <div className="absolute left-2 top-2">
                        <StockBadge status={item.stockStatus} size="sm" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-3">
                      <p className="text-[11.5px] font-medium text-slate-500">
                        {item.category} · {item.origin.split(' ')[0]}
                      </p>
                      <h3 className="mt-0.5 text-[15.5px] font-bold leading-snug text-slate-900">
                        {item.name}
                      </h3>
                      <p className="mt-1 tabular-nums text-[15px] font-extrabold text-blue-800">
                        {item.referencePrice}
                      </p>

                      <div className="mt-1 flex items-center justify-between gap-1 text-[11.5px] text-slate-500">
                        <span className="truncate">가게 {storeCount}곳</span>
                        {rating.count > 0 && (
                          <span className="inline-flex shrink-0 items-center gap-0.5 tabular-nums font-semibold text-slate-700">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            {rating.avg.toFixed(1)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectSeafood(item.id)}
                        className={`mt-3 flex h-11 w-full items-center justify-center gap-0.5 rounded-xl text-[14px] font-bold transition-colors active:scale-[0.98] ${
                          isSoldOut
                            ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            : isLow
                              ? 'bg-amber-600 text-white hover:bg-amber-700'
                              : 'bg-blue-700 text-white hover:bg-blue-800'
                        }`}
                      >
                        <span>
                          {isSoldOut ? '재고 확인' : isLow ? '서둘러 보기' : '가게 보기'}
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Neighbor Reviews Preview */}
        {recentReviews.length > 0 && (
          <section className="px-4 pt-6">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[17px] font-bold text-slate-900">
                이웃 주부님들의 생생 후기
              </h2>
              <span className="text-[12px] font-medium text-slate-500">실제 구매 인증</span>
            </div>

            <div className="mt-2.5 space-y-2.5">
              {recentReviews.slice(0, 2).map((review) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => onSelectStore(review.storeId)}
                  className="block w-full rounded-2xl bg-white p-3.5 text-left shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-md active:scale-[0.99]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5 text-[13px]">
                      <span className="font-bold text-blue-800">
                        {getStoreName(review.storeId)}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="truncate text-slate-600">{review.purchasedItem}</span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-0.5 tabular-nums text-[12.5px] font-bold text-slate-800">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {review.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-slate-700">
                    “{review.comment}”
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[12px] text-slate-500">
                    <span>
                      {review.authorName} · {review.createdAt}
                    </span>
                    <span className="inline-flex items-center font-semibold text-blue-700">
                      가게 보기
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Trust Promise Footer */}
        <footer className="mx-4 mt-6 rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 shrink-0 text-blue-700" />
            <p className="text-[14px] font-bold text-slate-900">시장GO 안심 장보기 약속</p>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-2.5 text-center text-[12px] text-slate-600">
            <div>
              <p className="font-bold text-slate-800">정찰 시세</p>
              <p className="mt-0.5 text-[11px]">가격 미리 비교</p>
            </div>
            <div>
              <p className="font-bold text-slate-800">당일 재고</p>
              <p className="mt-0.5 text-[11px]">헛걸음 방지</p>
            </div>
            <div>
              <p className="font-bold text-slate-800">투명 리뷰</p>
              <p className="mt-0.5 text-[11px]">이웃 후기 확인</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
