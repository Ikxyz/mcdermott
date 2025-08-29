// Mock data store for McDermott Investment Platform
export interface InvestmentTier {
	tier: number;
	range: string;
	duration: string;
	durationDays: number;
	roi: string;
	minInvestment: number;
	maxInvestment: number;
	isActive: boolean;
}

export interface Investment {
	id: string;
	investorId: string;
	tier: number;
	amount: number;
	startDate: string;
	endDate: string;
	status: "active" | "completed" | "pending";
	currentROI: number;
	projectedReturn: number;
	actualReturn?: number;
}

export interface WithdrawalRequest {
	id: string;
	investorId: string;
	amount: number;
	requestDate: string;
	status: "processing" | "pending" | "cant_withdraw" | "completed";
	paymentMethod: "bank" | "crypto";
	bankDetails?: {
		accountName: string;
		accountNumber: string;
		bankName: string;
		routingNumber: string;
	};
	cryptoDetails?: {
		walletAddress: string;
		currency: string;
	};
	token?: string;
	processedDate?: string;
	reason?: string;
}

export interface Investor {
	id: string;
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	address: string;
	origin: string;
	joinDate: string;
	totalInvested: number;
	currentBalance: number;
	totalROI: number;
	status: "active" | "inactive";
}

export interface Worker {
	id: string;
	firstName: string;
	lastName: string;
	email: string;
	username: string;
	phone: string;
	origin: string;
	contractInfo: string;
	joinDate: string;
	status: "active" | "inactive";
}

export interface TransactionHistory {
	id: string;
	investorId: string;
	type: "investment" | "withdrawal" | "roi_payout";
	amount: number;
	date: string;
	description: string;
	status: "completed" | "pending" | "failed";
}

// Investment Tiers (from PRD)
export const investmentTiers: InvestmentTier[] = [
	{
		tier: 1,
		range: "$5K - $10K",
		duration: "30 Days",
		durationDays: 30,
		roi: "10%",
		minInvestment: 5000,
		maxInvestment: 10000,
		isActive: true,
	},
	{
		tier: 2,
		range: "$10K - $25K",
		duration: "60 Days",
		durationDays: 60,
		roi: "15%",
		minInvestment: 10000,
		maxInvestment: 25000,
		isActive: true,
	},
	{
		tier: 3,
		range: "$25K - $50K",
		duration: "90 Days",
		durationDays: 90,
		roi: "20%",
		minInvestment: 25000,
		maxInvestment: 50000,
		isActive: true,
	},
	{
		tier: 4,
		range: "$50K - $100K",
		duration: "150 Days",
		durationDays: 150,
		roi: "25%",
		minInvestment: 50000,
		maxInvestment: 100000,
		isActive: true,
	},
	{
		tier: 5,
		range: "$100K - $500K",
		duration: "210 Days",
		durationDays: 210,
		roi: "30%",
		minInvestment: 100000,
		maxInvestment: 500000,
		isActive: true,
	},
	{
		tier: 6,
		range: "$500K - $1M",
		duration: "300 Days",
		durationDays: 300,
		roi: "35%",
		minInvestment: 500000,
		maxInvestment: 1000000,
		isActive: false,
	},
	{
		tier: 7,
		range: "$1M - $5M",
		duration: "365 Days",
		durationDays: 365,
		roi: "40%",
		minInvestment: 1000000,
		maxInvestment: 5000000,
		isActive: true,
	},
	{
		tier: 8,
		range: "$5M - $10M",
		duration: "510 Days",
		durationDays: 510,
		roi: "45%",
		minInvestment: 5000000,
		maxInvestment: 10000000,
		isActive: false,
	},
];

// Mock current investor (would come from auth in real app)
export const currentInvestor: Investor = {
	id: "inv-001",
	firstName: "John",
	lastName: "Smith",
	email: "john.smith@email.com",
	phone: "+1 (555) 123-4567",
	address: "123 Main Street, New York, NY 10001",
	origin: "United States",
	joinDate: "2024-01-15",
	totalInvested: 285000,
	currentBalance: 342750,
	totalROI: 57750,
	status: "active",
};

// Mock investments for current investor
export const mockInvestments: Investment[] = [
	{
		id: "inv-001-001",
		investorId: "inv-001",
		tier: 3,
		amount: 35000,
		startDate: "2024-01-20",
		endDate: "2024-04-20",
		status: "completed",
		currentROI: 20,
		projectedReturn: 42000,
		actualReturn: 42000,
	},
	{
		id: "inv-001-002",
		investorId: "inv-001",
		tier: 5,
		amount: 150000,
		startDate: "2024-06-01",
		endDate: "2024-12-28",
		status: "active",
		currentROI: 18.5,
		projectedReturn: 195000,
	},
	{
		id: "inv-001-003",
		investorId: "inv-001",
		tier: 4,
		amount: 75000,
		startDate: "2024-09-15",
		endDate: "2025-02-12",
		status: "active",
		currentROI: 8.2,
		projectedReturn: 93750,
	},
	{
		id: "inv-001-004",
		investorId: "inv-001",
		tier: 2,
		amount: 25000,
		startDate: "2024-11-01",
		endDate: "2024-12-31",
		status: "active",
		currentROI: 5.8,
		projectedReturn: 28750,
	},
];

// Mock withdrawal requests
export const mockWithdrawals: WithdrawalRequest[] = [
	{
		id: "wd-001",
		investorId: "inv-001",
		amount: 42000,
		requestDate: "2024-04-25",
		status: "completed",
		paymentMethod: "bank",
		bankDetails: {
			accountName: "John Smith",
			accountNumber: "****1234",
			bankName: "Chase Bank",
			routingNumber: "021000021",
		},
		token: "MCT-789456",
		processedDate: "2024-04-28",
	},
	{
		id: "wd-002",
		investorId: "inv-001",
		amount: 15000,
		requestDate: "2024-11-15",
		status: "processing",
		paymentMethod: "crypto",
		cryptoDetails: {
			walletAddress: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
			currency: "BTC",
		},
	},
	{
		id: "wd-003",
		investorId: "inv-001",
		amount: 5000,
		requestDate: "2024-12-01",
		status: "pending",
		paymentMethod: "bank",
		bankDetails: {
			accountName: "John Smith",
			accountNumber: "****5678",
			bankName: "Bank of America",
			routingNumber: "026009593",
		},
	},
];

// Mock transaction history
export const mockTransactions: TransactionHistory[] = [
	{
		id: "tx-001",
		investorId: "inv-001",
		type: "investment",
		amount: 35000,
		date: "2024-01-20",
		description: "Investment in Tier 3 Plan",
		status: "completed",
	},
	{
		id: "tx-002",
		investorId: "inv-001",
		type: "roi_payout",
		amount: 7000,
		date: "2024-04-20",
		description: "ROI Payment - Tier 3 (20%)",
		status: "completed",
	},
	{
		id: "tx-003",
		investorId: "inv-001",
		type: "withdrawal",
		amount: 42000,
		date: "2024-04-28",
		description: "Withdrawal - Investment + ROI",
		status: "completed",
	},
	{
		id: "tx-004",
		investorId: "inv-001",
		type: "investment",
		amount: 150000,
		date: "2024-06-01",
		description: "Investment in Tier 5 Plan",
		status: "completed",
	},
	{
		id: "tx-005",
		investorId: "inv-001",
		type: "investment",
		amount: 75000,
		date: "2024-09-15",
		description: "Investment in Tier 4 Plan",
		status: "completed",
	},
	{
		id: "tx-006",
		investorId: "inv-001",
		type: "investment",
		amount: 25000,
		date: "2024-11-01",
		description: "Investment in Tier 2 Plan",
		status: "completed",
	},
	{
		id: "tx-007",
		investorId: "inv-001",
		type: "withdrawal",
		amount: 15000,
		date: "2024-11-15",
		description: "Partial Withdrawal Request",
		status: "pending",
	},
];

// Utility functions for calculations
export const calculateROI = (investment: Investment): number => {
	const daysPassed = Math.floor(
		(new Date().getTime() - new Date(investment.startDate).getTime()) / (1000 * 60 * 60 * 24),
	);
	const totalDays =
		investment.status === "completed"
			? investment.tier === 1
				? 30
				: investment.tier === 2
					? 60
					: investment.tier === 3
						? 90
						: investment.tier === 4
							? 150
							: investment.tier === 5
								? 210
								: investment.tier === 6
									? 300
									: investment.tier === 7
										? 365
										: 510
			: Math.floor(
					(new Date(investment.endDate).getTime() - new Date(investment.startDate).getTime()) /
						(1000 * 60 * 60 * 24),
				);

	const roiPercentage =
		investment.tier === 1
			? 10
			: investment.tier === 2
				? 15
				: investment.tier === 3
					? 20
					: investment.tier === 4
						? 25
						: investment.tier === 5
							? 30
							: investment.tier === 6
								? 35
								: investment.tier === 7
									? 40
									: 45;

	const progressPercentage = Math.min(daysPassed / totalDays, 1);
	return investment.amount * (roiPercentage / 100) * progressPercentage;
};

export const getInvestmentStatus = (investment: Investment): { color: string; label: string } => {
	switch (investment.status) {
		case "active":
			return { color: "bg-green-100 text-green-800", label: "Active" };
		case "completed":
			return { color: "bg-blue-100 text-blue-800", label: "Completed" };
		case "pending":
			return { color: "bg-yellow-100 text-yellow-800", label: "Pending" };
		default:
			return { color: "bg-gray-100 text-gray-800", label: "Unknown" };
	}
};

export const getWithdrawalStatus = (status: string): { color: string; label: string } => {
	switch (status) {
		case "processing":
			return { color: "bg-blue-100 text-blue-800", label: "Processing" };
		case "pending":
			return { color: "bg-yellow-100 text-yellow-800", label: "Pending" };
		case "cant_withdraw":
			return { color: "bg-red-100 text-red-800", label: "Can't Withdraw" };
		case "completed":
			return { color: "bg-green-100 text-green-800", label: "Completed" };
		default:
			return { color: "bg-gray-100 text-gray-800", label: "Unknown" };
	}
};

// Utility function to format currency
export const formatCurrency = (amount: number): string => {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
	}).format(amount);
};

// Utility function to format dates
export const formatDate = (date: string): string => {
	return new Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
	}).format(new Date(date));
};

// Get active investments for current investor
export const getActiveInvestments = () => {
	return mockInvestments.filter(
		(investment) => investment.investorId === currentInvestor.id && investment.status === "active",
	);
};

// Mock investors list for admin management
export const mockInvestors: Investor[] = [
	currentInvestor,
	{
		id: "inv-002",
		firstName: "Sarah",
		lastName: "Johnson",
		email: "sarah.johnson@email.com",
		phone: "+1 (555) 234-5678",
		address: "456 Oak Avenue, Los Angeles, CA 90210",
		origin: "United States",
		joinDate: "2024-02-10",
		totalInvested: 150000,
		currentBalance: 172500,
		totalROI: 22500,
		status: "active",
	},
	{
		id: "inv-003",
		firstName: "Michael",
		lastName: "Chen",
		email: "michael.chen@email.com",
		phone: "+1 (555) 345-6789",
		address: "789 Pine Street, San Francisco, CA 94102",
		origin: "United States",
		joinDate: "2024-03-05",
		totalInvested: 75000,
		currentBalance: 86250,
		totalROI: 11250,
		status: "active",
	},
	{
		id: "inv-004",
		firstName: "Emma",
		lastName: "Wilson",
		email: "emma.wilson@email.com",
		phone: "+1 (555) 456-7890",
		address: "321 Maple Road, Chicago, IL 60601",
		origin: "United States",
		joinDate: "2024-01-28",
		totalInvested: 500000,
		currentBalance: 650000,
		totalROI: 150000,
		status: "active",
	},
	{
		id: "inv-005",
		firstName: "David",
		lastName: "Brown",
		email: "david.brown@email.com",
		phone: "+1 (555) 567-8901",
		address: "654 Cedar Lane, Miami, FL 33101",
		origin: "United States",
		joinDate: "2024-04-12",
		totalInvested: 25000,
		currentBalance: 26250,
		totalROI: 1250,
		status: "inactive",
	},
];

// Mock workers list for admin management
export const mockWorkers: Worker[] = [
	{
		id: "wkr-001",
		firstName: "James",
		lastName: "Anderson",
		email: "james.anderson@mcdermott.com",
		username: "janderson",
		phone: "+1 (555) 678-9012",
		origin: "United States",
		contractInfo: "Offshore Platform Specialist",
		joinDate: "2023-08-15",
		status: "active",
	},
	{
		id: "wkr-002",
		firstName: "Maria",
		lastName: "Rodriguez",
		email: "maria.rodriguez@mcdermott.com",
		username: "mrodriguez",
		phone: "+1 (555) 789-0123",
		origin: "Mexico",
		contractInfo: "Pipeline Installation Engineer",
		joinDate: "2023-09-20",
		status: "active",
	},
	{
		id: "wkr-003",
		firstName: "Robert",
		lastName: "Taylor",
		email: "robert.taylor@mcdermott.com",
		username: "rtaylor",
		phone: "+1 (555) 890-1234",
		origin: "United Kingdom",
		contractInfo: "Safety Inspector",
		joinDate: "2023-10-10",
		status: "active",
	},
	{
		id: "wkr-004",
		firstName: "Lisa",
		lastName: "Kim",
		email: "lisa.kim@mcdermott.com",
		username: "lkim",
		phone: "+1 (555) 901-2345",
		origin: "South Korea",
		contractInfo: "Equipment Maintenance",
		joinDate: "2023-11-05",
		status: "inactive",
	},
];
