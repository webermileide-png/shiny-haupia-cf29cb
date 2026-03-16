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
  AlertCircle,
  MessageSquare,
  User,
  CreditCard,
  Package,
  X,
  Send,
  Search,
  Filter,
  Download,
  Save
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
  { id: '1', name: 'John Doe', email: 'john@example.com', balance: 5000, status: 'active', kyc: 'verified', joined: '2024-03-01', phone: '+1234567890', address: '123 Main St' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', balance: 12000, status: 'active', kyc: 'pending', joined: '2024-03-05', phone: '+0987654321', address: '456 Oak Ave' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', balance: 2500, status: 'inactive', kyc: 'verified', joined: '2024-03-10', phone: '+1122334455', address: '789 Pine Rd' },
];

const mockPlans = [
  { id: '1', name: 'Crypto Starter', category: 'Crypto Mining', minAmount: 500, maxAmount: 5000, returnRate: 12, duration: 30, active: true, description: 'Entry-level crypto mining package' },
  { id: '2', name: 'Real Estate Premium', category: 'Real Estate', minAmount: 10000, maxAmount: 100000, returnRate: 15, duration: 60, active: true, description: 'Premium real estate investment opportunity' },
  { id: '3', name: 'NFT Collection', category: 'NFT', minAmount: 2500, maxAmount: 25000, returnRate: 25, duration: 45, active: false, description: 'Curated NFT portfolio investment' },
];

const mockPayments = [
  { id: '1', user: 'John Doe', amount: 5000, type: 'deposit', method: 'Bank Transfer', status: 'completed', date: '2024-03-12', reference: 'REF-001' },
  { id: '2', user: 'Jane Smith', amount: 2500, type: 'withdrawal', method: 'Crypto', status: 'pending', date: '2024-03-11', reference: 'REF-002' },
  { id: '3', user: 'Bob Johnson', amount: 500, type: 'deposit', method: 'PayPal', status: 'completed', date: '2024-03-10', reference: 'REF-003' },
];

const mockTickets = [
  { id: '1', user: 'John Doe', subject: 'Unable to withdraw funds', priority: 'high', status: 'open', date: '2024-03-12', message: 'I am unable to withdraw my funds. Can you help?' },
  { id: '2', user: 'Jane Smith', subject: 'Account verification issue', priority: 'medium', status: 'in-progress', date: '2024-03-11', message: 'My KYC verification is pending for a week' },
  { id: '3', user: 'Bob Johnson', subject: 'Investment plan information', priority: 'low', status: 'resolved', date: '2024-03-10', message: 'Need more information about the plan' },
];

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
  { name: 'Profile', icon: User, href: '/admin/profile' },
  { name: 'Users', icon: Users, href: '/admin/users' },
  { name: 'Plans', icon: Package, href: '/admin/plans' },
  { name: 'Payments', icon: CreditCard, href: '/admin/payments' },
  { name: 'Support', icon: MessageSquare, href: '/admin/support' },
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
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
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
    { title: 'Support Tickets', value: '23', change: '-5%', icon: MessageSquare, color: '#EF4444' },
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
            {mockPayments.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    item.status === 'completed' ? 'bg-[#22C55E]/20' :
                    'bg-[#FF9F0D]/20'
                  }`}>
                    {item.status === 'completed' ? <CheckCircle className="w-5 h-5 text-[#22C55E]" /> :
                     <AlertCircle className="w-5 h-5 text-[#FF9F0D]" />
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
                    item.status === 'completed' ? 'text-[#22C55E]' :
                    'text-[#FF9F0D]'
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

function ProfileManagement() {
  const { user, updateUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || 'Admin User',
    email: user?.email || 'admin@investhub.com',
    phone: '+1234567890',
    address: '123 Admin Street, City, Country',
    bio: 'Investment Platform Administrator',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (user) {
      updateUser({ ...user, name: formData.name });
      toast.success('Profile updated successfully');
      setIsEditing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="bg-[#1a1a1a] border-[#3D3D3D] overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-[#FF9F0D] to-[#FFCF83]" />
        <CardContent className="p-6">
          <div className="flex items-end gap-4 -mt-16 mb-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FF9F0D] to-[#FFCF83] border-4 border-[#1a1a1a] flex items-center justify-center">
              <span className="text-4xl font-bold text-[#151515]">A</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
              <p className="text-[#959595]">Administrator</p>
            </div>
          </div>

          {!isEditing && (
            <div className="grid md:grid-cols-2 gap-6 pt-4">
              <div>
                <p className="text-[#959595] text-sm mb-1">Email</p>
                <p className="text-white font-medium">{user?.email}</p>
              </div>
              <div>
                <p className="text-[#959595] text-sm mb-1">Phone</p>
                <p className="text-white font-medium">{formData.phone}</p>
              </div>
              <div>
                <p className="text-[#959595] text-sm mb-1">Address</p>
                <p className="text-white font-medium">{formData.address}</p>
              </div>
              <div>
                <p className="text-[#959595] text-sm mb-1">Status</p>
                <p className="text-white font-medium">Active Administrator</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-[#959595] text-sm mb-1">Bio</p>
                <p className="text-white font-medium">{formData.bio}</p>
              </div>
            </div>
          )}

          {isEditing && (
            <div className="space-y-4 pt-4">
              <div>
                <Label className="text-[#DCDCDC]">Name</Label>
                <Input 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" 
                />
              </div>
              <div>
                <Label className="text-[#DCDCDC]">Email</Label>
                <Input 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" 
                  disabled
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#DCDCDC]">Phone</Label>
                  <Input 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" 
                  />
                </div>
                <div>
                  <Label className="text-[#DCDCDC]">Address</Label>
                  <Input 
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" 
                  />
                </div>
              </div>
              <div>
                <Label className="text-[#DCDCDC]">Bio</Label>
                <textarea 
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="w-full bg-[#0f0f0f] border border-[#3D3D3D] rounded-lg px-4 py-2 text-white mt-1"
                  rows={3}
                />
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-6">
            {!isEditing ? (
              <Button 
                onClick={() => setIsEditing(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit Profile
              </Button>
            ) : (
              <>
                <Button 
                  onClick={handleSave}
                  className="btn-primary flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </Button>
                <Button 
                  onClick={() => setIsEditing(false)}
                  className="bg-[#3D3D3D] text-white hover:bg-[#3D3D3D]/80"
                >
                  Cancel
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Account Security */}
      <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
        <CardHeader>
          <CardTitle className="text-white">Security Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg">
            <div>
              <p className="text-white font-medium">Change Password</p>
              <p className="text-[#959595] text-sm">Update your password regularly for security</p>
            </div>
            <Button className="btn-primary">Update</Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg">
            <div>
              <p className="text-white font-medium">Two-Factor Authentication</p>
              <p className="text-[#959595] text-sm">Enable 2FA for enhanced account security</p>
            </div>
            <button className="relative w-12 h-6 rounded-full bg-[#22C55E]">
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white" />
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function UsersManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  
  const filteredUsers = mockUsers.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-white">Users Management</CardTitle>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="btn-primary">
                <Plus className="w-4 h-4 mr-2" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#1a1a1a] border-[#3D3D3D] text-white max-w-lg">
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription className="text-[#959595]">
                  Add a new user to the platform
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <Label className="text-[#DCDCDC]">Full Name</Label>
                  <Input className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" placeholder="Enter user name" />
                </div>
                <div>
                  <Label className="text-[#DCDCDC]">Email</Label>
                  <Input className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" type="email" placeholder="user@example.com" />
                </div>
                <div>
                  <Label className="text-[#DCDCDC]">Phone</Label>
                  <Input className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1" placeholder="+1234567890" />
                </div>
                <Button className="w-full btn-primary" onClick={() => toast.success('User added successfully')}>Add User</Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-[#959595]" />
            <Input 
              placeholder="Search users..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#0f0f0f] border-[#3D3D3D] text-white pl-10"
            />
          </div>
          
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
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-[#3D3D3D]/50 hover:bg-[#0f0f0f]/50">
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
                        <button 
                          onClick={() => setSelectedUser(user)}
                          className="p-2 rounded-lg bg-[#3B82F6]/20 text-[#3B82F6] hover:bg-[#3B82F6]/30"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg bg-[#FF9F0D]/20 text-[#FF9F0D] hover:bg-[#FF9F0D]/30">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => toast.error('User suspended')}
                          className="p-2 rounded-lg bg-[#EF4444]/20 text-[#EF4444] hover:bg-[#EF4444]/30"
                        >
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

      {/* User Details Modal */}
      {selectedUser && (
        <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">User Details: {selectedUser.name}</CardTitle>
            <button 
              onClick={() => setSelectedUser(null)}
              className="p-1 hover:bg-[#3D3D3D] rounded"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-[#959595] text-sm mb-1">Full Name</p>
                <p className="text-white font-medium">{selectedUser.name}</p>
              </div>
              <div>
                <p className="text-[#959595] text-sm mb-1">Email</p>
                <p className="text-white font-medium">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-[#959595] text-sm mb-1">Phone</p>
                <p className="text-white font-medium">{selectedUser.phone}</p>
              </div>
              <div>
                <p className="text-[#959595] text-sm mb-1">Address</p>
                <p className="text-white font-medium">{selectedUser.address}</p>
              </div>
              <div>
                <p className="text-[#959595] text-sm mb-1">Current Balance</p>
                <p className="text-[#22C55E] font-bold text-lg">${selectedUser.balance.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[#959595] text-sm mb-1">Account Status</p>
                <p className={`font-medium ${selectedUser.status === 'active' ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                  {selectedUser.status.toUpperCase()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function PlansManagement() {
  const [plans, setPlans] = useState(mockPlans);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-white">Investment Plans Management</CardTitle>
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
              <Button className="w-full btn-primary" onClick={() => {
                toast.success('Plan created successfully');
              }}>Create Plan</Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#3D3D3D]">
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Plan Name</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Category</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Min/Max</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Return</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Duration</th>
                <th className="text-left py-3 px-4 text-[#959595] font-medium">Status</th>
                <th className="text-right py-3 px-4 text-[#959595] font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr key={plan.id} className="border-b border-[#3D3D3D]/50 hover:bg-[#0f0f0f]/50">
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-white font-medium">{plan.name}</p>
                      <p className="text-[#959595] text-sm">{plan.description}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-[#DCDCDC]">{plan.category}</td>
                  <td className="py-4 px-4 text-white">${plan.minAmount} - ${plan.maxAmount}</td>
                  <td className="py-4 px-4 text-[#22C55E] font-medium">{plan.returnRate}%</td>
                  <td className="py-4 px-4 text-white">{plan.duration} days</td>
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
                      <button 
                        onClick={() => setEditingId(plan.id)}
                        className="p-2 rounded-lg bg-[#FF9F0D]/20 text-[#FF9F0D] hover:bg-[#FF9F0D]/30"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => toast.error('Plan deleted')}
                        className="p-2 rounded-lg bg-[#EF4444]/20 text-[#EF4444] hover:bg-[#EF4444]/30"
                      >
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

function PaymentsManagement() {
  const [payments] = useState(mockPayments);
  const [filterType, setFilterType] = useState('all');

  const filteredPayments = filterType === 'all' ? payments : payments.filter(p => p.type === filterType);

  return (
    <div className="space-y-6">
      <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-white">Payment Management</CardTitle>
          <Button className="bg-[#22C55E] text-white hover:bg-[#22C55E]/80 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <button 
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filterType === 'all' ? 'bg-[#FF9F0D] text-[#151515]' : 'bg-[#3D3D3D] text-white'
              }`}
            >
              All Payments
            </button>
            <button 
              onClick={() => setFilterType('deposit')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filterType === 'deposit' ? 'bg-[#22C55E] text-white' : 'bg-[#3D3D3D] text-white'
              }`}
            >
              Deposits
            </button>
            <button 
              onClick={() => setFilterType('withdrawal')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filterType === 'withdrawal' ? 'bg-[#EF4444] text-white' : 'bg-[#3D3D3D] text-white'
              }`}
            >
              Withdrawals
            </button>
          </div>

          <div className="space-y-3">
            {filteredPayments.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    payment.type === 'deposit' ? 'bg-[#22C55E]/20' : 'bg-[#EF4444]/20'
                  }`}>
                    {payment.type === 'deposit' ? 
                      <CheckCircle className="w-5 h-5 text-[#22C55E]" /> :
                      <AlertCircle className="w-5 h-5 text-[#EF4444]" />
                    }
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{payment.user}</p>
                    <p className="text-[#959595] text-sm">{payment.method} • {payment.date}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-medium ${payment.type === 'deposit' ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                      {payment.type === 'deposit' ? '+' : '-'}${payment.amount.toLocaleString()}
                    </p>
                    <span className={`text-xs capitalize ${
                      payment.status === 'completed' ? 'text-[#22C55E]' : 'text-[#FF9F0D]'
                    }`}>{payment.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SupportManagement() {
  const [tickets, setTickets] = useState(mockTickets);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [reply, setReply] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredTickets = filterStatus === 'all' ? tickets : tickets.filter(t => t.status === filterStatus);

  const handleReply = () => {
    if (reply.trim() && selectedTicket) {
      setTickets(tickets.map(t => 
        t.id === selectedTicket.id ? { ...t, status: 'resolved' } : t
      ));
      toast.success('Reply sent successfully');
      setReply('');
      setSelectedTicket(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { label: 'Open Tickets', value: tickets.filter(t => t.status === 'open').length, color: '#3B82F6' },
          { label: 'In Progress', value: tickets.filter(t => t.status === 'in-progress').length, color: '#FF9F0D' },
          { label: 'Resolved', value: tickets.filter(t => t.status === 'resolved').length, color: '#22C55E' },
        ].map((stat, index) => (
          <Card key={index} className="bg-[#1a1a1a] border-[#3D3D3D]">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <MessageSquare className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <div>
                  <p className="text-[#959595] text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
        <CardHeader>
          <CardTitle className="text-white">Support Tickets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            {['all', 'open', 'in-progress', 'resolved'].map((status) => (
              <button 
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition capitalize ${
                  filterStatus === status ? 'bg-[#FF9F0D] text-[#151515]' : 'bg-[#3D3D3D] text-white'
                }`}
              >
                {status === 'in-progress' ? 'In Progress' : status}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredTickets.map((ticket) => (
              <div 
                key={ticket.id} 
                onClick={() => setSelectedTicket(ticket)}
                className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg cursor-pointer hover:border-[#FF9F0D]/50 border border-[#3D3D3D] transition"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <p className="text-white font-medium">{ticket.subject}</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      ticket.priority === 'high' ? 'bg-[#EF4444]/20 text-[#EF4444]' :
                      ticket.priority === 'medium' ? 'bg-[#FF9F0D]/20 text-[#FF9F0D]' :
                      'bg-[#3B82F6]/20 text-[#3B82F6]'
                    }`}>
                      {ticket.priority}
                    </span>
                  </div>
                  <p className="text-[#959595] text-sm">{ticket.user} • {ticket.date}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  ticket.status === 'open' ? 'bg-[#3B82F6]/20 text-[#3B82F6]' :
                  ticket.status === 'in-progress' ? 'bg-[#FF9F0D]/20 text-[#FF9F0D]' :
                  'bg-[#22C55E]/20 text-[#22C55E]'
                }`}>
                  {ticket.status === 'in-progress' ? 'In Progress' : ticket.status}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Ticket Details */}
      {selectedTicket && (
        <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-white">{selectedTicket.subject}</CardTitle>
              <p className="text-[#959595] text-sm mt-1">From: {selectedTicket.user}</p>
            </div>
            <button 
              onClick={() => setSelectedTicket(null)}
              className="p-1 hover:bg-[#3D3D3D] rounded"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-[#0f0f0f] rounded-lg">
              <p className="text-[#959595] text-sm mb-2">Message:</p>
              <p className="text-white">{selectedTicket.message}</p>
            </div>

            <div className="space-y-3">
              <p className="text-[#DCDCDC] font-medium">Send Reply:</p>
              <textarea 
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Type your response here..."
                className="w-full bg-[#0f0f0f] border border-[#3D3D3D] rounded-lg px-4 py-3 text-white placeholder-[#959595]"
                rows={4}
              />
              <Button 
                onClick={handleReply}
                className="btn-primary flex items-center gap-2 w-full sm:w-auto"
              >
                <Send className="w-4 h-4" />
                Send Reply
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function SettingsManagement() {
  return (
    <div className="space-y-6">
      <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
        <CardHeader>
          <CardTitle className="text-white">Platform Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div>
              <Label className="text-[#DCDCDC]">Platform Name</Label>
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
          <CardTitle className="text-white">System Status & Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'User Registration', status: true },
              { name: 'Deposits', status: true },
              { name: 'Withdrawals', status: true },
              { name: 'Investment Plans', status: true },
              { name: 'Support Chat', status: true },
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

      <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
        <CardHeader>
          <CardTitle className="text-white">Email Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'New User Registration Alerts', status: true },
              { name: 'Large Transaction Alerts', status: true },
              { name: 'Support Ticket Notifications', status: true },
              { name: 'System Error Reports', status: true },
              { name: 'Daily Summary Reports', status: false },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg">
                <span className="text-[#DCDCDC]">{item.name}</span>
                <button
                  onClick={() => toast.success(`Notification ${item.status ? 'disabled' : 'enabled'}`)}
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

              <div className="flex items-center gap-4 ml-auto">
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
            <Route path="/profile" element={<ProfileManagement />} />
            <Route path="/users" element={<UsersManagement />} />
            <Route path="/plans" element={<PlansManagement />} />
            <Route path="/payments" element={<PaymentsManagement />} />
            <Route path="/support" element={<SupportManagement />} />
            <Route path="/settings" element={<SettingsManagement />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
