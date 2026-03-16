import { useState } from 'react';
import { Link, Routes, Route, useLocation } from 'react-router-dom';
import { 
  TrendingUp, 
  LayoutDashboard, 
  Users, 
  Wallet, 
  Settings, 
  LogOut,
  Menu,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthStore } from '@/store';
import { toast } from 'sonner';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Mock data for admin
const statsData = [
  { name: 'Mon', users: 120, deposits: 45000, withdrawals: 12000 },
  { name: 'Tue', users: 135, deposits: 52000, withdrawals: 15000 },
  { name: 'Wed', users: 148, deposits: 48000, withdrawals: 18000 },
  { name: 'Thu', users: 162, deposits: 61000, withdrawals: 22000 },
  { name: 'Fri', users: 175, deposits: 75000, withdrawals: 25000 },
  { name: 'Sat', users: 190, deposits: 82000, withdrawals: 28000 },
  { name: 'Sun', users: 210, deposits: 95000, withdrawals: 32000 },
];

const mockUsers = [
  { id: '1', name: 'John Doe', email: 'john@example.com', balance: 5000, status: 'active', kyc: 'verified', joined: '2024-03-01' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', balance: 12000, status: 'active', kyc: 'pending', joined: '2024-03-05' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', balance: 2500, status: 'inactive', kyc: 'verified', joined: '2024-03-10' },
];

const mockPlans = [
  { id: '1', name: 'Crypto Starter', category: 'Crypto Mining', minAmount: 500, returnRate: 12, active: true },
  { id: '2', name: 'Real Estate Premium', category: 'Real Estate', minAmount: 10000, returnRate: 15, active: true },
  { id: '3', name: 'NFT Collection', category: 'NFT', minAmount: 2500, returnRate: 25, active: false },
];

const mockWithdrawals = [
  { id: '1', user: 'John Doe', amount: 1000, method: 'Bank Transfer', status: 'pending', date: '2024-03-12' },
  { id: '2', user: 'Jane Smith', amount: 2500, method: 'Crypto', status: 'approved', date: '2024-03-11' },
  { id: '3', user: 'Bob Johnson', amount: 500, method: 'PayPal', status: 'rejected', date: '2024-03-10' },
];

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
  { name: 'Users', icon: Users, href: '/admin/users' },
  { name: 'Investments', icon: TrendingUp, href: '/admin/investments' },
  { name: 'Transactions', icon: Wallet, href: '/admin/transactions' },
  { name: 'Settings', icon: Settings, href: '/admin/settings' },
];

function Sidebar({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  const location = useLocation();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <div className={`${mobile ? '' : 'w-64'} h-full bg-[#1a1a1a] border-r border-[#3D3D3D] flex flex-col`}>
      {/* Logo */}
      <div className="p-6 border-b border-[#3D3D3D]">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-[#151515]" />
          </div>
          <span className="text-lg font-semibold text-white">
            Admin<span className="text-[#FF9F0D]">Panel</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-[#FF9F0D] text-[#151515]' 
                  : 'text-[#DCDCDC] hover:bg-[#3D3D3D]/50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-[#3D3D3D]">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}

function AdminOverview() {
  const stats = [
    { title: 'Total Users', value: '2,543', change: '+12%', icon: Users, color: '#3B82F6' },
    { title: 'Total Deposits', value: '$1.2M', change: '+18%', icon: Wallet, color: '#22C55E' },
    { title: 'Active Investments', value: '856', change: '+8%', icon: TrendingUp, color: '#FF9F0D' },
    { title: 'Pending Withdrawals', value: '23', change: '-5%', icon: AlertCircle, color: '#EF4444' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-[#1a1a1a] border-[#3D3D3D]">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[#959595] text-sm mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                    {stat.change} from last week
                  </p>
                </div>
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
          <CardHeader>
            <CardTitle className="text-white">User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={statsData}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#3D3D3D" />
                  <XAxis dataKey="name" stroke="#959595" />
                  <YAxis stroke="#959595" />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #3D3D3D' }} />
                  <Area type="monotone" dataKey="users" stroke="#3B82F6" fill="url(#colorUsers)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
          <CardHeader>
            <CardTitle className="text-white">Deposits vs Withdrawals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#3D3D3D" />
                  <XAxis dataKey="name" stroke="#959595" />
                  <YAxis stroke="#959595" />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #3D3D3D' }} />
                  <Bar dataKey="deposits" fill="#22C55E" />
                  <Bar dataKey="withdrawals" fill="#EF4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
        <CardHeader>
          <CardTitle className="text-white">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockWithdrawals.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    item.status === 'approved' ? 'bg-[#22C55E]/20' :
                    item.status === 'pending' ? 'bg-[#FF9F0D]/20' :
                    'bg-[#EF4444]/20'
                  }`}>
                    {item.status === 'approved' ? <CheckCircle className="w-5 h-5 text-[#22C55E]" /> :
                     item.status === 'pending' ? <AlertCircle className="w-5 h-5 text-[#FF9F0D]" /> :
                     <XCircle className="w-5 h-5 text-[#EF4444]" />
                    }
                  </div>
                  <div>
                    <p className="text-white font-medium">{item.user}</p>
                    <p className="text-[#959595] text-sm">{item.method} • {item.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">${item.amount.toLocaleString()}</p>
                  <span className={`text-xs capitalize ${
                    item.status === 'approved' ? 'text-[#22C55E]' :
                    item.status === 'pending' ? 'text-[#FF9F0D]' :
                    'text-[#EF4444]'
                  }`}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function UsersManagement() {
  return (
    <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-white">Users Management</CardTitle>
        <Button className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#3D3D3D]">
                <th className="text-left py-3 px-4 text-[#959595] font-medium">User</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Balance</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Status</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">KYC</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Joined</th>
                <th className="text-right py-3 px-4 text-[#959595] font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user) => (
                <tr key={user.id} className="border-b border-[#3D3D3D]/50">
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-white font-medium">{user.name}</p>
                      <p className="text-[#959595] text-sm">{user.email}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-white">${user.balance.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.status === 'active' ? 'bg-[#22C55E]/20 text-[#22C55E]' :
                      'bg-[#EF4444]/20 text-[#EF4444]'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.kyc === 'verified' ? 'bg-[#22C55E]/20 text-[#22C55E]' :
                      user.kyc === 'pending' ? 'bg-[#FF9F0D]/20 text-[#FF9F0D]' :
                      'bg-[#EF4444]/20 text-[#EF4444]'
                    }`}>
                      {user.kyc}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-[#959595]">{user.joined}</td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 rounded-lg bg-[#3B82F6]/20 text-[#3B82F6] hover:bg-[#3B82F6]/30">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-[#FF9F0D]/20 text-[#FF9F0D] hover:bg-[#FF9F0D]/30">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-[#EF4444]/20 text-[#EF4444] hover:bg-[#EF4444]/30">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

function InvestmentsManagement() {
  return (
    <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-white">Investment Plans</CardTitle>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Add Plan
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#1a1a1a] border-[#3D3D3D] text-white max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Investment Plan</DialogTitle>
              <DialogDescription className="text-[#959595]">
                Add a new investment plan for users
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label className="text-[#DCDCDC]">Plan Name</Label>
                <Input className="bg-[#0f0f0f] border-[#3D3D3D] text-white" placeholder="Enter plan name" />
              </div>
              <div>
                <Label className="text-[#DCDCDC]">Category</Label>
                <Select>
                  <SelectTrigger className="bg-[#0f0f0f] border-[#3D3D3D] text-white">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a1a] border-[#3D3D3D]">
                    <SelectItem value="crypto">Crypto Mining</SelectItem>
                    <SelectItem value="realestate">Real Estate</SelectItem>
                    <SelectItem value="nft">NFT</SelectItem>
                    <SelectItem value="oil">Oil & Gas</SelectItem>
                    <SelectItem value="agriculture">Agriculture</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#DCDCDC]">Min Amount</Label>
                  <Input className="bg-[#0f0f0f] border-[#3D3D3D] text-white" type="number" placeholder="500" />
                </div>
                <div>
                  <Label className="text-[#DCDCDC]">Return Rate (%)</Label>
                  <Input className="bg-[#0f0f0f] border-[#3D3D3D] text-white" type="number" placeholder="12" />
                </div>
              </div>
              <Button className="w-full btn-primary">Create Plan</Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#3D3D3D]">
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Plan</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Category</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Min Amount</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Return Rate</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Status</th>
                <th className="text-right py-3 px-4 text-[#959595] font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockPlans.map((plan) => (
                <tr key={plan.id} className="border-b border-[#3D3D3D]/50">
                  <td className="py-4 px-4 text-white font-medium">{plan.name}</td>
                  <td className="py-4 px-4 text-[#DCDCDC]">{plan.category}</td>
                  <td className="py-4 px-4 text-white">${plan.minAmount.toLocaleString()}</td>
                  <td className="py-4 px-4 text-[#22C55E]">{plan.returnRate}%</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      plan.active ? 'bg-[#22C55E]/20 text-[#22C55E]' :
                      'bg-[#EF4444]/20 text-[#EF4444]'
                    }`}>
                      {plan.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 rounded-lg bg-[#FF9F0D]/20 text-[#FF9F0D] hover:bg-[#FF9F0D]/30">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-[#EF4444]/20 text-[#EF4444] hover:bg-[#EF4444]/30">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

function TransactionsManagement() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="deposits" className="space-y-6">
        <TabsList className="bg-[#1a1a1a] border border-[#3D3D3D]">
          <TabsTrigger value="deposits" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
            Deposits
          </TabsTrigger>
          <TabsTrigger value="withdrawals" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
            Withdrawals
          </TabsTrigger>
        </TabsList>

        <TabsContent value="deposits">
          <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
            <CardHeader>
              <CardTitle className="text-white">Recent Deposits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockWithdrawals.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#22C55E]/20 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-[#22C55E]" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{item.user}</p>
                        <p className="text-[#959595] text-sm">{item.method} • {item.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[#22C55E] font-medium">+${item.amount.toLocaleString()}</p>
                      <span className="text-xs text-[#22C55E]">completed</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="withdrawals">
          <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
            <CardHeader>
              <CardTitle className="text-white">Withdrawal Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockWithdrawals.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        item.status === 'approved' ? 'bg-[#22C55E]/20' :
                        item.status === 'pending' ? 'bg-[#FF9F0D]/20' :
                        'bg-[#EF4444]/20'
                      }`}>
                        {item.status === 'approved' ? <CheckCircle className="w-5 h-5 text-[#22C55E]" /> :
                         item.status === 'pending' ? <AlertCircle className="w-5 h-5 text-[#FF9F0D]" /> :
                         <XCircle className="w-5 h-5 text-[#EF4444]" />
                        }
                      </div>
                      <div>
                        <p className="text-white font-medium">{item.user}</p>
                        <p className="text-[#959595] text-sm">{item.method} • {item.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-white font-medium">-${item.amount.toLocaleString()}</p>
                        <span className={`text-xs capitalize ${
                          item.status === 'approved' ? 'text-[#22C55E]' :
                          item.status === 'pending' ? 'text-[#FF9F0D]' :
                          'text-[#EF4444]'
                        }`}>{item.status}</span>
                      </div>
                      {item.status === 'pending' && (
                        <div className="flex gap-2">
                          <button 
                            onClick={() => toast.success('Withdrawal approved')}
                            className="p-2 rounded-lg bg-[#22C55E]/20 text-[#22C55E] hover:bg-[#22C55E]/30"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => toast.error('Withdrawal rejected')}
                            className="p-2 rounded-lg bg-[#EF4444]/20 text-[#EF4444] hover:bg-[#EF4444]/30"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SettingsManagement() {
  return (
    <div className="space-y-6">
      <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
        <CardHeader>
          <CardTitle className="text-white">Site Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div>
              <Label className="text-[#DCDCDC]">Site Name</Label>
              <Input 
                defaultValue="InvestHub" 
                className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" 
              />
            </div>
            <div>
              <Label className="text-[#DCDCDC]">Support Email</Label>
              <Input 
                defaultValue="support@investhub.com" 
                className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-[#DCDCDC]">Minimum Deposit</Label>
                <Input 
                  defaultValue="100" 
                  type="number"
                  className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" 
                />
              </div>
              <div>
                <Label className="text-[#DCDCDC]">Minimum Withdrawal</Label>
                <Input 
                  defaultValue="50" 
                  type="number"
                  className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" 
                />
              </div>
            </div>
          </div>
          <Button 
            onClick={() => toast.success('Settings saved successfully')}
            className="btn-primary"
          >
            Save Settings
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
        <CardHeader>
          <CardTitle className="text-white">System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'User Registration', status: true },
              { name: 'Deposits', status: true },
              { name: 'Withdrawals', status: true },
              { name: 'Maintenance Mode', status: false },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg">
                <span className="text-[#DCDCDC]">{item.name}</span>
                <button
                  onClick={() => toast.success(`${item.name} ${item.status ? 'disabled' : 'enabled'}`)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    item.status ? 'bg-[#22C55E]' : 'bg-[#3D3D3D]'
                  }`}
                >
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    item.status ? 'left-7' : 'left-1'
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#151515] flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="absolute inset-0 bg-black/50" 
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-64">
            <Sidebar mobile onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="glass-effect border-b border-[#3D3D3D]">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 text-white"
              >
                <Menu className="w-6 h-6" />
              </button>

              <div className="flex items-center gap-4">
                <span className="text-[#959595] text-sm">Admin Panel</span>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] flex items-center justify-center">
                  <span className="text-[#151515] font-semibold text-sm">A</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/users" element={<UsersManagement />} />
            <Route path="/investments" element={<InvestmentsManagement />} />
            <Route path="/transactions" element={<TransactionsManagement />} />
            <Route path="/settings" element={<SettingsManagement />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
