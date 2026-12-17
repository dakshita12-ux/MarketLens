export type Language = 'en' | 'hi';

export type UserRole = 'farmer' | 'extension_worker';

export interface UserProfile {
  role: UserRole;
  name: string;
  village: string;
  primaryCrop: string;
}

export type CropCondition = 'good' | 'average' | 'poor';

export type StorageType = 'none' | 'room' | 'warehouse' | 'cold_storage';

export type TransportType = 'tractor' | 'tempo' | 'truck' | 'no_vehicle';

export type CropUnit = 'kg' | 'quintal' | 'ton';

export interface CropInfo {
  id: string;
  name: string;
  hindiName: string;
  icon: string;
  category: 'vegetable' | 'cereal' | 'pulse' | 'oilseed' | 'other';
  perishability: 'high' | 'medium' | 'low';
  typicalShelfLifeDays: {
    none: number;
    room: number;
    warehouse: number;
    cold_storage: number;
  };
  basePricePerKg: number;
  unitWeightKg: number; // 1 kg = 1, 1 quintal = 100, 1 ton = 1000
}

export interface MarketPricePoint {
  date: string;
  minPrice: number;
  avgPrice: number;
  maxPrice: number;
  modalPrice: number;
}

export interface Market {
  id: string;
  name: string;
  hindiName: string;
  location: string;
  hindiLocation: string;
  distanceKm: number;
  isLocal: boolean;
  operatingHours: string;
  hindiOperatingHours: string;
  contactNumber: string;
  prices: Record<string, MarketPricePoint[]>; // cropId -> historical points
  currentCropPrice: {
    min: number;
    avg: number;
    max: number;
    trend: 'up' | 'down' | 'stable';
    freshness: string; // e.g. "Today, 08:30 AM"
  };
}

export interface HarvestInput {
  cropId: string;
  customCropName?: string;
  quantity: number;
  unit: CropUnit;
  condition: CropCondition;
  harvestDate: string;
  storageOption: StorageType;
  storageDays: number;
  selectedMarketIds: string[];
  transportOption: TransportType;
}

export type RiskLevel = 'low' | 'medium' | 'high';
export type ConfidenceLevel = 'high' | 'medium' | 'low';

export interface Scenario {
  id: string;
  scenarioType: 'sell_now' | 'store_local' | 'transport_now' | 'store_transport' | 'custom';
  title: string;
  hindiTitle: string;
  badge: string;
  hindiBadge: string;
  description: string;
  hindiDescription: string;
  marketId: string;
  marketName: string;
  distanceKm: number;
  storageDays: number;
  storageOption: StorageType;
  transportOption: TransportType;
  
  // Financial & quantitative metrics
  totalQuantityKg: number;
  spoilagePercentage: number;
  spoilageKg: number;
  sellableQuantityKg: number;
  expectedPricePerKg: number;
  grossRevenue: number;
  storageCost: number;
  transportCost: number;
  miscCost: number;
  totalCosts: number;
  expectedNetIncome: number;
  netProfitDeltaAgainstSellNow: number;

  // Risk & Confidence
  riskLevel: RiskLevel;
  riskScore: number; // 0 - 100
  riskReason: string;
  hindiRiskReason: string;
  
  confidenceLevel: ConfidenceLevel;
  confidenceScore: number; // 0 - 100
  confidenceReason: string;
  hindiConfidenceReason: string;
  
  isRecommended?: boolean;
  isHighestIncome?: boolean;
  recommendationType?: 'risk_adjusted' | 'highest_net_income';
  recommendationBadge?: string;
  hindiRecommendationBadge?: string;
  whyRecommended?: string;
  hindiWhyRecommended?: string;
  lowerIncomeExplanation?: string;
  hindiLowerIncomeExplanation?: string;
  highestIncomeScenarioTitle?: string;
  highestIncomeScenarioAmount?: number;
  highestIncomeScenarioHindiTitle?: string;
  actionPlan: {
    sellingWindow: string;
    hindiSellingWindow: string;
    logisticsTip: string;
    hindiLogisticsTip: string;
    storageTip: string;
    hindiStorageTip: string;
  };
}

export interface DecisionRecord {
  id: string;
  createdAt: string;
  input: HarvestInput;
  scenarios: Scenario[];
  recommendedScenarioId: string;
  notes?: string;
}
