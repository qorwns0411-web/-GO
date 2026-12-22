import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Phone, RotateCcw } from 'lucide-react';
import { INITIAL_REVIEWS, SEAFOOD_ITEMS, STORES } from './data/mockMarketData';
import { CategoryFilter, Review, ScreenName, Store } from './types/market';
import { HomeScreen } from './components/HomeScreen';
import { StoreListScreen } from './components/StoreListScreen';
import { StoreDetailScreen } from './components/StoreDetailScreen';
import { ReviewWriteScreen } from './components/ReviewWriteScreen';
import { MarketMapModal } from './components/MarketMapModal';
import { ChatbotWidget } from './components/ChatbotWidget';
import { AppLauncherScreen, SplashLoadingScreen } from './components/AppEntryExperience';
import { FishOceanSplashOverlay } from './components/FishOceanSplashOverlay';

type EntryPhase = 'launcher' | 'loading' | 'ocean-splash' | 'app';

const REVIEWS_STORAGE_KEY = 'sijanggo_reviews_v1';
const LOADING_DURATION_MS = 2100;

interface ToastState {
  id: number;
  message: string;
  kind: 'info' | 'success';
}

function loadInitialReviews(): Review[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return INITIAL_REVIEWS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback to default mock reviews if localStorage is unavailable
  }
  return INITIAL_REVIEWS;
}

export default function App() {
  const [phase, setPhase] = useState<EntryPhase>('launcher');
  const [screen, setScreen] = useState<ScreenName>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [storeSearchQuery, setStoreSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [selectedSeafoodId, setSelectedSeafoodId] = useState<string | null>(null);
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const [reviews, setReviews] = useState<Review[]>(loadInitialReviews);
  const [mapModalStore, setMapModalStore] = useState<Store | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const loadingTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore quota errors (e.g. large base64 photo)
    }
  }, [reviews]);

  const clearTimers = useCallback(() => {
    if (loadingTimerRef.current) {
      window.clearTimeout(loadingTimerRef.current);
      loadingTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearTimers]);

  const showToast = useCallback((message: string, kind: 'info' | 'success' = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, kind });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const navigateTo = useCallback((next: ScreenName) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleLaunchApp = useCallback(() => {
    clearTimers();
    setScreen('home');
    setPhase('loading');
    window.scrollTo({ top: 0, behavior: 'auto' });

    loadingTimerRef.current = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setPhase('ocean-splash');
    }, LOADING_DURATION_MS);
  }, [clearTimers]);

  const handleSplashComplete = useCallback(() => {
    setPhase('app');
  }, []);

  const handleReplayIntro = useCallback(() => {
    clearTimers();
    setToast(null);
    setMapModalStore(null);
    setScreen('home');
    setPhase('launcher');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [clearTimers]);

  const storeCountsBySeafood = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of SEAFOOD_ITEMS) {
      counts[item.id] = STORES.filter((store) =>
        store.products.some((p) => p.seafoodId === item.id)
      ).length;
    }
    return counts;
  }, []);

  const filteredSeafood = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SEAFOOD_ITEMS.filter((item) => {
      if (selectedCategory !== '전체' && item.category !== selectedCategory) {
        return false;
      }
      if (onlyInStock && item.stockStatus === 'sold_out') {
        return false;
      }
      if (query) {
        return (
          item.name.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.origin.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [searchQuery, selectedCategory, onlyInStock]);

  const selectedSeafood = useMemo(
    () => SEAFOOD_ITEMS.find((item) => item.id === selectedSeafoodId) ?? null,
    [selectedSeafoodId]
  );

  const filteredStores = useMemo(() => {
    const query = storeSearchQuery.trim().toLowerCase();
    return STORES.filter((store) => {
      if (selectedSeafoodId) {
        const product = store.products.find((p) => p.seafoodId === selectedSeafoodId);
        if (!product) return false;
        if (onlyInStock && product.stockStatus === 'sold_out') return false;
      } else if (onlyInStock) {
        const hasInStock = store.products.some((p) => p.stockStatus !== 'sold_out');
        if (!hasInStock) return false;
      }

      if (query) {
        const matchesName = store.name.toLowerCase().includes(query);
        const matchesZone = store.zone.toLowerCase().includes(query);
        const matchesProduct = store.products.some((p) => p.name.toLowerCase().includes(query));
        return matchesName || matchesZone || matchesProduct;
      }
      return true;
    });
  }, [selectedSeafoodId, storeSearchQuery, onlyInStock]);

  const selectedStore = useMemo(
    () => STORES.find((store) => store.id === selectedStoreId) ?? STORES[0],
    [selectedStoreId]
  );

  const getStoreName = useCallback(
    (storeId: string) => STORES.find((s) => s.id === storeId)?.name ?? '죽도시장 가게',
    []
  );

  const getStoreReviews = useCallback(
    (storeId: string) => reviews.filter((r) => r.storeId === storeId),
    [reviews]
  );

  const getStoreRating = useCallback(
    (storeId: string) => {
      const storeReviews = getStoreReviews(storeId);
      if (storeReviews.length === 0) return { avg: 0, count: 0 };
      const total = storeReviews.reduce((sum, r) => sum + r.rating, 0);
      return { avg: total / storeReviews.length, count: storeReviews.length };
    },
    [getStoreReviews]
  );

  const getSeafoodRating = useCallback(
    (seafoodId: string) => {
      const sellingStoreIds = new Set(
        STORES.filter((s) => s.products.some((p) => p.seafoodId === seafoodId)).map((s) => s.id)
      );
      const relevant = reviews.filter((r) => sellingStoreIds.has(r.storeId));
      if (relevant.length === 0) return { avg: 0, count: 0 };
      const sum = relevant.reduce((acc, r) => acc + r.rating, 0);
      return { avg: sum / relevant.length, count: relevant.length };
    },
    [reviews]
  );

  const openStoreCount = useMemo(() => STORES.filter((s) => s.isOpen).length, []);
  const selectedStoreReviews = useMemo(
    () => getStoreReviews(selectedStore.id),
    [getStoreReviews, selectedStore.id]
  );
  const selectedStoreRating = useMemo(
    () => getStoreRating(selectedStore.id),
    [getStoreRating, selectedStore.id]
  );

  const handleSelectSeafood = (seafoodId: string) => {
    setSelectedSeafoodId(seafoodId);
    setStoreSearchQuery('');
    navigateTo('stores');
  };

  const handleSelectStore = (storeId: string) => {
    setSelectedStoreId(storeId);
    navigateTo('detail');
  };

  const handleCallStore = (store: Store) => {
    showToast(`${store.name} (${store.phone})로 전화 연결을 안내합니다.`, 'info');
  };

  const handleSkipComplete = () => {
    showToast(`${selectedStore.name} 방문 확인을 마쳤습니다.`, 'success');
    navigateTo('home');
  };

  const handleSubmitReview = (payload: {
    rating: number;
    comment: string;
    purchasedItem: string;
    photoUrl?: string;
  }) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      storeId: selectedStore.id,
      authorName: '포항 장보기 손님',
      rating: payload.rating,
      comment: payload.comment,
      createdAt: '방금 전',
      purchasedItem: payload.purchasedItem,
      photoUrl: payload.photoUrl,
    };
    setReviews((prev) => [newReview, ...prev]);
    showToast('리뷰가 등록되어 가게 평점과 이웃 후기에 즉시 반영되었습니다.', 'success');
  };

  const showAppUnderneath = phase === 'ocean-splash' || phase === 'app';

  return (
    <div className="flex min-h-screen w-full items-start justify-center bg-[#E8EEF5] sm:px-4 sm:py-6">
      {/* Smartphone Frame (max-width 430px centered on desktop) */}
      <div className="relative flex min-h-screen w-full max-w-[430px] flex-col overflow-clip bg-[#F3F4F6] sm:min-h-[844px] sm:rounded-[32px] sm:border sm:border-slate-300/70 sm:shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
        {/* Phase 1: Launcher */}
        {phase === 'launcher' && <AppLauncherScreen onLaunch={handleLaunchApp} />}

        {/* Phase 2: Splash / Loading with Attached Logo + Shrimp & Squid */}
        {phase === 'loading' && <SplashLoadingScreen />}

        {/* Phase 3 & 4: Full Connected 4-Screen 시장GO App */}
        {showAppUnderneath && (
          <div className={`flex flex-1 flex-col ${phase === 'ocean-splash' ? 'animate-home-reveal' : ''}`}>
            {screen === 'home' && (
              <>
                <HomeScreen
                  items={filteredSeafood}
                  allItems={SEAFOOD_ITEMS}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  onlyInStock={onlyInStock}
                  onToggleOnlyInStock={() => setOnlyInStock((prev) => !prev)}
                  onSelectSeafood={handleSelectSeafood}
                  onSelectStore={handleSelectStore}
                  storeCountsBySeafood={storeCountsBySeafood}
                  getSeafoodRating={getSeafoodRating}
                  recentReviews={reviews}
                  getStoreName={getStoreName}
                  openStoreCount={openStoreCount}
                  totalReviewCount={reviews.length}
                />

                {/* Quiet bottom button to replay launcher -> loading (shrimp/squid) -> fish splash */}
                <div className="sticky bottom-0 z-20 border-t border-slate-200 bg-white/95 px-4 py-2.5 backdrop-blur">
                  <button
                    type="button"
                    onClick={handleReplayIntro}
                    className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.99]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-blue-700" />
                    <span>어플 접속 로딩 다시 보기</span>
                  </button>
                </div>
              </>
            )}

            {screen === 'stores' && (
              <StoreListScreen
                selectedSeafood={selectedSeafood}
                stores={filteredStores}
                searchQuery={storeSearchQuery}
                onSearchChange={setStoreSearchQuery}
                onlyInStock={onlyInStock}
                onToggleOnlyInStock={() => setOnlyInStock((prev) => !prev)}
                onSelectStore={handleSelectStore}
                onBackHome={() => navigateTo('home')}
                getStoreRating={getStoreRating}
              />
            )}

            {screen === 'detail' && (
              <StoreDetailScreen
                store={selectedStore}
                reviews={selectedStoreReviews}
                avgRating={selectedStoreRating.avg}
                onBack={() => {
                  if (selectedSeafoodId) {
                    navigateTo('stores');
                  } else {
                    navigateTo('home');
                  }
                }}
                onCallStore={handleCallStore}
                onOpenMap={(store) => setMapModalStore(store)}
                onWriteReview={() => navigateTo('review')}
                onSkipComplete={handleSkipComplete}
              />
            )}

            {screen === 'review' && (
              <ReviewWriteScreen
                store={selectedStore}
                onSubmitReview={handleSubmitReview}
                onBackDetail={() => navigateTo('detail')}
                onGoHome={() => navigateTo('home')}
                updatedAvgRating={selectedStoreRating.avg}
                updatedReviewCount={selectedStoreRating.count}
              />
            )}
          </div>
        )}

        {/* Fish Breach & Surging Ocean Splash Overlay */}
        {phase === 'ocean-splash' && (
          <FishOceanSplashOverlay onComplete={handleSplashComplete} />
        )}

        {/* 물어보GO Floating Fish Chatbot on all 4 screens */}
        {phase === 'app' && (
          <ChatbotWidget
            currentScreen={screen}
            stores={STORES}
            reviews={reviews}
            onOpenStoreDetail={handleSelectStore}
          />
        )}

        {/* Toast Notification */}
        {toast && (
          <div
            key={toast.id}
            role="status"
            aria-live="polite"
            className="animate-toast-in fixed bottom-24 left-1/2 z-50 flex w-[calc(100%-32px)] max-w-[390px] items-center gap-2.5 rounded-2xl bg-slate-900 px-4 py-3 text-[14px] font-medium text-white shadow-xl"
          >
            {toast.kind === 'info' ? (
              <Phone className="h-4.5 w-4.5 shrink-0 text-sky-300" />
            ) : (
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" />
            )}
            <span>{toast.message}</span>
          </div>
        )}

        {/* Market Map Modal */}
        <MarketMapModal
          store={mapModalStore}
          allStores={STORES}
          onClose={() => setMapModalStore(null)}
        />
      </div>
    </div>
  );
}
