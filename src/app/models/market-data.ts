export class MarketPriceData {
  public status: boolean;
  public req: {
    registration: string;
    style: string;
    series: string;
  };
  public meta: {
    fullCount: number;
    seriesCount: number;
  };
  public lowest: {
    style: number;
    series: number;
  };
  public mean: {
    style: number;
    series: number;
  };
  public highest: {
    style: number;
    series: number;
  };
}

export class MarketValueData {
  public status: boolean;
  public req: {
    registration: string;
    style: string;
    series: string;
  };
  public volume: number;
  public value: number;
  public average: number;
}

export class MarketShare {
  public current: { count: number; sum: number; };
  public prefix: { count: number; sum: number; };
  public suffix: { count: number; sum: number; };
  public dateless: { count: number; sum: number; };
}