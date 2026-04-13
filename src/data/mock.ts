import type { Article, Holding } from "@/lib/types";

export const initialHoldings: Holding[] = [
  {
    id: "h1",
    name: "삼성전자",
    ticker: "005930",
    quantity: 10,
    avgPriceKrw: 70_000,
  },
  {
    id: "h2",
    name: "SK하이닉스",
    ticker: "000660",
    quantity: 5,
    avgPriceKrw: 120_000,
  },
];

/** 종목별 통합 AI 요약 (한 번만 생성·표시하는 용도의 목업 텍스트) */
export const unifiedSummaryByHoldingId: Record<string, string> = {
  h1:
    "최근 보도 기준으로 반도체 수요 회복 기대와 실적 개선 흐름이 함께 언급되고 있습니다. 목표가 상향·수급 이슈가 반복되므로, 수치와 전망은 원문·공시를 반드시 대조해 확인하세요. 본 요약은 참고용이며 투자 조언이 아닙니다.",
  h2:
    "메모리 가격·HBM 수요 관련 기사가 이어지고, 대형주 수급·기관 동향이 함께 다뤄지는 편입니다. 단기 변동성과 업종 뉴스가 겹칠 수 있어, 동일 이슈의 중복 보도를 가려 보는 것이 좋습니다.",
};

export const articlesByHoldingId: Record<string, Article[]> = {
  h1: [
    {
      id: "a1",
      title: "삼성전자, 분기 실적 시장 예상 상회…반도체 개선에 목표가↑",
      source: "조선비즈",
      publishedAtLabel: "2시간 전",
      url: "https://example.com/a1",
    },
    {
      id: "a2",
      title: "기관 순매수 상위에 삼성전자 포함",
      source: "연합인포맥스",
      publishedAtLabel: "5시간 전",
      url: "https://example.com/a2",
    },
  ],
  h2: [
    {
      id: "a3",
      title: "SK하이닉스, HBM 수요 전망 관련 업계 보도 이어져",
      source: "매일경제",
      publishedAtLabel: "어제",
      url: "https://example.com/a3",
    },
  ],
};
