import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Investment, Transaction, Notification, InvestmentPlan, InvestmentCategory } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

interface InvestmentState {
  categories: InvestmentCategory[];
  plans: InvestmentPlan[];
  userInvestments: Investment[];
  selectedCategory: string | null;
  selectedPlan: InvestmentPlan | null;
  setSelectedCategory: (categoryId: string | null) => void;
  setSelectedPlan: (plan: InvestmentPlan | null) => void;
  invest: (planId: string, amount: number) => Promise<boolean>;
  fetchInvestments: () => void;
}

interface TransactionState {
  transactions: Transaction[];
  deposit: (amount: number, method: string) => Promise<boolean>;
  withdraw: (amount: number, method: string, address: string) => Promise<boolean>;
  fetchTransactions: () => void;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}

interface UIState {
  isLoading: boolean;
  sidebarOpen: boolean;
  theme: 'dark' | 'light';
  setLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
  setTheme: (theme: 'dark' | 'light') => void;
}

// Mock data for categories
const mockCategories: InvestmentCategory[] = [
  {
    id: '1',
    name: 'Crypto Mining',
    slug: 'crypto-mining',
    description: 'Invest in state-of-the-art cryptocurrency mining operations with guaranteed returns.',
    image: '/category-crypto.jpg',
    icon: 'Bitcoin',
    planCount: 5,
    minReturn: 12,
    maxReturn: 25,
    color: '#F7931A'
  },
  {
    id: '2',
    name: 'Real Estate',
    slug: 'real-estate',
    description: 'Premium real estate investments in high-growth markets worldwide.',
    image: '/category-real-estate.jpg',
    icon: 'Building2',
    planCount: 8,
    minReturn: 10,
    maxReturn: 18,
    color: '#3B82F6'
  },
  {
    id: '3',
    name: 'NFT',
    slug: 'nft',
    description: 'Curated NFT collections and digital asset investment opportunities.',
    image: '/category-nft.jpg',
    icon: 'Image',
    planCount: 3,
    minReturn: 15,
    maxReturn: 35,
    color: '#8B5CF6'
  },
  {
    id: '4',
    name: 'Oil & Gas',
    slug: 'oil-gas',
    description: 'Strategic investments in energy sector with stable returns.',
    image: '/category-oil-gas.jpg',
    icon: 'Fuel',
    planCount: 4,
    minReturn: 14,
    maxReturn: 22,
    color: '#EF4444'
  },
  {
    id: '5',
    name: 'Agriculture',
    slug: 'agriculture',
    description: 'Sustainable farming and agricultural technology investments.',
    image: '/category-agriculture.jpg',
    icon: 'Wheat',
    planCount: 6,
    minReturn: 11,
    maxReturn: 19,
    color: '#22C55E'
  }
];

// Mock data for plans
const mockPlans: InvestmentPlan[] = [
  {
    id: '1',
    name: 'Crypto Starter',
    categoryId: '1',
    categoryName: 'Crypto Mining',
    description: 'Perfect for beginners looking to enter the crypto mining space.',
    minAmount: 500,
    maxAmount: 4999,
    returnRate: 12,
    duration: 30,
    durationUnit: 'days',
    riskLevel: 'low',
    features: ['Daily payouts', '24/7 monitoring', 'Instant withdrawal'],
    active: true
  },
  {
    id: '2',
    name: 'Crypto Pro',
    categoryId: '1',
    categoryName: 'Crypto Mining',
    description: 'Advanced mining infrastructure for serious investors.',
    minAmount: 5000,
    maxAmount: 24999,
    returnRate: 18,
    duration: 60,
    durationUnit: 'days',
    riskLevel: 'medium',
    features: ['Daily payouts', 'Priority support', 'Bonus rewards'],
    active: true
  },
  {
    id: '3',
    name: 'Real Estate Premium',
    categoryId: '2',
    categoryName: 'Real Estate',
    description: 'Invest in premium commercial and residential properties.',
    minAmount: 10000,
    maxAmount: 100000,
    returnRate: 15,
    duration: 12,
    durationUnit: 'months',
    riskLevel: 'low',
    features: ['Monthly dividends', 'Property appreciation', 'Tax benefits'],
    active: true
  },
  {
    id: '4',
    name: 'NFT Collection',
    categoryId: '3',
    categoryName: 'NFT',
    description: 'Curated collection of high-potential digital assets.',
    minAmount: 2500,
    maxAmount: 25000,
    returnRate: 25,
    duration: 90,
    durationUnit: 'days',
    riskLevel: 'high',
    features: ['Expert curation', 'Market analysis', 'Early access'],
    active: true
  },
  {
    id: '5',
    name: 'Oil & Gas Energy',
    categoryId: '4',
    categoryName: 'Oil & Gas',
    description: 'Strategic energy sector investments with stable returns.',
    minAmount: 5000,
    maxAmount: 50000,
    returnRate: 16,
    duration: 6,
    durationUnit: 'months',
    riskLevel: 'medium',
    features: ['Quarterly payouts', 'Hedged positions', 'Market insights'],
    active: true
  },
  {
    id: '6',
    name: 'Agriculture Fund',
    categoryId: '5',
    categoryName: 'Agriculture',
    description: 'Sustainable farming and agri-tech investments.',
    minAmount: 2000,
    maxAmount: 20000,
    returnRate: 14,
    duration: 12,
    durationUnit: 'months',
    riskLevel: 'low',
    features: ['Seasonal returns', 'Sustainable practices', 'Food security'],
    active: true
  }
];

// Auth Store
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isAdmin: false,

      login: async (email: string, password: string) => {
        // Mock login
        if (email === 'admin@investhub.com' && password === 'admin123') {
          set({
            user: {
              id: '1',
              email: 'admin@investhub.com',
              name: 'Admin User',
              role: 'admin',
              balance: 100000,
              totalInvested: 50000,
              totalReturns: 15000,
              createdAt: '2024-01-01',
              kycStatus: 'verified'
            },
            isAuthenticated: true,
            isAdmin: true
          });
          return true;
        }
        
        if (email && password) {
          set({
            user: {
              id: '2',
              email,
              name: 'John Investor',
              role: 'user',
              balance: 5000,
              totalInvested: 10000,
              totalReturns: 2500,
              createdAt: '2024-03-01',
              kycStatus: 'verified'
            },
            isAuthenticated: true,
            isAdmin: false
          });
          return true;
        }
        return false;
      },

      register: async (name: string, email: string, password: string) => {
        if (name && email && password) {
          set({
            user: {
              id: Date.now().toString(),
              email,
              name,
              role: 'user',
              balance: 0,
              totalInvested: 0,
              totalReturns: 0,
              createdAt: new Date().toISOString(),
              kycStatus: 'pending'
            },
            isAuthenticated: true,
            isAdmin: false
          });
          return true;
        }
        return false;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, isAdmin: false });
      },

      updateUser: (userData: Partial<User>) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, ...userData } });
        }
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);

// Investment Store
export const useInvestmentStore = create<InvestmentState>()((set, get) => ({
  categories: mockCategories,
  plans: mockPlans,
  userInvestments: [],
  selectedCategory: null,
  selectedPlan: null,

  setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),
  setSelectedPlan: (plan) => set({ selectedPlan: plan }),

  invest: async (planId: string, amount: number) => {
    const plan = get().plans.find(p => p.id === planId);
    if (!plan) return false;

    const newInvestment: Investment = {
      id: Date.now().toString(),
      userId: '2',
      planId,
      planName: plan.name,
      categoryName: plan.categoryName,
      amount,
      returnRate: plan.returnRate,
      duration: plan.duration,
      durationUnit: plan.durationUnit,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + plan.duration * 24 * 60 * 60 * 1000).toISOString(),
      status: 'active',
      totalReturns: 0,
      lastReturnDate: new Date().toISOString()
    };

    set(state => ({
      userInvestments: [...state.userInvestments, newInvestment]
    }));

    return true;
  },

  fetchInvestments: () => {
    // Mock fetch
    set({
      userInvestments: [
        {
          id: '1',
          userId: '2',
          planId: '1',
          planName: 'Crypto Starter',
          categoryName: 'Crypto Mining',
          amount: 1000,
          returnRate: 12,
          duration: 30,
          durationUnit: 'days',
          startDate: '2024-03-01',
          endDate: '2024-03-31',
          status: 'active',
          totalReturns: 120,
          lastReturnDate: '2024-03-15'
        }
      ]
    });
  }
}));

// Transaction Store
export const useTransactionStore = create<TransactionState>()((set) => ({
  transactions: [],

  deposit: async (amount: number, method: string) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      userId: '2',
      type: 'deposit',
      amount,
      status: 'pending',
      description: `Deposit via ${method}`,
      createdAt: new Date().toISOString(),
      method
    };

    set(state => ({
      transactions: [newTransaction, ...state.transactions]
    }));

    return true;
  },

  withdraw: async (amount: number, method: string, address: string) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      userId: '2',
      type: 'withdrawal',
      amount,
      status: 'pending',
      description: `Withdrawal to ${address}`,
      createdAt: new Date().toISOString(),
      method
    };

    set(state => ({
      transactions: [newTransaction, ...state.transactions]
    }));

    return true;
  },

  fetchTransactions: () => {
    set({
      transactions: [
        {
          id: '1',
          userId: '2',
          type: 'deposit',
          amount: 5000,
          status: 'completed',
          description: 'Deposit via Bank Transfer',
          createdAt: '2024-03-01T10:00:00Z',
          processedAt: '2024-03-01T12:00:00Z',
          method: 'Bank Transfer'
        },
        {
          id: '2',
          userId: '2',
          type: 'investment',
          amount: 1000,
          status: 'completed',
          description: 'Investment in Crypto Starter Plan',
          createdAt: '2024-03-02T14:00:00Z'
        },
        {
          id: '3',
          userId: '2',
          type: 'return',
          amount: 120,
          status: 'completed',
          description: 'Daily return from Crypto Starter',
          createdAt: '2024-03-15T00:00:00Z'
        }
      ]
    });
  }
}));

// Notification Store
export const useNotificationStore = create<NotificationState>()((set) => ({
  notifications: [],
  unreadCount: 0,

  addNotification: (notification) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };

    set(state => ({
      notifications: [newNotification, ...state.notifications],
      unreadCount: state.unreadCount + 1
    }));
  },

  markAsRead: (notificationId) => {
    set(state => ({
      notifications: state.notifications.map(n =>
        n.id === notificationId ? { ...n, read: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1)
    }));
  },

  markAllAsRead: () => {
    set(state => ({
      notifications: state.notifications.map(n => ({ ...n, read: true })),
      unreadCount: 0
    }));
  },

  clearNotifications: () => {
    set({ notifications: [], unreadCount: 0 });
  }
}));

// UI Store
export const useUIStore = create<UIState>()((set) => ({
  isLoading: false,
  sidebarOpen: false,
  theme: 'dark',

  setLoading: (loading) => set({ isLoading: loading }),
  toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme })
}));
