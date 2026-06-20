const SCENARIOS = {
  healthy: {
    name: "Alex (Healthy)",
    plan: "Pro",
    monthlyAllotment: 2000,
    currentBalance: 1650,
    billingCycleStart: "2026-06-01",
    billingCycleEnd: "2026-06-30",
    dailyUsage: [120, 95, 110, 88, 102, 115, 98], // last 7 days, oldest first
  },
  warning: {
    name: "Maya (30% Remaining)",
    plan: "Pro",
    monthlyAllotment: 2000,
    currentBalance: 600,
    billingCycleStart: "2026-06-01",
    billingCycleEnd: "2026-06-30",
    dailyUsage: [180, 210, 195, 220, 205, 190, 215],
  },
  critical: {
    name: "Jordan (5% Remaining)",
    plan: "Starter",
    monthlyAllotment: 500,
    currentBalance: 25,
    billingCycleStart: "2026-06-10",
    billingCycleEnd: "2026-06-30",
    dailyUsage: [40, 38, 45, 42, 50, 44, 47],
  },
};
