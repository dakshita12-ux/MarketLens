import { HarvestInput, Scenario, RiskLevel, ConfidenceLevel } from '../types';
import { SAMPLE_CROPS } from '../data/crops';
import { SAMPLE_MARKETS } from '../data/markets';
import { calculateLossesAndCosts } from './spoilageService';
import { STORAGE_PRICE_PROJECTION_RATE } from '../config/assumptions';

export function normalizeQuantityToKg(quantity: number, unit: string): number {
  if (unit === 'quintal') return quantity * 100;
  if (unit === 'ton') return quantity * 1000;
  return quantity;
}

export function formatQuantityFromKg(kg: number, unit: string): string {
  if (unit === 'quintal') return `${(kg / 100).toFixed(1)} quintal`;
  if (unit === 'ton') return `${(kg / 1000).toFixed(2)} ton`;
  return `${Math.round(kg)} kg`;
}

export function calculateScenario({
  id,
  scenarioType,
  title,
  hindiTitle,
  badge,
  hindiBadge,
  description,
  hindiDescription,
  marketId,
  storageDays,
  storageOption,
  transportOption,
  input,
}: {
  id: string;
  scenarioType: 'sell_now' | 'store_local' | 'transport_now' | 'store_transport' | 'custom';
  title: string;
  hindiTitle: string;
  badge: string;
  hindiBadge: string;
  description: string;
  hindiDescription: string;
  marketId: string;
  storageDays: number;
  storageOption: HarvestInput['storageOption'];
  transportOption: HarvestInput['transportOption'];
  input: HarvestInput;
}): Scenario {
  const crop = SAMPLE_CROPS.find(c => c.id === input.cropId) || SAMPLE_CROPS[0];
  const market = SAMPLE_MARKETS.find(m => m.id === marketId) || SAMPLE_MARKETS[0];
  const totalKg = normalizeQuantityToKg(input.quantity, input.unit);

  // Retrieve base market price
  const history = market.prices[crop.id] || market.prices['other'] || [];
  const latestPricePoint = history[history.length - 1];
  const currentBasePrice = latestPricePoint ? latestPricePoint.avgPrice : crop.basePricePerKg;

  // Expected price: if stored, expect seasonal price gain or slight appreciation
  // However, poor condition caps appreciation potential
  const conditionAppreciationCap = input.condition === 'poor' ? 0.005 : input.condition === 'average' ? 0.015 : STORAGE_PRICE_PROJECTION_RATE;
  const priceAppreciation = storageDays > 0 ? Math.pow(1 + conditionAppreciationCap, storageDays) : 1;
  const expectedPricePerKg = Math.round(currentBasePrice * priceAppreciation * 10) / 10;

  // Calculate spoilage & costs
  const lossAndCost = calculateLossesAndCosts({
    cropId: crop.id,
    quantityKg: totalKg,
    condition: input.condition,
    storageType: storageOption,
    storageDays,
    transportType: transportOption,
    distanceKm: market.distanceKm,
  });

  const grossRevenue = Math.round(expectedPricePerKg * lossAndCost.sellableKg);
  const totalCosts = lossAndCost.totalCosts;
  const expectedNetIncome = Math.max(0, grossRevenue - totalCosts);

  // Spoilage loss in monetary terms (what was lost due to rot/transit)
  const spoilageLossCost = Math.round(lossAndCost.spoilageLossKg * expectedPricePerKg);

  // Risk Model calculation (combines price volatility, spoilage probability, transport distance, days)
  let riskScore = 15; // baseline low risk
  // Perishability & duration penalty
  if (crop.perishability === 'high') {
    riskScore += storageDays * 11;
    if (storageOption === 'none') riskScore += 20;
    else if (storageOption === 'cold_storage') riskScore -= Math.min(15, storageDays * 4);
  } else {
    riskScore += storageDays * 3;
  }
  // Distance penalty
  riskScore += Math.round(market.distanceKm * 0.4);
  // Condition penalty
  if (input.condition === 'poor') riskScore += 25;
  else if (input.condition === 'average') riskScore += 10;
  // Cap score
  riskScore = Math.min(95, Math.max(10, riskScore));

  let riskLevel: RiskLevel = 'low';
  let riskReason = 'Minimal spoilage and immediate cash realization.';
  let hindiRiskReason = 'न्यूनतम खराबी और तुरंत नकदी प्राप्ति।';

  if (riskScore >= 60) {
    riskLevel = 'high';
    riskReason = `High risk due to ${storageDays > 0 ? `${storageDays} days storage risk and ` : ''}longer transit (${market.distanceKm} km).`;
    hindiRiskReason = `अधिक जोखिम: ${storageDays > 0 ? `${storageDays} दिन भंडारण और ` : ''}लंबी दूरी (${market.distanceKm} किमी) में खराबी की आशंका।`;
  } else if (riskScore >= 35) {
    riskLevel = 'medium';
    riskReason = `Moderate risk balanced by market demand and manageable transit.`;
    hindiRiskReason = `मध्यम जोखिम: संतुलित बाजार मांग और सामान्य परिवहन।`;
  }

  // Confidence Model (depends on data freshness, historical depth, sample reliability)
  let confidenceScore = 82;
  if (history.length >= 14) confidenceScore += 6;
  if (market.isLocal) confidenceScore += 6;
  if (storageDays > 5) confidenceScore -= 12;
  if (input.condition === 'poor') confidenceScore -= 8;
  confidenceScore = Math.min(95, Math.max(50, confidenceScore));

  let confidenceLevel: ConfidenceLevel = 'high';
  let confidenceReason = 'Backed by recent 14-day mandi arrivals and stable regional rate patterns.';
  let hindiConfidenceReason = 'हालिया 14 दिनों के मंडी भाव और स्थिर क्षेत्रीय दरों पर आधारित।';

  if (confidenceScore < 65) {
    confidenceLevel = 'low';
    confidenceReason = 'Elevated price uncertainty over extended holding period in demo feed.';
    hindiConfidenceReason = 'लंबे भंडारण समय में भाव में उतार-चढ़ाव की संभावना।';
  } else if (confidenceScore < 78) {
    confidenceLevel = 'medium';
    confidenceReason = 'Reliable sample data with standard regional transportation estimates.';
    hindiConfidenceReason = 'विश्वसनीय नमूना डेटा और मानक क्षेत्रीय परिवहन दरें।';
  }

  // Action plan guidance
  let sellingWindow = 'Today or tomorrow early morning (before 10:00 AM).';
  let hindiSellingWindow = 'आज या कल सुबह 10:00 बजे से पहले।';
  if (storageDays >= 3) {
    sellingWindow = `Sell between Day ${storageDays} and Day ${storageDays + 1} for optimal rates.`;
    hindiSellingWindow = `दिन ${storageDays} से दिन ${storageDays + 1} के बीच बेचें।`;
  }

  let logisticsTip = `Book ${transportOption === 'truck' ? 'commercial truck' : 'local tempo/tractor'} for delivery to ${market.name}.`;
  let hindiLogisticsTip = `${market.name} के लिए वाहन की अग्रिम व्यवस्था करें।`;

  let storageTip = storageDays === 0
    ? 'No holding needed. Dispatch directly to market.'
    : storageOption === 'cold_storage'
    ? 'Ensure 4°C - 8°C temperature with clean plastic crates.'
    : 'Keep produce in a cool, well-ventilated, dry and shaded space.';
  let hindiStorageTip = storageDays === 0
    ? 'भंडारण की आवश्यकता नहीं है। सीधे मंडी ले जाएं।'
    : storageOption === 'cold_storage'
    ? '4°C - 8°C तापमान और साफ प्लास्टिक क्रेट का उपयोग करें।'
    : 'फसल को ठंडी, हवादार, सूखी और छायादार जगह पर रखें।';

  return {
    id,
    scenarioType,
    title,
    hindiTitle,
    badge,
    hindiBadge,
    description,
    hindiDescription,
    marketId,
    marketName: market.name,
    distanceKm: market.distanceKm,
    storageDays,
    storageOption,
    transportOption,
    totalQuantityKg: totalKg,
    spoilagePercentage: lossAndCost.totalLossRatePct,
    spoilageKg: lossAndCost.spoilageLossKg,
    sellableQuantityKg: lossAndCost.sellableKg,
    expectedPricePerKg,
    grossRevenue,
    storageCost: lossAndCost.storageCost,
    transportCost: lossAndCost.transportCost,
    miscCost: lossAndCost.miscCost,
    totalCosts,
    expectedNetIncome,
    netProfitDeltaAgainstSellNow: 0, // Calculated after baseline
    riskLevel,
    riskScore,
    riskReason,
    hindiRiskReason,
    confidenceLevel,
    confidenceScore,
    confidenceReason,
    hindiConfidenceReason,
    actionPlan: {
      sellingWindow,
      hindiSellingWindow,
      logisticsTip,
      hindiLogisticsTip,
      storageTip,
      hindiStorageTip,
    },
  };
}

export function generateAllScenarios(
  input: HarvestInput,
  recommendationMode: 'risk_adjusted' | 'highest_income' = 'risk_adjusted'
): {
  scenarios: Scenario[];
  recommendedScenario: Scenario;
} {
  const localMarket = SAMPLE_MARKETS.find(m => m.isLocal) || SAMPLE_MARKETS[0];
  const betterMarket = SAMPLE_MARKETS.find(m => !m.isLocal && m.id === 'market_b') || SAMPLE_MARKETS[1] || SAMPLE_MARKETS[0];
  const terminalMarket = SAMPLE_MARKETS.find(m => m.id === 'market_c') || SAMPLE_MARKETS[2] || betterMarket;

  // SCENARIO 1: Sell Now at local market
  const s1 = calculateScenario({
    id: 's1_sell_now',
    scenarioType: 'sell_now',
    title: 'Sell Now (Local Mandi)',
    hindiTitle: 'अभी बेचें (स्थानीय मंडी)',
    badge: '🏪 QUICK CASH',
    hindiBadge: '🏪 तुरंत नकदी',
    description: `Immediate sale at ${localMarket.name} (${localMarket.distanceKm} km). Minimal transit and zero storage loss.`,
    hindiDescription: `${localMarket.name} (${localMarket.distanceKm} किमी) में तत्काल बिक्री। कोई भंडारण खर्च नहीं।`,
    marketId: localMarket.id,
    storageDays: 0,
    storageOption: 'none',
    transportOption: input.transportOption === 'truck' ? 'tempo' : input.transportOption,
    input,
  });

  // SCENARIO 2: Store 3 days and sell at local market
  const s2 = calculateScenario({
    id: 's2_store_local',
    scenarioType: 'store_local',
    title: 'Store 3 Days (Local Mandi)',
    hindiTitle: '3 दिन रोकें (स्थानीय मंडी)',
    badge: '🧊 HOLD LOCAL',
    hindiBadge: '🧊 रोककर बेचें',
    description: `Hold crop for 3 days to capture expected price lift at ${localMarket.name}.`,
    hindiDescription: `स्थानीय मंडी में भाव बढ़ने की प्रतीक्षा में 3 दिन फसल सुरक्षित रखें।`,
    marketId: localMarket.id,
    storageDays: 3,
    storageOption: input.storageOption !== 'none' ? input.storageOption : 'room',
    transportOption: input.transportOption,
    input,
  });

  // SCENARIO 3: Transport to alternative market today (e.g. Market B)
  const s3 = calculateScenario({
    id: 's3_transport_now',
    scenarioType: 'transport_now',
    title: `Transport to ${betterMarket.name.split(' ')[0]} Today`,
    hindiTitle: `आज ही ${betterMarket.hindiName.split(' ')[0]} ले जाएं`,
    badge: '🚚 DISTANT MANDI',
    hindiBadge: '🚚 बड़ी मंडी',
    description: `Take advantage of higher rates at ${betterMarket.name} (${betterMarket.distanceKm} km) without storage waiting.`,
    hindiDescription: `${betterMarket.name} (${betterMarket.distanceKm} किमी) में ऊंचे भाव का लाभ लें।`,
    marketId: betterMarket.id,
    storageDays: 0,
    storageOption: 'none',
    transportOption: input.transportOption,
    input,
  });

  // SCENARIO 4: Store 3 days and then transport to alternative/terminal market
  const targetMarket = input.quantity >= 1000 ? terminalMarket : betterMarket;
  const s4 = calculateScenario({
    id: 's4_store_transport',
    scenarioType: 'store_transport',
    title: `Store 3 Days + ${targetMarket.name.split(' ')[0]}`,
    hindiTitle: `3 दिन रोकें + ${targetMarket.hindiName.split(' ')[0]}`,
    badge: '🧊🚚 MAXIMUM GAIN',
    hindiBadge: '🧊🚚 अधिकतम लाभ',
    description: `Store produce for 3 days and sell at ${targetMarket.name} for peak premium.`,
    hindiDescription: `3 दिन सुरक्षित रखकर प्रीमियम भाव के लिए ${targetMarket.name} ले जाएं।`,
    marketId: targetMarket.id,
    storageDays: 3,
    storageOption: input.storageOption !== 'none' ? input.storageOption : 'cold_storage',
    transportOption: input.transportOption,
    input,
  });

  const all = [s1, s2, s3, s4];

  // Calculate profit delta against Sell Now
  const baselineNet = s1.expectedNetIncome;
  all.forEach(sc => {
    sc.netProfitDeltaAgainstSellNow = sc.expectedNetIncome - baselineNet;
  });

  // Identify scenario with highest expected net income
  const highestIncomeScenario = all.reduce((max, sc) =>
    sc.expectedNetIncome > max.expectedNetIncome ? sc : max,
    all[0]
  );

  all.forEach(sc => {
    sc.isHighestIncome = sc.id === highestIncomeScenario.id;
  });

  let bestScenario: Scenario;

  if (recommendationMode === 'highest_income') {
    // Pure Highest Expected Net Income recommendation
    bestScenario = highestIncomeScenario;
    bestScenario.recommendationType = 'highest_net_income';
    bestScenario.recommendationBadge = 'HIGHEST EXPECTED NET INCOME';
    bestScenario.hindiRecommendationBadge = 'उच्चतम अपेक्षित शुद्ध आय विकल्प';
    bestScenario.whyRecommended =
      `Recommended based on highest projected take-home return. ${bestScenario.title} produces the maximum expected net income of ₹${bestScenario.expectedNetIncome.toLocaleString('en-IN')}.`;
    bestScenario.hindiWhyRecommended =
      `उच्चतम शुद्ध आय के आधार पर अनुशंसित। ${bestScenario.hindiTitle} से सर्वाधिक ₹${bestScenario.expectedNetIncome.toLocaleString('en-IN')} की शुद्ध आय अनुमानित है।`;
  } else {
    // Risk-Adjusted Recommendation (Standard agricultural economics model)
    // Penalizes high perishability, long transit distance, extended storage duration, and price volatility
    let bestScore = -Infinity;
    bestScenario = s1;

    all.forEach(sc => {
      let score = sc.expectedNetIncome;
      if (sc.riskLevel === 'high') {
        score *= 0.80; // 20% penalty for high risk (rot/transit bruising vulnerability)
      } else if (sc.riskLevel === 'medium') {
        score *= 0.94; // 6% penalty for moderate risk
      }
      // Confidence weighting
      score *= (sc.confidenceScore / 100);

      if (score > bestScore) {
        bestScore = score;
        bestScenario = sc;
      }
    });

    bestScenario.recommendationType = 'risk_adjusted';
    bestScenario.recommendationBadge = 'BEST RISK-ADJUSTED OPTION';
    bestScenario.hindiRecommendationBadge = 'सर्वोत्तम जोखिम-समायोजित विकल्प';
    bestScenario.highestIncomeScenarioTitle = highestIncomeScenario.title;
    bestScenario.highestIncomeScenarioHindiTitle = highestIncomeScenario.hindiTitle;
    bestScenario.highestIncomeScenarioAmount = highestIncomeScenario.expectedNetIncome;

    const incomeDiff = highestIncomeScenario.expectedNetIncome - bestScenario.expectedNetIncome;
    const isLowerIncomeSelected = bestScenario.id !== highestIncomeScenario.id && incomeDiff > 0;

    if (isLowerIncomeSelected) {
      const riskDiffText = highestIncomeScenario.riskLevel === 'high'
        ? 'high perishability, transit damage, and auction volatility'
        : 'elevated transit and storage uncertainty';
      const hindiRiskDiffText = highestIncomeScenario.riskLevel === 'high'
        ? 'फसल खराबी, पारगमन नुकसान और मंडी भाव में उतार-चढ़ाव का उच्च जोखिम'
        : 'अतिरिक्त परिवहन और भंडारण का संशय';

      const transitDetail = highestIncomeScenario.storageDays > 0
        ? `${highestIncomeScenario.storageDays} days storage and ${highestIncomeScenario.distanceKm} km transit`
        : `${highestIncomeScenario.distanceKm} km transit`;
      const hindiTransitDetail = highestIncomeScenario.storageDays > 0
        ? `${highestIncomeScenario.storageDays} दिन भंडारण और ${highestIncomeScenario.distanceKm} किमी परिवहन`
        : `${highestIncomeScenario.distanceKm} किमी परिवहन`;

      bestScenario.lowerIncomeExplanation =
        `Although ${highestIncomeScenario.title} shows a higher theoretical return of ₹${highestIncomeScenario.expectedNetIncome.toLocaleString('en-IN')} (+₹${incomeDiff.toLocaleString('en-IN')}), it involves ${transitDetail} with ${highestIncomeScenario.spoilagePercentage}% projected spoilage loss (~${highestIncomeScenario.spoilageKg} kg) and ${riskDiffText}. ${bestScenario.title} is selected as the Best Risk-Adjusted Option because it reliably secures ₹${bestScenario.expectedNetIncome.toLocaleString('en-IN')} with minimal spoilage (${bestScenario.spoilagePercentage}%), low risk, and immediate cash certainty.`;

      bestScenario.hindiLowerIncomeExplanation =
        `यद्यपि ${highestIncomeScenario.hindiTitle} में ₹${incomeDiff.toLocaleString('en-IN')} अधिक theoretical आय (₹${highestIncomeScenario.expectedNetIncome.toLocaleString('en-IN')}) दिखती है, परंतु इसमें ${hindiTransitDetail} के साथ ${highestIncomeScenario.spoilagePercentage}% संभावित फसल खराबी (~${highestIncomeScenario.spoilageKg} किलो) और ${hindiRiskDiffText} है। ${bestScenario.hindiTitle} को सर्वोत्तम जोखिम-समायोजित विकल्प के रूप में चुना गया है क्योंकि यह न्यूनतम खराबी (${bestScenario.spoilagePercentage}%), कम जोखिम और तुरंत सुरक्षित नकद प्राप्ति के साथ ₹${bestScenario.expectedNetIncome.toLocaleString('en-IN')} की वास्तविक आय सुनिश्चित करता है।`;

      bestScenario.whyRecommended = bestScenario.lowerIncomeExplanation;
      bestScenario.hindiWhyRecommended = bestScenario.hindiLowerIncomeExplanation;
    } else {
      // Best risk-adjusted is ALSO the highest expected income
      bestScenario.lowerIncomeExplanation = undefined;
      bestScenario.hindiLowerIncomeExplanation = undefined;

      bestScenario.whyRecommended =
        `${bestScenario.title} is selected as the Best Risk-Adjusted Option. It achieves the highest expected net income of ₹${bestScenario.expectedNetIncome.toLocaleString('en-IN')} among all 4 options while maintaining an optimal risk profile (${bestScenario.riskLevel.toUpperCase()} risk) and strong price confidence.`;

      bestScenario.hindiWhyRecommended =
        `${bestScenario.hindiTitle} को सर्वोत्तम जोखिम-समायोजित विकल्प के रूप में चुना गया है। यह सभी 4 विकल्पों में उच्चतम अनुमानित शुद्ध आय (₹${bestScenario.expectedNetIncome.toLocaleString('en-IN')}) भी देता है और सुरक्षित जोखिम स्तर बनाए रखता है।`;
    }
  }

  // Mark recommended flag across scenarios
  all.forEach(sc => {
    sc.isRecommended = sc.id === bestScenario.id;
  });

  return {
    scenarios: all,
    recommendedScenario: bestScenario,
  };
}
