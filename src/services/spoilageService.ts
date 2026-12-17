import { CropCondition, StorageType, TransportType } from '../types';
import { SAMPLE_CROPS } from '../data/crops';
import {
  DAILY_SPOILAGE_RATES,
  CONDITION_MULTIPLIERS,
  TRANSPORT_LOSS_RATES,
  STORAGE_COSTS_PER_KG_DAY,
  TRANSPORT_CONFIGS,
  MISC_COST_PER_KG,
} from '../config/assumptions';

export interface SpoilageCalculationResult {
  totalHarvestKg: number;
  storageDays: number;
  storageLossRatePct: number;
  transportLossRatePct: number;
  totalLossRatePct: number;
  spoilageLossKg: number;
  sellableKg: number;
  storageCost: number;
  transportCost: number;
  miscCost: number;
  totalCosts: number;
}

export function calculateLossesAndCosts({
  cropId,
  quantityKg,
  condition,
  storageType,
  storageDays,
  transportType,
  distanceKm,
}: {
  cropId: string;
  quantityKg: number;
  condition: CropCondition;
  storageType: StorageType;
  storageDays: number;
  transportType: TransportType;
  distanceKm: number;
}): SpoilageCalculationResult {
  const crop = SAMPLE_CROPS.find(c => c.id === cropId) || SAMPLE_CROPS[0];
  const perishabilityCategory =
    crop.perishability === 'high'
      ? 'high_perishable'
      : crop.perishability === 'medium'
      ? 'medium_perishable'
      : 'low_perishable';

  // Base daily rate for this storage method
  const baseDailyRate = DAILY_SPOILAGE_RATES[perishabilityCategory][storageType] || 0.05;
  const conditionFactor = CONDITION_MULTIPLIERS[condition] || 1.0;
  
  // Storage spoilage compounding over days
  // Loss = 1 - (1 - daily_rate * condition)^days
  const effectiveDailyRate = Math.min(0.35, baseDailyRate * conditionFactor);
  const storageLossFraction = storageDays > 0 ? 1 - Math.pow(1 - effectiveDailyRate, storageDays) : 0;

  // Transport physical loss
  const transportLossRate = TRANSPORT_LOSS_RATES[transportType] || 0.02;
  
  // Total spoilage fraction (cumulative)
  const totalLossFraction = Math.min(0.85, storageLossFraction + (1 - storageLossFraction) * transportLossRate);
  const spoilageLossKg = Math.round(quantityKg * totalLossFraction * 10) / 10;
  const sellableKg = Math.max(0, Math.round((quantityKg - spoilageLossKg) * 10) / 10);

  // Storage cost
  const dailyStorageRatePerKg = STORAGE_COSTS_PER_KG_DAY[storageType] || 0;
  const storageCost = Math.round(quantityKg * dailyStorageRatePerKg * storageDays);

  // Transport cost
  const transportConfig = TRANSPORT_CONFIGS[transportType] || TRANSPORT_CONFIGS.tempo;
  // Calculate number of vehicle trips needed if quantity exceeds vehicle capacity
  const trips = Math.max(1, Math.ceil(quantityKg / transportConfig.capacityKg));
  const transportCost = Math.round((transportConfig.baseFee + transportConfig.perKmFee * distanceKm) * trips);

  // Miscellaneous mandi cost (handling, weighing, cess)
  const miscCost = Math.round(sellableKg * MISC_COST_PER_KG);
  const totalCosts = storageCost + transportCost + miscCost;

  return {
    totalHarvestKg: quantityKg,
    storageDays,
    storageLossRatePct: Math.round(storageLossFraction * 1000) / 10,
    transportLossRatePct: Math.round(transportLossRate * 1000) / 10,
    totalLossRatePct: Math.round(totalLossFraction * 1000) / 10,
    spoilageLossKg,
    sellableKg,
    storageCost,
    transportCost,
    miscCost,
    totalCosts,
  };
}
