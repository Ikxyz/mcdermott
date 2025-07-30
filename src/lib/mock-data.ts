export interface InvestmentPlan {
  tier: number;
  range: string;
  duration: string;
  roi: string;
  minInvestment: number;
  maxInvestment: number;
  durationDays: number;
  roiPercentage: number;
}

export interface Investment {
  id: string;
  investorId: string;
  tier: number;
  amount: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'withdrawn';
  currentValue: number;
  roi: number;
  roiAmount: number;
  daysRemaining: number;
  progress: number;
}

export interface WithdrawalRequest {
  id: string;
  investorId: string;
  amount: number;
  requestDate: string;
  status: 'processing' | 'pending' | 'cant_withdraw' | 'completed';
  bankDetails?: string;
  walletAddress?: string;
  token?: string;
  adminToken?: string;
  reason?: string;
}

export interface Transaction {
  id: string;
  investorId: string;
  type: 'investment' | 'withdrawal' | 'roi_payout';
  amount: number;
  date: string;
  description: string;
  investmentId?: string;
  withdrawalId?: string;
}

export interface Investor {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  origin: string;
  address: string;
  joinDate: string;
  totalInvested: number;
  currentPortfolioValue: number;
  totalROI: number;
  activeInvestments: number;
  completedInvestments: number;
  status: 'active' | 'inactive';
}

export interface PerformanceData {
  month: string;
  portfolioValue: number;
  roi: number;
  newInvestments: number;
}

// Investment Plans Data
export const investmentPlans: InvestmentPlan[] = [
  { tier: 1, range: "$5K - $10K", duration: "30 Days", roi: "10%", minInvestment: 5000, maxInvestment: 10000, durationDays: 30, roiPercentage: 10 },
  { tier: 2, range: "$10K - $25K", duration: "60 Days", roi: "15%", minInvestment: 10000, maxInvestment: 25000, durationDays: 60, roiPercentage: 15 },
  { tier: 3, range: "$25K - $50K", duration: "90 Days", roi: "20%", minInvestment: 25000, maxInvestment: 50000, durationDays: 90, roiPercentage: 20 },
  { tier: 4, range: "$50K - $100K", duration: "150 Days", roi: "25%", minInvestment: 50000, maxInvestment: 100000, durationDays: 150, roiPercentage: 25 },
  { tier: 5, range: "$100K - $500K", duration: "210 Days", roi: "30%", minInvestment: 100000, maxInvestment: 500000, durationDays: 210, roiPercentage: 30 },
  { tier: 6, range: "$500K - $1M", duration: "300 Days", roi: "35%", minInvestment: 500000, maxInvestment: 1000000, durationDays: 300, roiPercentage: 35 },
  { tier: 7, range: "$1M - $5M", duration: "365 Days", roi: "40%", minInvestment: 1000000, maxInvestment: 5000000, durationDays: 365, roiPercentage: 40 },
  { tier: 8, range: "$5M - $10M", duration: "510 Days", roi: "45%", minInvestment: 5000000, maxInvestment: 10000000, durationDays: 510, roiPercentage: 45 },
];

// Mock Current Investor Data
export const currentInvestor: Investor = {
  id: "inv_001",
  fullName: "John McDermott",
  email: "john.mcdermott@email.com",
  phone: "+1 (555) 123-4567",
  origin: "New York, USA",
  address: "123 Investment Street, New York, NY 10001",
  joinDate: "2024-01-15",
  totalInvested: 275000,
  currentPortfolioValue: 312500,
  totalROI: 37500,
  activeInvestments: 3,
  completedInvestments: 2,
  status: "active"
};

// Mock Investor Investments
export const investorInvestments: Investment[] = [
  {
    id: "inv_001_001",
    investorId: "inv_001",
    tier: 3,
    amount: 50000,
    startDate: "2024-10-01",
    endDate: "2024-12-30",
    status: "active",
    currentValue: 58000,
    roi: 20,
    roiAmount: 10000,
    daysRemaining: 45,
    progress: 65
  },
  {
    id: "inv_001_002",
    investorId: "inv_001",
    tier: 5,
    amount: 150000,
    startDate: "2024-08-15",
    endDate: "2025-03-13",
    status: "active",
    currentValue: 180000,
    roi: 30,
    roiAmount: 45000,
    daysRemaining: 89,
    progress: 58
  },
  {
    id: "inv_001_003",
    investorId: "inv_001",
    tier: 2,
    amount: 25000,
    startDate: "2024-11-01",
    endDate: "2024-12-31",
    status: "active",
    currentValue: 26500,
    roi: 15,
    roiAmount: 3750,
    daysRemaining: 15,
    progress: 85
  },
  {
    id: "inv_001_004",
    investorId: "inv_001",
    tier: 4,
    amount: 75000,
    startDate: "2024-03-01",
    endDate: "2024-07-29",
    status: "completed",
    currentValue: 93750,
    roi: 25,
    roiAmount: 18750,
    daysRemaining: 0,
    progress: 100
  },
  {
    id: "inv_001_005",
    investorId: "inv_001",
    tier: 1,
    amount: 8000,
    startDate: "2024-01-15",
    endDate: "2024-02-14",
    status: "completed",
    currentValue: 8800,
    roi: 10,
    roiAmount: 800,
    daysRemaining: 0,
    progress: 100
  }
];

// Mock Withdrawal Requests
export const withdrawalRequests: WithdrawalRequest[] = [
  {
    id: "wd_001",
    investorId: "inv_001",
    amount: 25000,
    requestDate: "2024-12-01",
    status: "processing",
    bankDetails: "Chase Bank - Account: ****1234",
    token: "TOKEN123",
    adminToken: "ADMIN456"
  },
  {
    id: "wd_002",
    investorId: "inv_001",
    amount: 50000,
    requestDate: "2024-11-15",
    status: "completed",
    bankDetails: "Wells Fargo - Account: ****5678"
  },
  {
    id: "wd_003",
    investorId: "inv_001",
    amount: 15000,
    requestDate: "2024-10-20",
    status: "cant_withdraw",
    reason: "Investment period not completed",
    bankDetails: "Bank of America - Account: ****9012"
  }
];

// Mock Transaction History
export const transactions: Transaction[] = [
  {
    id: "tx_001",
    investorId: "inv_001",
    type: "investment",
    amount: 50000,
    date: "2024-10-01",
    description: "Investment in Tier 3 Plan",
    investmentId: "inv_001_001"
  },
  {
    id: "tx_002",
    investorId: "inv_001",
    type: "investment",
    amount: 150000,
    date: "2024-08-15",
    description: "Investment in Tier 5 Plan",
    investmentId: "inv_001_002"
  },
  {
    id: "tx_003",
    investorId: "inv_001",
    type: "withdrawal",
    amount: 50000,
    date: "2024-11-15",
    description: "Withdrawal Request Completed",
    withdrawalId: "wd_002"
  },
  {
    id: "tx_004",
    investorId: "inv_001",
    type: "roi_payout",
    amount: 18750,
    date: "2024-07-29",
    description: "ROI Payout - Tier 4 Completed",
    investmentId: "inv_001_004"
  },
  {
    id: "tx_005",
    investorId: "inv_001",
    type: "investment",
    amount: 25000,
    date: "2024-11-01",
    description: "Investment in Tier 2 Plan",
    investmentId: "inv_001_003"
  }
];

// Mock Performance Data
export const performanceData: PerformanceData[] = [
  { month: "Jan 2024", portfolioValue: 8000, roi: 800, newInvestments: 1 },
  { month: "Feb 2024", portfolioValue: 8800, roi: 800, newInvestments: 0 },
  { month: "Mar 2024", portfolioValue: 83800, roi: 800, newInvestments: 1 },
  { month: "Apr 2024", portfolioValue: 90000, roi: 6200, newInvestments: 0 },
  { month: "May 2024", portfolioValue: 95000, roi: 11200, newInvestments: 0 },
  { month: "Jun 2024", portfolioValue: 98000, roi: 15200, newInvestments: 0 },
  { month: "Jul 2024", portfolioValue: 102550, roi: 19550, newInvestments: 0 },
  { month: "Aug 2024", portfolioValue: 252550, roi: 19550, newInvestments: 1 },
  { month: "Sep 2024", portfolioValue: 270000, roi: 37050, newInvestments: 0 },
  { month: "Oct 2024", portfolioValue: 320000, roi: 45050, newInvestments: 1 },
  { month: "Nov 2024", portfolioValue: 346500, roi: 56550, newInvestments: 1 },
  { month: "Dec 2024", portfolioValue: 312500, roi: 37500, newInvestments: 0 }
];

// Utility functions
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const getInvestmentPlan = (tier: number): InvestmentPlan | undefined => {
  return investmentPlans.find(plan => plan.tier === tier);
};

export const getActiveInvestments = (): Investment[] => {
  return investorInvestments.filter(inv => inv.status === 'active');
};

export const getCompletedInvestments = (): Investment[] => {
  return investorInvestments.filter(inv => inv.status === 'completed');
};

export const getPendingWithdrawals = (): WithdrawalRequest[] => {
  return withdrawalRequests.filter(wd => wd.status === 'processing' || wd.status === 'pending');
};

export const getRecentTransactions = (limit: number = 10): Transaction[] => {
  return transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}; 