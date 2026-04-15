"use client";

import { useState } from "react";
import type { Holding, Trade } from "@/lib/types";
import { applyTrade } from "@/lib/trade";

type TradeFormProps = {
  holding: Holding;
  onTrade: (updated: Holding | null) => void;
};

export function TradeForm({ holding, onTrade }: TradeFormProps) {
  const [tab, setTab] = useState<"buy" | "sell">("buy");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  const qtyNum = Number.parseInt(qty, 10);
  const priceNum = Number.parseInt(price.replace(/,/g, ""), 10);
  const isValid = !Number.isNaN(qtyNum) && qtyNum > 0 && !Number.isNaN(priceNum) && priceNum > 0;

  function handleSubmit() {
    if (!isValid) return;

    const trade: Trade = { type: tab, quantity: qtyNum, priceKrw: priceNum };

    try {
      const updated = applyTrade(holding, trade);
      setQty("");
      setPrice("");
      setError("");
      onTrade(updated);
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류가 발생했습니다.");
    }
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4">
      <div className="mb-4 flex gap-1 rounded-lg bg-zinc-100 p-1">
        <button
          type="button"
          onClick={() => { setTab("buy"); setError(""); }}
          className={`flex-1 rounded-md py-1.5 text-sm font-medium transition-colors ${
            tab === "buy" ? "bg-white text-blue-600 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
          }`}
        >
          매수
        </button>
        <button
          type="button"
          onClick={() => { setTab("sell"); setError(""); }}
          className={`flex-1 rounded-md py-1.5 text-sm font-medium transition-colors ${
            tab === "sell" ? "bg-white text-red-500 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
          }`}
        >
          매도
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-600">수량 (주)</label>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            placeholder="10"
            className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-600">단가 (원)</label>
          <input
            type="number"
            min={1}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="70000"
            className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      {error && (
        <p className="mt-2 text-xs text-red-500">{error}</p>
      )}

      <button
        type="button"
        onClick={handleSubmit}
        disabled={!isValid}
        className={`mt-4 w-full rounded-lg py-2 text-sm font-medium transition-colors ${
          tab === "buy"
            ? "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-200"
            : "bg-red-500 text-white hover:bg-red-600 disabled:bg-red-200"
        } disabled:cursor-not-allowed`}
      >
        {tab === "buy" ? "매수" : "매도"}
      </button>
    </div>
  );
}
