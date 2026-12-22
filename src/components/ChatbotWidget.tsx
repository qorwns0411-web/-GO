import { FormEvent, useEffect, useRef, useState } from 'react';
import { ChevronRight, Fish, RefreshCw, Send, X } from 'lucide-react';
import { Review, ScreenName, Store } from '../types/market';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  recommendedStoreIds?: string[];
  isError?: boolean;
  retryQuestion?: string;
}

interface ChatbotWidgetProps {
  currentScreen: ScreenName;
  stores: Store[];
  reviews: Review[];
  onOpenStoreDetail: (storeId: string) => void;
}

const INITIAL_GREETING: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: '안녕하세요, 물어보GO예요! 오늘 어떤 생선을 찾으세요?',
};

const QUICK_QUESTIONS = [
  '오늘 갈치 있어요?',
  '고등어 파는 가게 알려 주세요',
  '저녁 찌개용 생선 추천해 주세요',
];

export function ChatbotWidget({
  currentScreen,
  stores,
  reviews,
  onOpenStoreDetail,
}: ChatbotWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 220);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  // Keep the round fish button neatly perched right above each screen's bottom bar
  const fabBottomClass =
    currentScreen === 'review'
      ? 'bottom-[120px]'
      : currentScreen === 'detail'
        ? 'bottom-[110px]'
        : currentScreen === 'stores'
          ? 'bottom-[82px]'
          : 'bottom-[74px]';

  const sendQuestion = async (rawQuestion: string, isRetry = false) => {
    const question = rawQuestion.trim();
    if (!question || isLoading) return;

    const historyToSend = messages
      .filter((m) => !m.isError && m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    if (!isRetry) {
      setMessages((prev) => [
        ...prev,
        { id: `user-${Date.now()}`, role: 'user', text: question },
      ]);
      setInputValue('');
    } else {
      // Remove the failed error bubble before retrying
      setMessages((prev) => prev.filter((m) => !m.isError));
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: question,
          history: historyToSend,
          reviews: reviews.slice(0, 40).map((r) => ({
            storeId: r.storeId,
            rating: r.rating,
            comment: r.comment,
            purchasedItem: r.purchasedItem,
          })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data?.reply !== 'string') {
        throw new Error(
          typeof data?.error === 'string'
            ? data.error
            : '답변을 불러오지 못했어요. 다시 시도해 주세요.'
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          recommendedStoreIds: Array.isArray(data.recommendedStoreIds)
            ? data.recommendedStoreIds
            : [],
        },
      ]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : '답변을 불러오지 못했어요. 다시 시도해 주세요.';
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: message,
          isError: true,
          retryQuestion: question,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(inputValue);
  };

  const handleGoToStore = (storeId: string) => {
    setIsOpen(false);
    onOpenStoreDetail(storeId);
  };

  const getStoreById = (id: string) => stores.find((s) => s.id === id);

  return (
    <>
      {/* Floating Round Fish Button anchored to the bottom-right of the 430px phone frame */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="물어보GO 챗봇 열기"
          className={`fixed right-[max(16px,calc(50%-199px))] z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#1E40AF] text-white shadow-[0_8px_24px_rgba(30,64,175,0.38)] ring-2 ring-white transition-transform duration-150 hover:scale-105 hover:bg-blue-800 active:scale-95 ${fabBottomClass}`}
        >
          <Fish className="h-7 w-7 stroke-[2.2]" />
        </button>
      )}

      {/* Bottom Sheet Chat Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[1.5px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chatbot-title"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="animate-modal-in flex h-[78dvh] max-h-[640px] w-full max-w-[430px] flex-col overflow-hidden rounded-t-3xl bg-[#F3F4F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <header className="flex shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E40AF] text-white shadow-sm">
                  <Fish className="h-5 w-5" />
                </div>
                <div>
                  <h2 id="chatbot-title" className="text-[17px] font-extrabold text-slate-900">
                    물어보<span className="text-blue-700">GO</span>
                  </h2>
                  <p className="text-[12px] font-medium text-slate-500">
                    포항 죽도시장 재고·가격 도우미
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="물어보GO 닫기"
                className="flex h-11 w-11 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {/* Messages Area */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const recommendedStores = (msg.recommendedStoreIds ?? [])
                  .map((id) => getStoreById(id))
                  .filter((s): s is Store => Boolean(s));

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[14.5px] leading-relaxed shadow-[0_1px_2px_rgba(15,23,42,0.06)] ${
                        isUser
                          ? 'rounded-tr-md bg-[#2563EB] text-white'
                          : msg.isError
                            ? 'rounded-tl-md border border-amber-200 bg-amber-50 text-amber-900'
                            : 'rounded-tl-md bg-white text-slate-800'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>

                      {/* Retry Button on Error */}
                      {msg.isError && msg.retryQuestion && (
                        <button
                          type="button"
                          onClick={() => void sendQuestion(msg.retryQuestion!, true)}
                          className="mt-2.5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3 text-[13px] font-bold text-white transition-colors hover:bg-blue-900 active:scale-95"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                          <span>다시 시도</span>
                        </button>
                      )}
                    </div>

                    {/* Store Detail Navigation Buttons */}
                    {recommendedStores.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {recommendedStores.map((store) => (
                          <button
                            key={store.id}
                            type="button"
                            onClick={() => handleGoToStore(store.id)}
                            className="inline-flex h-10 items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 text-[13px] font-bold text-blue-800 shadow-sm transition-colors hover:bg-blue-100 active:scale-[0.97]"
                          >
                            <span>{store.name} 보기</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-tl-md bg-white px-4 py-2.5 text-[14px] font-medium text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
                    확인하고 있어요...
                  </div>
                </div>
              )}

              {/* Quick Suggested Questions */}
              <div className="pt-1">
                <p className="mb-1.5 text-[12px] font-semibold text-slate-500">자주 묻는 질문</p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void sendQuestion(q)}
                      className="min-h-[38px] rounded-xl border border-blue-200/80 bg-white px-3 py-1.5 text-[13px] font-semibold text-blue-800 transition-colors hover:bg-blue-50 disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 border-t border-slate-200 bg-white px-3.5 py-3"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                  maxLength={400}
                  placeholder="예: 오늘 갈치 있어요?"
                  aria-label="물어보GO에 질문 입력"
                  className="h-12 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputValue.trim()}
                  aria-label="질문 보내기"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1E40AF] text-white shadow-sm transition-colors hover:bg-blue-900 active:scale-95 disabled:bg-slate-300"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
