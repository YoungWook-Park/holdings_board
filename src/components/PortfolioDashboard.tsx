"use client";

import { useMemo, useState } from "react";
import type { Holding } from "@/lib/types";
import {
  articlesByHoldingId,
  initialHoldings,
  unifiedSummaryByHoldingId,
} from "@/data/mock";

function formatKrw(n: number): string {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  }).format(n);
}

export function PortfolioDashboard() {
  const [holdings, setHoldings] = useState<Holding[]>(initialHoldings);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(initialHoldings[0]?.id ?? "");
  const [modalOpen, setModalOpen] = useState(false);
  const [formName, setFormName] = useState("");
  const [formTicker, setFormTicker] = useState("");
  const [formQty, setFormQty] = useState("");
  const [formPrice, setFormPrice] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return holdings;
    return holdings.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.ticker.toLowerCase().includes(q),
    );
  }, [holdings, query]);

  const selected = holdings.find((h) => h.id === selectedId) ?? null;
  const articles = selected ? articlesByHoldingId[selected.id] ?? [] : [];
  const unifiedSummary = selected
    ? unifiedSummaryByHoldingId[selected.id] ??
      "아직 이 종목에 대한 통합 요약이 없습니다. 뉴스가 쌓이면 한 번에 요약해 표시할 수 있습니다."
    : "";

  function addHolding() {
    const qty = Number.parseInt(formQty, 10);
    const price = Number.parseInt(formPrice.replace(/,/g, ""), 10);
    if (!formName.trim() || !formTicker.trim() || Number.isNaN(qty) || qty <= 0 || Number.isNaN(price) || price <= 0) {
      return;
    }
    const id = `h-${Date.now()}`;
    setHoldings((prev) => [
      ...prev,
      {
        id,
        name: formName.trim(),
        ticker: formTicker.trim(),
        quantity: qty,
        avgPriceKrw: price,
      },
    ]);
    setSelectedId(id);
    setModalOpen(false);
    setFormName("");
    setFormTicker("");
    setFormQty("");
    setFormPrice("");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-zinc-100 text-zinc-900">
      <header className="flex shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-6 py-3.5">
        <h1 className="text-lg font-semibold tracking-tight">포트폴리오 & 뉴스</h1>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
        >
          + 종목 추가
        </button>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="flex w-80 shrink-0 flex-col border-r border-zinc-200 bg-white">
          <div className="border-b border-zinc-100 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
              보유 종목
            </p>
            <label htmlFor="stock-search" className="sr-only">
              종목 검색
            </label>
            <input
              id="stock-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="종목명 또는 티커 검색"
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none ring-blue-500/30 placeholder:text-zinc-400 focus:border-blue-400 focus:ring-2"
            />
          </div>
          <ul className="flex-1 overflow-y-auto p-3">
            {filtered.length === 0 ? (
              <li className="rounded-lg border border-dashed border-zinc-200 px-3 py-8 text-center text-sm text-zinc-500">
                검색 결과가 없습니다.
              </li>
            ) : (
              filtered.map((h) => {
                const isSel = h.id === selectedId;
                return (
                  <li key={h.id} className="mb-2">
                    <button
                      type="button"
                      onClick={() => setSelectedId(h.id)}
                      className={`w-full rounded-xl border px-3 py-3 text-left transition-colors ${
                        isSel
                          ? "border-blue-200 bg-blue-50/90 shadow-sm"
                          : "border-zinc-200 bg-zinc-50/80 hover:border-zinc-300 hover:bg-white"
                      }`}
                    >
                      <div className="text-sm font-semibold text-zinc-900">
                        {h.name}{" "}
                        <span className="font-normal text-zinc-500">{h.ticker}</span>
                      </div>
                      <div className="mt-1 text-xs text-zinc-600">
                        수량 {h.quantity}주 · 매수단가 {formatKrw(h.avgPriceKrw)}
                      </div>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </aside>

        <main className="min-w-0 flex-1 overflow-y-auto bg-zinc-50/90 p-6">
          {!selected ? (
            <p className="text-sm text-zinc-500">왼쪽에서 종목을 선택하세요.</p>
          ) : (
            <div className="mx-auto max-w-3xl space-y-6">
              <div>
                <h2 className="text-2xl font-semibold text-zinc-900">{selected.name}</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  관련 뉴스 · 수집 기사 및 통합 AI 요약
                </p>
              </div>

              <section aria-labelledby="unified-ai-heading" className="space-y-2">
                <h3
                  id="unified-ai-heading"
                  className="text-xs font-semibold uppercase tracking-wide text-blue-700"
                >
                  통합 AI 요약
                </h3>
                <div className="rounded-xl border border-blue-100 bg-blue-50/80 px-4 py-3.5 text-sm leading-relaxed text-zinc-800 shadow-sm">
                  {unifiedSummary}
                </div>
              </section>

              <div className="relative">
                <div
                  className="absolute inset-x-0 top-1/2 h-px bg-zinc-200"
                  aria-hidden
                />
                <span className="relative inline-block bg-zinc-50/90 px-2 text-xs font-medium text-zinc-400">
                  관련 기사
                </span>
              </div>

              <ul className="space-y-3">
                {articles.length === 0 ? (
                  <li className="rounded-xl border border-dashed border-zinc-200 bg-white px-4 py-10 text-center text-sm text-zinc-500">
                    표시할 기사가 없습니다.
                  </li>
                ) : (
                  articles.map((a) => (
                    <li key={a.id}>
                      <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
                        <h4 className="text-[15px] font-semibold leading-snug text-zinc-900">
                          {a.title}
                        </h4>
                        <p className="mt-2 text-xs text-zinc-500">
                          {a.source} · {a.publishedAtLabel}
                        </p>
                        <a
                          href={a.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                          원문 보기 →
                        </a>
                      </article>
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}
        </main>
      </div>

      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-xl">
            <h2 id="modal-title" className="text-lg font-semibold text-zinc-900">
              종목 추가
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-600">
                  종목명 또는 티커
                </label>
                <input
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="예: 삼성전자"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-600">
                  티커 (6자리)
                </label>
                <input
                  value={formTicker}
                  onChange={(e) => setFormTicker(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="005930"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-600">
                  보유 주 수
                </label>
                <input
                  type="number"
                  min={1}
                  value={formQty}
                  onChange={(e) => setFormQty(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="10"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-600">
                  매수 단가 (원)
                </label>
                <input
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="70000"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
              >
                취소
              </button>
              <button
                type="button"
                onClick={addHolding}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                저장
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
