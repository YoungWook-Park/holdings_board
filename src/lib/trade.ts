import type { Holding, Trade } from "@/lib/types";

export function applyTrade(holding: Holding, trade: Trade): Holding | null {
  if (trade.quantity < 0) {
    throw new Error(`수량은 0 이상이어야 합니다. (입력값: ${trade.quantity})`);
  }
  if (trade.priceKrw < 0) {
    throw new Error(`가격은 0 이상이어야 합니다. (입력값: ${trade.priceKrw})`);
  }

  if (trade.type === "buy") {
    if (trade.quantity === 0) return { ...holding };

    const newQuantity = holding.quantity + trade.quantity;
    const newAvgPriceKrw =
      (holding.quantity * holding.avgPriceKrw + trade.quantity * trade.priceKrw) / newQuantity;

    return { ...holding, quantity: newQuantity, avgPriceKrw: newAvgPriceKrw };
  }

  // sell
  if (trade.quantity === 0) return { ...holding };

  if (trade.quantity > holding.quantity) {
    throw new Error(`매도 수량(${trade.quantity})이 보유 수량(${holding.quantity})을 초과합니다.`);
  }

  const newQuantity = holding.quantity - trade.quantity;
  if (newQuantity === 0) return null;

  return { ...holding, quantity: newQuantity };
}
