import { SAMPLE_MARKETS } from '../data/markets';
import { SAMPLE_CROPS } from '../data/crops';
import { Market, MarketPricePoint, ConfidenceLevel } from '../types';

export interface PriceSummary {
  marketId: string;
  marketName: string;
  distanceKm: number;
  latestPrice: number;
  minPrice: number;
  maxPrice: number;
  volatility: number; // percentage variation
  trend: 'up' | 'down' | 'stable';
  freshness: string;
  confidence: ConfidenceLevel;
}

export function getMarketsForCrop(cropId: string): { markets: Market[]; summaries: PriceSummary[] } {
  const crop = SAMPLE_CROPS.find(c => c.id === cropId) || SAMPLE_CROPS[0];
  const summaries: PriceSummary[] = [];

  const markets = SAMPLE_MARKETS.map(market => {
    const history: MarketPricePoint[] = market.prices[crop.id] || market.prices['other'] || [];
    const latest = history[history.length - 1];
    
    // Calculate 7-day volatility
    const last7 = history.slice(-7);
    const avgSum = last7.reduce((acc, p) => acc + p.avgPrice, 0);
    const mean = avgSum / (last7.length || 1);
    const variance = last7.reduce((acc, p) => acc + Math.pow(p.avgPrice - mean, 2), 0) / (last7.length || 1);
    const stdDev = Math.sqrt(variance);
    const volatilityPct = mean > 0 ? (stdDev / mean) * 100 : 5;

    // Trend: compare 3 days ago with today
    const threeDaysAgo = last7[Math.max(0, last7.length - 4)];
    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (latest && threeDaysAgo) {
      if (latest.avgPrice > threeDaysAgo.avgPrice + 0.5) trend = 'up';
      else if (latest.avgPrice < threeDaysAgo.avgPrice - 0.5) trend = 'down';
    }

    // Confidence
    let confidence: ConfidenceLevel = 'high';
    if (history.length < 5 || volatilityPct > 20) confidence = 'low';
    else if (volatilityPct > 12) confidence = 'medium';

    summaries.push({
      marketId: market.id,
      marketName: market.name,
      distanceKm: market.distanceKm,
      latestPrice: latest ? latest.avgPrice : crop.basePricePerKg,
      minPrice: latest ? latest.minPrice : crop.basePricePerKg * 0.9,
      maxPrice: latest ? latest.maxPrice : crop.basePricePerKg * 1.1,
      volatility: Math.round(volatilityPct * 10) / 10,
      trend,
      freshness: 'Today, 08:30 AM (Demo Mandi Feed)',
      confidence,
    });

    return market;
  });

  return { markets, summaries };
}

export function getCropHistoricalPrices(cropId: string, marketId: string): MarketPricePoint[] {
  const market = SAMPLE_MARKETS.find(m => m.id === marketId) || SAMPLE_MARKETS[0];
  return market.prices[cropId] || market.prices['other'] || [];
}
