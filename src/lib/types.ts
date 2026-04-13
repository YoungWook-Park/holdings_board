export type Holding = {
  id: string;
  name: string;
  ticker: string;
  quantity: number;
  avgPriceKrw: number;
};

export type Article = {
  id: string;
  title: string;
  source: string;
  publishedAtLabel: string;
  url: string;
};
