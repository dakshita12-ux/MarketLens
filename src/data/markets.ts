import { Market, MarketPricePoint } from '../types';

function generatePriceHistory(base: number, volatility: number, trendMultiplier = 1.03): MarketPricePoint[] {
  const points: MarketPricePoint[] = [];
  const today = new Date();
  
  for (let i = 14; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    
    // Wave pattern with mild upward or downward drift
    const wave = Math.sin(i * 0.7) * volatility;
    const progress = (14 - i) / 14;
    const center = base * (1 + (trendMultiplier - 1) * progress) + wave;
    const minP = Math.round(center * 0.9);
    const avgP = Math.round(center);
    const maxP = Math.round(center * 1.12);
    
    points.push({
      date: dateStr,
      minPrice: Math.max(5, minP),
      avgPrice: Math.max(6, avgP),
      maxPrice: Math.max(7, maxP),
      modalPrice: Math.max(6, avgP),
    });
  }
  return points;
}

export const SAMPLE_MARKETS: Market[] = [
  {
    id: 'market_a',
    name: 'Rampur Local Mandi (Market A)',
    hindiName: 'रामपुर स्थानीय मंडी (मार्केट A)',
    location: 'Rampur Sub-district (8 km)',
    hindiLocation: 'रामपुर तहसील (8 किमी)',
    distanceKm: 8,
    isLocal: true,
    operatingHours: '06:30 AM – 01:30 PM',
    hindiOperatingHours: 'सुबह 06:30 से दोपहर 01:30',
    contactNumber: '+91 94120 11022',
    prices: {
      tomato: generatePriceHistory(24, 1.8, 1.01),
      potato: generatePriceHistory(18, 0.5, 1.00),
      onion: generatePriceHistory(27, 1.2, 1.02),
      wheat: generatePriceHistory(22.5, 0.4, 1.01),
      rice: generatePriceHistory(21.5, 0.4, 1.00),
      green_chilli: generatePriceHistory(42, 2.5, 1.02),
      cauliflower: generatePriceHistory(24, 1.5, 1.01),
      mustard: generatePriceHistory(51, 1.0, 1.02),
      other: generatePriceHistory(25, 1.0, 1.00),
    },
    currentCropPrice: {
      min: 22,
      avg: 24,
      max: 26,
      trend: 'stable',
      freshness: 'Today, 07:15 AM (Demo feed)',
    }
  },
  {
    id: 'market_b',
    name: 'Bareilly APMC District Market (Market B)',
    hindiName: 'बरेली एपीएमसी जिला मंडी (मार्केट B)',
    location: 'Bareilly District Hub (35 km)',
    hindiLocation: 'बरेली जिला केंद्र (35 किमी)',
    distanceKm: 35,
    isLocal: false,
    operatingHours: '07:00 AM – 02:30 PM',
    hindiOperatingHours: 'सुबह 07:00 से दोपहर 02:30',
    contactNumber: '+91 94588 33901',
    prices: {
      tomato: generatePriceHistory(29, 2.2, 1.06), // ₹29/kg avg vs ₹24/kg local
      potato: generatePriceHistory(20.5, 0.8, 1.02),
      onion: generatePriceHistory(31.5, 1.5, 1.04),
      wheat: generatePriceHistory(23.8, 0.5, 1.01),
      rice: generatePriceHistory(23.0, 0.5, 1.02),
      green_chilli: generatePriceHistory(50, 3.0, 1.05),
      cauliflower: generatePriceHistory(30, 2.0, 1.04),
      mustard: generatePriceHistory(53.5, 1.2, 1.01),
      other: generatePriceHistory(29, 1.5, 1.03),
    },
    currentCropPrice: {
      min: 27,
      avg: 29,
      max: 32,
      trend: 'up',
      freshness: 'Today, 08:00 AM (Demo feed)',
    }
  },
  {
    id: 'market_c',
    name: 'Moradabad Regional Terminal (Market C)',
    hindiName: 'मुरादाबाद रीजनल टर्मिनल (मार्केट C)',
    location: 'Moradabad Highway Junction (62 km)',
    hindiLocation: 'मुरादाबाद हाईवे जंक्शन (62 किमी)',
    distanceKm: 62,
    isLocal: false,
    operatingHours: '05:30 AM – 03:30 PM',
    hindiOperatingHours: 'सुबह 05:30 से दोपहर 03:30',
    contactNumber: '+91 98370 77441',
    prices: {
      tomato: generatePriceHistory(32, 2.5, 1.08), // ₹32/kg avg but 62km transport
      potato: generatePriceHistory(22.0, 0.9, 1.03),
      onion: generatePriceHistory(33.0, 1.8, 1.05),
      wheat: generatePriceHistory(24.2, 0.6, 1.02),
      rice: generatePriceHistory(23.8, 0.6, 1.02),
      green_chilli: generatePriceHistory(56, 3.5, 1.08),
      cauliflower: generatePriceHistory(33, 2.5, 1.05),
      mustard: generatePriceHistory(55.0, 1.5, 1.02),
      other: generatePriceHistory(32, 1.8, 1.04),
    },
    currentCropPrice: {
      min: 29,
      avg: 32,
      max: 35,
      trend: 'up',
      freshness: 'Today, 06:45 AM (Demo feed)',
    }
  }
];
