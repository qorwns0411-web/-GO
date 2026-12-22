import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_REVIEWS, SEAFOOD_ITEMS, STORES } from './src/data/mockMarketData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const VALID_STORE_IDS = new Set(STORES.map((s) => s.id));

interface ReviewSummaryInput {
  storeId: string;
  rating: number;
  comment: string;
  purchasedItem?: string;
}

interface HistoryTurnInput {
  role: 'user' | 'assistant';
  text: string;
}

function formatStatusLabel(status: string): string {
  if (status === 'in_stock') return '재고 있음';
  if (status === 'low_stock') return '품절 임박';
  return '품절';
}

function buildMarketContext(clientReviews?: ReviewSummaryInput[]): string {
  const activeReviews =
    Array.isArray(clientReviews) && clientReviews.length > 0
      ? clientReviews.slice(0, 40)
      : INITIAL_REVIEWS;

  const seafoodLines = SEAFOOD_ITEMS.map((item) => {
    return `- ${item.name} (${item.category}, 원산지: ${item.origin}) | 상태: ${formatStatusLabel(item.stockStatus)} | 참고시세: ${item.referencePrice} (${item.unit}) | 설명: ${item.summaryText}`;
  }).join('\n');

  const storeLines = STORES.map((store) => {
    const storeRevs = activeReviews.filter((r) => r.storeId === store.id);
    const avg =
      storeRevs.length > 0
        ? (storeRevs.reduce((sum, r) => sum + Number(r.rating || 0), 0) / storeRevs.length).toFixed(1)
        : '리뷰 없음';
    const prodText = store.products
      .map(
        (p) =>
          `${p.name}: ${p.priceText}(${p.unitText}, ${formatStatusLabel(p.stockStatus)}, ${p.stockNote})`
      )
      .join(' / ');
    return `- storeId: "${store.id}" | 가게명: ${store.name} | 구역: ${store.zone} | 영업: ${store.isOpen ? '영업중' : '마감'} (${store.hours}) | 전화: ${store.phone} | 위치: ${store.locationGuide} | 평점: ${avg} (${storeRevs.length}개) | 취급품목: ${prodText}`;
  }).join('\n');

  return `[오늘의 수산물 현황]\n${seafoodLines}\n\n[포항 죽도시장 입점 가게 및 가격·재고·위치]\n${storeLines}`;
}

const SYSTEM_INSTRUCTION_BASE = `당신은 포항 죽도시장 장보기 앱 '시장GO'의 친절한 수산물 안내 도우미 '물어보GO'입니다.

[말투와 길이 규칙]
- 40대 전업주부도 편하게 읽을 수 있도록 쉽고 따뜻하며 친절한 존댓말로 답하세요.
- 반드시 3문장 이내로 간결하게 답변하세요.
- 불필요한 마크다운(**볼드**, 목록 기호 등) 없이 자연스러운 문장으로 쓰세요.

[데이터 기반 답변 규칙 - 매우 중요]
1. 재고, 가격, 수산물 목록, 가게 이름, 구역, 위치, 영업시간, 전화번호는 오직 아래 [오늘의 수산물 현황]과 [포항 죽도시장 입점 가게] 데이터에 적힌 사실만 사용하세요.
2. 데이터에 없는 수산물·가게·가격·정보를 물어보면 절대 지어내지 말고 반드시 "아직 정보가 없어요. 가게에 전화로 확인해 주세요"라고 답하세요.
3. 찾으시는 수산물이 품절이면 반드시 첫 문장에서 품절이라고 먼저 말씀드리고, 지금 살 수 있는(재고 있음/품절 임박) 다른 수산물을 추천하세요.
4. 가게를 안내하거나 추천할 때는 JSON의 recommendedStoreIds 배열에 해당 가게의 정확한 storeId(예: "jukdo-sanghoe")를 함께 담아 주세요. (최대 2~3곳)
5. 수산물이나 죽도시장 장보기(요리 추천, 재고, 가격, 위치 등)와 관계없는 질문(예: 주식, 코인, 정치, 날씨 일반, 숙제, 코딩 등)에는 정중하게 "죄송해요, 물어보GO는 포항 죽도시장 수산물과 장보기 안내만 도와드릴 수 있어요."처럼 거절하고, 수산물 관련 질문을 편하게 물어보시라고 안내하세요. 이때 recommendedStoreIds는 빈 배열 []로 두세요.
6. '저녁 찌개용 생선 추천해 주세요' 같은 요리 질문에는 현재 재고가 있는 품목 중에서 어울리는 생선/해산물을 추천하고 파는 가게를 알려 주세요.`;

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: {
      type: 'string',
      description: '3문장 이내의 쉽고 친절한 존댓말 답변 (마크다운 기호 없이 작성)',
    },
    recommendedStoreIds: {
      type: 'array',
      items: { type: 'string' },
      description:
        '답변에서 언급하거나 추천한 가게의 정확한 storeId 배열. 관련 가게가 없거나 거절 답변일 경우 빈 배열 [].',
    },
  },
  required: ['reply', 'recommendedStoreIds'],
};

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
      if (!rawMessage) {
        return res.status(400).json({ error: '질문 내용을 입력해 주세요.' });
      }
      if (rawMessage.length > 400) {
        return res.status(400).json({ error: '질문은 400자 이내로 입력해 주세요.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: '현재 물어보GO 연결 설정이 준비되지 않았습니다. 잠시 후 다시 시도해 주세요.',
        });
      }

      const rawReviews: ReviewSummaryInput[] | undefined = Array.isArray(req.body?.reviews)
        ? req.body.reviews
            .filter(
              (r: unknown): r is ReviewSummaryInput =>
                typeof r === 'object' &&
                r !== null &&
                typeof (r as ReviewSummaryInput).storeId === 'string' &&
                typeof (r as ReviewSummaryInput).rating === 'number'
            )
            .slice(0, 40)
        : undefined;

      const rawHistory: HistoryTurnInput[] = Array.isArray(req.body?.history)
        ? req.body.history
            .filter(
              (h: unknown): h is HistoryTurnInput =>
                typeof h === 'object' &&
                h !== null &&
                ((h as HistoryTurnInput).role === 'user' ||
                  (h as HistoryTurnInput).role === 'assistant') &&
                typeof (h as HistoryTurnInput).text === 'string'
            )
            .slice(-6)
        : [];

      const historyBlock =
        rawHistory.length > 0
          ? `[이전 대화]\n${rawHistory
              .map((h) => `${h.role === 'user' ? '손님' : '물어보GO'}: ${h.text.slice(0, 300)}`)
              .join('\n')}\n\n`
          : '';

      const systemInstruction = `${SYSTEM_INSTRUCTION_BASE}\n\n${buildMarketContext(rawReviews)}`;
      const promptInput = `${historyBlock}[현재 손님 질문]\n${rawMessage}`;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: systemInstruction,
        input: promptInput,
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RESPONSE_SCHEMA,
        },
        store: false,
      });

      const rawOutput = interaction.output_text?.trim() || '';
      let replyText = '';
      let storeIds: string[] = [];

      if (rawOutput) {
        try {
          const parsed = JSON.parse(rawOutput);
          replyText = typeof parsed?.reply === 'string' ? parsed.reply.trim() : '';
          if (Array.isArray(parsed?.recommendedStoreIds)) {
            storeIds = parsed.recommendedStoreIds.filter(
              (id: unknown): id is string => typeof id === 'string' && VALID_STORE_IDS.has(id)
            );
          }
        } catch {
          // If model returned plain text despite JSON format, use it directly
          replyText = rawOutput;
        }
      }

      if (!replyText) {
        return res.status(502).json({
          error: '답변을 불러오지 못했어요. 다시 시도해 주세요.',
        });
      }

      // Deduplicate recommended store IDs and cap at 3
      const uniqueStoreIds = Array.from(new Set(storeIds)).slice(0, 3);

      return res.json({
        reply: replyText,
        recommendedStoreIds: uniqueStoreIds,
      });
    } catch (error) {
      const errObj = error as { status?: number; message?: string };
      const status = errObj?.status;
      const msg = typeof errObj?.message === 'string' ? errObj.message : '';
      console.error('[물어보GO API error]', status, msg);

      if (
        status === 403 ||
        msg.includes('free tier is not available') ||
        msg.includes('PERMISSION_DENIED') ||
        msg.includes('API_KEY_INVALID')
      ) {
        return res.status(403).json({
          error:
            'Gemini API 권한 또는 결제 설정이 필요합니다. Settings > Secrets에서 API 키와 결제 설정을 확인한 뒤 다시 시도해 주세요.',
        });
      }

      if (status === 429 || msg.includes('RESOURCE_EXHAUSTED')) {
        return res.status(429).json({
          error: '요청이 잠시 몰렸어요. 잠시 후 다시 시도해 주세요.',
        });
      }

      return res.status(502).json({
        error: '일시적으로 연결이 원활하지 않아요. 다시 시도해 주세요.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`시장GO server listening on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
