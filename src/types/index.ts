export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  balance: number;
  totalInvested: number;
  totalReturns: number;
  createdAt: string;
  avatar?: string;
  phone?: string;
  country?: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
}

export interface InvestmentCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  planCount: number;
  minReturn: number;
  maxReturn: number;
  color: string;
}

export interface InvestmentPlan {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  description: string;
  minAmount: number;
  maxAmount: number;
  returnRate: number;
  duration: number;
  durationUnit: 'days' | 'months' | 'years';
  riskLevel: 'low' | 'medium' | 'high';
  features: string[];
  image?: string;
  active: boolean;
}

export interface Investment {
  id: string;
  userId: string;
  planId: string;
  planName: string;
  categoryName: string;
  amount: number;
  returnRate: number;
  duration: number;
  durationUnit: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'cancelled';
  totalReturns: number;
  lastReturnDate: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'investment' | 'return' | 'bonus';
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  description: string;
  createdAt: string;
  processedAt?: string;
  method?: string;
  reference?: string;
}

export interface WithdrawalRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: string;
  address: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  processedAt?: string;
  processedBy?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  authorAvatar: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readTime: number;
  featured: boolean;
}

export interface Stats {
  totalInvestors: number;
  totalInvested: number;
  totalProjects: number;
  satisfactionRate: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  maintenanceMode: boolean;
  registrationEnabled: boolean;
  depositEnabled: boolean;
  withdrawalEnabled: boolean;
  minDeposit: number;
  minWithdrawal: number;
  supportEmail: string;
  supportPhone: string;
}
