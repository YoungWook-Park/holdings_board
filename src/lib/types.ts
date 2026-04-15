export type Holding = {
  id: string;
  name: string;
  ticker: string;
  quantity: number;
  avgPriceKrw: number;
};

export type Trade = {
  type: "buy" | "sell";
  quantity: number;
  priceKrw: number;
};
