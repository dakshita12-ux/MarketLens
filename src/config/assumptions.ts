import { CropCondition, StorageType, TransportType } from '../types';

/**
 * Spoilage & Cost Model Assumptions
 * All parameters can be tuned or calibrated for specific agro-climatic zones.
 */

// Daily spoilage rate (%) based on storage method and crop perishability
export const DAILY_SPOILAGE_RATES: Record<string, Record<StorageType, number>> = {
  // Highly perishable produce (Tomatoes, Chilli, Cauliflower)
  high_perishable: {
    none: 0.10,         // 10% loss per day without storage
    room: 0.05,         // 5% loss per day in ventilated home room
    warehouse: 0.035,   // 3.5% loss per day in standard dry warehouse
    cold_storage: 0.012 // 1.2% loss per day in controlled cold chain
  },
  // Medium perishable produce (Onion, Garlic)
  medium_perishable: {
    none: 0.04,         // 4% loss per day
    room: 0.02,         // 2% loss per day
    warehouse: 0.012,   // 1.2% loss per day
    cold_storage: 0.005 // 0.5% loss per day
  },
  // Low perishable produce / Grains (Potato, Wheat, Rice, Mustard)
  low_perishable: {
    none: 0.015,        // 1.5% loss per day
    room: 0.006,        // 0.6% loss per day
    warehouse: 0.002,   // 0.2% loss per day
    cold_storage: 0.001 // 0.1% loss per day
  }
};

// Crop condition multiplier on spoilage
export const CONDITION_MULTIPLIERS: Record<CropCondition, number> = {
  good: 1.0,     // Baseline spoilage
  average: 1.35, // 35% more vulnerability to spoilage
  poor: 1.85,    // 85% more vulnerability to spoilage
};

// Transport loss percentage during transit
export const TRANSPORT_LOSS_RATES: Record<TransportType, number> = {
  tractor: 0.025,   // 2.5% physical transit bruising/loss
  tempo: 0.018,     // 1.8%
  truck: 0.012,     // 1.2% smoother suspension & covered tarp
  no_vehicle: 0.020 // 2.0% default hired transport
};

// Storage cost per kg per day (INR)
export const STORAGE_COSTS_PER_KG_DAY: Record<StorageType, number> = {
  none: 0,           // Free (stored under tree/field)
  room: 0.04,        // Minor electricity/room maintenance (~₹4 per quintal per day)
  warehouse: 0.15,   // Standard mandi warehouse fee (~₹15 per quintal per day)
  cold_storage: 0.45 // Commercial cold store (~₹45 per quintal per day with chilling)
};

// Transport rates (INR)
export interface TransportCostConfig {
  baseFee: number;
  perKmFee: number;
  capacityKg: number;
  name: string;
  hindiName: string;
  icon: string;
}

export const TRANSPORT_CONFIGS: Record<TransportType, TransportCostConfig> = {
  tractor: {
    baseFee: 350,
    perKmFee: 20,
    capacityKg: 2500,
    name: 'Tractor Trolley',
    hindiName: 'ट्रैक्टर ट्रॉली',
    icon: '🚜'
  },
  tempo: {
    baseFee: 500,
    perKmFee: 25,
    capacityKg: 1500,
    name: 'Tempo / Mini Truck',
    hindiName: 'छोटा हाथी / टेम्पो',
    icon: '🚚'
  },
  truck: {
    baseFee: 950,
    perKmFee: 32,
    capacityKg: 8000,
    name: 'Commercial Truck',
    hindiName: 'बड़ा ट्रक',
    icon: '🚛'
  },
  no_vehicle: {
    baseFee: 200,
    perKmFee: 28, // Shared hired freight fee
    capacityKg: 2000,
    name: 'No Vehicle (Hire Shared)',
    hindiName: 'किराये की गाड़ी / भाड़ा',
    icon: '🤝'
  }
};

// Loading / unloading & Mandi cess (INR per kg)
export const MISC_COST_PER_KG = 0.20;

// Price trend projections per day when storing (anticipation multiplier)
export const STORAGE_PRICE_PROJECTION_RATE = 0.022; // ~2.2% expected appreciation per day in lean season
