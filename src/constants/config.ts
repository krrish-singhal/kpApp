export const COLORS = {
  primary: "#F97316",
  amber: "#FACC15",
  dark: "#111827",
  light: "#F8FAFC",
  border: "#E5E7EB",
  text: {
    primary: "#111827",
    secondary: "#6B7280",
  },
  success: "#10B981",
  error: "#EF4444",
  warning: "#FBBF24",
};

export const ZONES = {
  north: { name: "North", states: ["Delhi", "Punjab", "Haryana", "Uttar Pradesh", "Uttarakhand"] },
  east: { name: "East", states: ["West Bengal", "Bihar", "Jharkhand", "Odisha", "Assam"] },
  west: { name: "West", states: ["Maharashtra", "Gujarat", "Rajasthan", "Goa"] },
  south: { name: "South", states: ["Tamil Nadu", "Karnataka", "Telangana", "Kerala", "Andhra Pradesh"] },
};

export const SECTORS = [
  "IT",
  "Manufacturing",
  "Infrastructure",
  "Healthcare",
  "Renewable Energy",
  "Logistics",
  "Finance",
  "Agriculture",
  "Real Estate",
  "Education",
];

export const MEMBERSHIP_PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: 4999,
    duration: "1 Year",
    features: [
      "Access to 100 new projects daily",
      "Email support",
      "Basic filters",
      "Project export",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: 14999,
    duration: "1 Year",
    features: [
      "All Basic features",
      "Priority support",
      "Advanced filters",
      "API access",
      "Custom reports",
      "Saved searches",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 49999,
    duration: "1 Year",
    features: [
      "All Professional features",
      "Dedicated account manager",
      "Custom integrations",
      "Unlimited exports",
      "Training & onboarding",
      "White-label options",
    ],
  },
];

export const PAYMENT_METHODS = [
  { id: "upi", name: "UPI", icon: "Smartphone" },
  { id: "credit", name: "Credit Card", icon: "CreditCard" },
  { id: "debit", name: "Debit Card", icon: "CreditCard" },
  { id: "netbanking", name: "Net Banking", icon: "Landmark" },
];
