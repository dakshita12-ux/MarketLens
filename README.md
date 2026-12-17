# MarketLens Advisor

> **“Make the right post-harvest decision.”**

MarketLens Advisor is a mobile-first, offline-capable web application designed for **smallholder farmers** and **extension workers** to make transparent, data-supported post-harvest decisions. Instead of showing raw market prices alone, it compares complete scenarios—**Sell Now**, **Store & Sell Later**, **Transport to Another Market**, or **Store & Transport**—to calculate expected net income, spoilage losses, risk, and data confidence.

---

## The Problem
Smallholder farmers frequently lose a significant share of their crop value between harvest and sale due to limited visibility into:
- Upcoming and cross-market mandi prices
- Daily storage costs and crop perishability/spoilage losses
- Transport expenses and transit bruising across distances
- The trade-off between higher theoretical revenue and downside risk

## Key Features
- **4-Step Harvest Decision Wizard:** Guided input flow for crop selection (Tomato, Potato, Onion, Wheat, Rice, or custom), quantity (`kg` / `quintal` / `ton`), crop condition, storage method/duration, nearby markets, and transport vehicle.
- **Scenario Simulation Engine:** Dynamically models four core post-harvest strategies with a transparent cost breakdown:
  $$\text{Expected Net Income} = (\text{Expected Price} \times \text{Expected Sellable Quantity}) - \text{Storage Cost} - \text{Transport Cost} - \text{Miscellaneous Costs}$$
- **Risk-Adjusted Recommendations:** Clearly distinguishes between the **Best Risk-Adjusted Option** and the **Highest Expected Income (Higher Risk)** option, providing plain-language explanations of the trade-offs (spoilage, transit damage, price volatility).
- **Interactive What-If Simulator:** Adjust storage days, destination mandis, and transport vehicles in real time with instant updates to net income, spoilage loss, risk, and confidence meters (includes quick presets: *Sell Now Here*, *Store 3 Days*, *Best Market*).
- **Farmer-First Accessibility:**
  - Full **English / हिंदी (Hindi)** language toggle
  - Built-in **Text-to-Speech** voice guidance using the Web Speech API (`SpeechSynthesis`)
  - Dual perspective toggle: **Farmer View** (simplified) and **Extension Worker View** (detailed diagnostics)
- **Offline-Friendly & Shareable:** Persists decision history locally via `localStorage` with a *Use Again* clone feature and generates **WhatsApp-ready** summary text.
- **One-Tap Demo Mode:** Instantly loads a pre-configured scenario (1,000 kg Tomatoes) for quick evaluation.

---

## Tech Stack
- **Frontend:** React, TypeScript, CSS (Responsive Mobile-First UI)
- **Voice & Accessibility:** Web Speech API (`SpeechSynthesis`)
- **Offline Persistence:** Browser `localStorage`
- **Architecture:** Modular component-based design with isolated `priceService`, `spoilageService`, `simulationService`, and `recommendationService` layers.

---

## Project Structure
```text
src/
├── components/     # UI components (Wizard, Simulator, Charts, VoiceButton, LanguageToggle)
├── services/       # Rule-based spoilage, pricing, simulation, and recommendation logic
├── data/           # Sample crops, mandis, historical prices, storage & transport rules
└── config/         # Configurable assumptions (spoilage %, storage & freight rates)
