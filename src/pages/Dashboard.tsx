import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Wallet, 
  PiggyBank, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  Bell,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthStore, useInvestmentStore, useTransactionStore } from '@/store';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const chartData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 4500 },
  { name: 'Mar', value: 5200 },
  { name: 'Apr', value: 5800 },
  { name: 'May', value: 6500 },
  { name: 'Jun', value: 7200 },
];

const portfolioData = [
  { name: 'Crypto', value: 35, color: '#F7931A' },
  { name: 'Real Estate', value: 30, color: '#3B82F6' },
  { name: 'NFT', value: 15, color: '#8B5CF6' },
  { name: 'Oil & Gas', value: 12, color: '#EF4444' },
  { name: 'Agriculture', value: 8, color: '#22C55E' },
];

export default function Dashboard() {
  const { user } = useAuthStore();
  const { userInvestments, fetchInvestments } = useInvestmentStore();
  const { transactions, fetchTransactions } = useTransactionStore();
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchInvestments();
    fetchTransactions();
  }, [fetchInvestments, fetchTransactions]);

  const stats = [
    {
      title: 'Total Balance',
      value: `$${user?.balance.toLocaleString() || '0'}`,
      change: '+12.5%',
      icon: Wallet,
      color: '#FF9F0D'
    },
    {
      title: 'Total Invested',
      value: `$${user?.totalInvested.toLocaleString() || '0'}`,
      change: '+8.2%',
      icon: PiggyBank,
      color: '#3B82F6'
    },
    {
      title: 'Total Returns',
      value: `$${user?.totalReturns.toLocaleString() || '0'}`,
      change: '+15.3%',
      icon: TrendingUp,
      color: '#22C55E'
    },
    {
      title: 'Active Investments',
      value: userInvestments.length.toString(),
      change: '+2',
      icon: Clock,
      color: '#8B5CF6'
    }
  ];

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="min-h-screen bg-[#151515]">
      {/* Top Navigation */}
      <header className="glass-effect border-b border-[#3D3D3D]">
        <div className="section-padding py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#151515]" />
              </div>
              <span className="text-lg font-semibold text-white">
                Invest<span className="text-[#FF9F0D]">Hub</span>
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-[#959595] hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#FF9F0D] rounded-full" />
              </button>
              <Link to="/profile" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center">
                  <User className="w-4 h-4 text-[#151515]" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="section-padding py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl text-white mb-2">
            Welcome back, <span className="gold-text">{user?.name.split(' ')[0]}</span>
          </h1>
          <p className="text-[#959595]">
            Here's an overview of your investment portfolio
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-[#1a1a1a] border-[#3D3D3D]">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[#959595] text-sm mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <ArrowUpRight className="w-4 h-4 text-[#22C55E]" />
                      <span className="text-[#22C55E] text-sm">{stat.change}</span>
                      <span className="text-[#959595] text-sm">this month</span>
                    </div>
                  </div>
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}15` }}
                  >
                    <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-[#1a1a1a] border border-[#3D3D3D]">
            <TabsTrigger value="overview" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
              Overview
            </TabsTrigger>
            <TabsTrigger value="investments" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
              My Investments
            </TabsTrigger>
            <TabsTrigger value="transactions" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
              Transactions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Portfolio Chart */}
              <Card className="lg:col-span-2 bg-[#1a1a1a] border-[#3D3D3D]">
                <CardHeader>
                  <CardTitle className="text-white">Portfolio Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FF9F0D" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#FF9F0D" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#3D3D3D" />
                        <XAxis dataKey="name" stroke="#959595" />
                        <YAxis stroke="#959595" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1a1a1a', 
                            border: '1px solid #3D3D3D',
                            borderRadius: '8px'
                          }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#FF9F0D" 
                          fillOpacity={1} 
                          fill="url(#colorValue)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Portfolio Distribution */}
              <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
                <CardHeader>
                  <CardTitle className="text-white">Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={portfolioData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {portfolioData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1a1a1a', 
                            border: '1px solid #3D3D3D',
                            borderRadius: '8px'
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2 mt-4">
                    {portfolioData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-[#DCDCDC]">{item.name}</span>
                        </div>
                        <span className="text-white font-medium">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link to="/investments">
                <Button className="w-full btn-primary h-14">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  New Investment
                </Button>
              </Link>
              <Link to="/transactions">
                <Button className="w-full btn-secondary h-14">
                  <Wallet className="w-5 h-5 mr-2" />
                  Deposit Funds
                </Button>
              </Link>
              <Link to="/transactions">
                <Button className="w-full btn-secondary h-14">
                  <ArrowDownRight className="w-5 h-5 mr-2" />
                  Withdraw
                </Button>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="investments">
            <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
              <CardHeader>
                <CardTitle className="text-white">My Investments</CardTitle>
              </CardHeader>
              <CardContent>
                {userInvestments.length > 0 ? (
                  <div className="space-y-4">
                    {userInvestments.map((investment) => (
                      <div 
                        key={investment.id}
                        className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-xl border border-[#3D3D3D]"
                      >
                        <div>
                          <p className="text-white font-medium">{investment.planName}</p>
                          <p className="text-[#959595] text-sm">{investment.categoryName}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">${investment.amount.toLocaleString()}</p>
                          <p className="text-[#22C55E] text-sm">{investment.returnRate}% returns</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-[#959595] mb-4">No active investments yet</p>
                    <Link to="/investments">
                      <Button className="btn-primary">Start Investing</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions">
            <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
              <CardHeader>
                <CardTitle className="text-white">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                {recentTransactions.length > 0 ? (
                  <div className="space-y-4">
                    {recentTransactions.map((transaction) => (
                      <div 
                        key={transaction.id}
                        className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-xl border border-[#3D3D3D]"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            transaction.type === 'deposit' ? 'bg-[#22C55E]/20' :
                            transaction.type === 'withdrawal' ? 'bg-[#EF4444]/20' :
                            transaction.type === 'return' ? 'bg-[#3B82F6]/20' :
                            'bg-[#FF9F0D]/20'
                          }`}>
                            {transaction.type === 'deposit' ? <ArrowDownRight className="w-5 h-5 text-[#22C55E]" /> :
                             transaction.type === 'withdrawal' ? <ArrowUpRight className="w-5 h-5 text-[#EF4444]" /> :
                             transaction.type === 'return' ? <TrendingUp className="w-5 h-5 text-[#3B82F6]" /> :
                             <PiggyBank className="w-5 h-5 text-[#FF9F0D]" />
                            }
                          </div>
                          <div>
                            <p className="text-white font-medium capitalize">{transaction.type}</p>
                            <p className="text-[#959595] text-sm">{transaction.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-medium ${
                            transaction.type === 'deposit' || transaction.type === 'return' 
                              ? 'text-[#22C55E]' 
                              : 'text-white'
                          }`}>
                            {transaction.type === 'deposit' || transaction.type === 'return' ? '+' : '-'}
                            ${transaction.amount.toLocaleString()}
                          </p>
                          <p className="text-[#959595] text-xs capitalize">{transaction.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-[#959595]">No transactions yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
