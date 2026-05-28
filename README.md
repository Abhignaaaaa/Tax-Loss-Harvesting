# KoinX Tax Loss Harvesting Dashboard

A high-fidelity, production-ready React + TypeScript + Tailwind CSS web application built for the **KoinX Frontend Internship Technical Assessment**. This dashboard simulates tax loss harvesting strategies for cryptocurrency portfolios, enabling users to offset capital gains tax liabilities by booking losses on underperforming assets.

---

## 🚀 Quick Start

### 1. Installation
Clone the repository, navigate to the project directory, and install dependencies:
```bash
npm install
```

### 2. Running in Development Mode
Launch the local Vite development server:
```bash
npm run dev
```
The application will run on [http://localhost:5173/](http://localhost:5173/).

### 3. Production Build
Verify that the project compiles cleanly and generates a production bundle:
```bash
npm run build
```

---

## ✨ Features Implemented

1. **Fintech-First Dark Modern UI**
   - Implemented a sleek, glassmorphic dark theme (`#080A10` background, `#111422` card surfaces) designed to match premium crypto exchanges.
   - Built custom hover lift transitions and dynamic shadows.
   - Custom styled scrolls for tables.

2. **Capital Gains Side-by-Side Analysis**
   - Displays **Pre-Harvesting** and **Post-Harvesting (Simulated)** gains in parallel cards.
   - Computes breakdowns for Short-Term Capital Gains (STCG) and Long-Term Capital Gains (LTCG) including:
     - Total Profits
     - Total Losses
     - Net Gain (`profits - losses`)
     - Realised Capital Gains (`Net STCG + Net LTCG`)

3. **Confetti-Powered Tax Savings Banner**
   - A royal blue highlighted alert banner displaying: *"You're going to save ₹X in net gains tax!"*.
   - Automatically hidden when savings are `₹0.00` (e.g. initial state or no selections).
   - Fires a vibrant particle confetti storm using `canvas-confetti` whenever selection actions increase the total tax savings.

4. **Interactive Holdings List**
   - **Checkboxes**: Direct row selections and a "Select All" header checkbox.
   - **Asset Column**: Displays coin logo, ticker symbol, and name.
   - **Amount to Sell**: Dynamically displays the holding quantity of selected rows alongside the specific loss realized.
   - **Search Box**: Instantly filter holdings by name or ticker.
   - **Filters**: Switch between "All Assets" and "Tax-Saving Opportunities" (filters for assets currently carrying a net loss).
   - **Sticky Headers**: Keeps headings visible on desktop scroll.
   - **Responsive Table**: Graceful horizontal scroll support for mobile devices.

5. **API Service Layer Simulation**
   - Simulates API network operations for holdings and capital gains with a `1000ms` promise latency.
   - Simulates transient server errors on every 5th request.
   - Includes a **Simulate Error** button on the dashboard to test error states and manual connection recovery (Retry).

6. **State Management & Persistence**
   - Leveraged **Zustand** for global reactive state management.
   - Persists selected holdings in `localStorage` so selections survive page reloads.

---

## 📐 Mathematical Logic and Assumptions

### 1. Initial / Pre-Harvesting State
- Net STCG = `STCG Profits (₹70,200.88) - STCG Losses (₹1,548.53)` = `₹68,652.35`
- Net LTCG = `LTCG Profits (₹5,020.00) - LTCG Losses (₹3,050.00)` = `₹1,970.00`
- Realised Capital Gains = `Net STCG + Net LTCG` = `₹70,622.35`

### 2. Selection & Harvesting Calculations
For every holding selected in the table, its gains/losses affect the simulated post-harvest metrics:
- **Positive Gain (`Gain > 0`)**: Sells at a profit. Added to simulated post-harvest **profits**.
- **Negative Gain (`Gain < 0`)**: Sells at a loss. Absolute value added to simulated post-harvest **losses**.

$$\text{Post-Harvest Net STCG} = (\text{Pre Profits} + \text{Selected STCG profits}) - (\text{Pre Losses} + |\text{Selected STCG losses}|)$$

$$\text{Post-Harvest Net LTCG} = (\text{Pre Profits} + \text{Selected LTCG profits}) - (\text{Pre Losses} + |\text{Selected LTCG losses}|)$$

$$\text{Post Realised Capital Gains} = \text{Post Net STCG} + \text{Post Net LTCG}$$

$$\text{Tax Savings} = \text{Pre Realised Gains} - \text{Post Realised Gains}$$

- The Tax Savings value represents the reduction in taxable realized capital gains. The banner is shown only if the savings are strictly positive (`Savings > 0`).

---

## 📁 Project Folder Structure

```text
src/
├── components/          # Reusable UI & Business components
│   ├── CapitalGains.tsx # Pre & Post harvesting side-by-side metrics
│   ├── Card.tsx         # Generic layout card
│   ├── HoldingsTable.tsx# Interactive assets list with search/filter
│   ├── Navbar.tsx       # Main header bar
│   ├── Skeleton.tsx     # Loader cards and row placeholders
│   ├── TaxSavings.tsx   # Dynamic savings callout banner
│   └── Toast.tsx        # Toast message notification floating panel
├── data/                # Static local data sources
│   ├── capitalGains.ts  # Pre-harvest gains data
│   └── holdings.ts      # Dummy crypto assets data
├── pages/               # Main layout page
│   └── Dashboard.tsx    # App main workspace
├── services/            # Simulation API services
│   └── api.ts           # Mock API fetches with latency and errors
├── store/               # State management
│   └── useHarvestStore.ts # Zustand global store
├── types/               # TS interface declarations
│   └── index.ts         # Central types file
├── utils/               # Formatter utility math functions
│   └── formatters.ts    # Currencies & calculations formatters
├── App.tsx              # Root container
├── index.css            # Custom CSS and Tailwind entries
└── main.tsx             # Script entrypoint
```

---

## 🛠️ Tech Stack Used

- **Framework**: React 19 + TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS v3
- **State Management**: Zustand
- **Icons**: Lucide React
- **Animations**: Tailwind Keyframes + Canvas Confetti
