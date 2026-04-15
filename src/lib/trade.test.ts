import { describe, expect, it } from "vitest";
import { applyTrade } from "./trade";
import type { Holding, Trade } from "./types";

const baseHolding: Holding = {
  id: "1",
  name: "삼성전자",
  ticker: "005930",
  quantity: 10,
  avgPriceKrw: 70000,
};

describe("applyTrade", () => {
  describe("BUY", () => {
    it("수량이 정확히 증가한다", () => {
      const trade: Trade = { type: "buy", quantity: 5, priceKrw: 80000 };
      const result = applyTrade(baseHolding, trade);
      expect(result?.quantity).toBe(15);
    });

    it("avgPriceKrw가 가중 평균으로 재계산된다", () => {
      const trade: Trade = { type: "buy", quantity: 5, priceKrw: 80000 };
      // (10 * 70000 + 5 * 80000) / (10 + 5) = (700000 + 400000) / 15 = 1100000 / 15 ≈ 73333.33
      const expected = (10 * 70000 + 5 * 80000) / (10 + 5);
      const result = applyTrade(baseHolding, trade);
      expect(result?.avgPriceKrw).toBeCloseTo(expected, 5);
    });

    it("기존 필드(id, name, ticker)는 변경되지 않는다", () => {
      const trade: Trade = { type: "buy", quantity: 5, priceKrw: 80000 };
      const result = applyTrade(baseHolding, trade);
      expect(result?.id).toBe(baseHolding.id);
      expect(result?.name).toBe(baseHolding.name);
      expect(result?.ticker).toBe(baseHolding.ticker);
    });

    it("수량 0으로 매수하면 avgPriceKrw와 quantity가 변하지 않는다", () => {
      const trade: Trade = { type: "buy", quantity: 0, priceKrw: 80000 };
      const result = applyTrade(baseHolding, trade);
      expect(result?.quantity).toBe(baseHolding.quantity);
      expect(result?.avgPriceKrw).toBe(baseHolding.avgPriceKrw);
    });
  });

  describe("음수 입력 가드", () => {
    it("quantity가 음수이면 Error를 던진다", () => {
      const trade: Trade = { type: "buy", quantity: -1, priceKrw: 70000 };
      expect(() => applyTrade(baseHolding, trade)).toThrow(Error);
    });

    it("priceKrw가 음수이면 Error를 던진다", () => {
      const trade: Trade = { type: "buy", quantity: 5, priceKrw: -1 };
      expect(() => applyTrade(baseHolding, trade)).toThrow(Error);
    });

    it("매도 시 quantity가 음수이면 Error를 던진다", () => {
      const trade: Trade = { type: "sell", quantity: -1, priceKrw: 70000 };
      expect(() => applyTrade(baseHolding, trade)).toThrow(Error);
    });
  });

  describe("SELL", () => {
    it("수량이 정확히 감소한다", () => {
      const trade: Trade = { type: "sell", quantity: 3, priceKrw: 75000 };
      const result = applyTrade(baseHolding, trade);
      expect(result?.quantity).toBe(7);
    });

    it("매도 후 avgPriceKrw는 변하지 않는다", () => {
      const trade: Trade = { type: "sell", quantity: 3, priceKrw: 75000 };
      const result = applyTrade(baseHolding, trade);
      expect(result?.avgPriceKrw).toBe(baseHolding.avgPriceKrw);
    });

    it("전량 매도 시 null을 반환한다", () => {
      const trade: Trade = { type: "sell", quantity: 10, priceKrw: 75000 };
      const result = applyTrade(baseHolding, trade);
      expect(result).toBeNull();
    });

    it("보유 수량을 초과한 매도 시 Error를 던진다", () => {
      const trade: Trade = { type: "sell", quantity: 11, priceKrw: 75000 };
      expect(() => applyTrade(baseHolding, trade)).toThrow(Error);
    });

    it("수량 0으로 매도하면 quantity와 avgPriceKrw가 변하지 않는다", () => {
      const trade: Trade = { type: "sell", quantity: 0, priceKrw: 75000 };
      const result = applyTrade(baseHolding, trade);
      expect(result?.quantity).toBe(baseHolding.quantity);
      expect(result?.avgPriceKrw).toBe(baseHolding.avgPriceKrw);
    });
  });
});
