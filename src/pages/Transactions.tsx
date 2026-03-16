import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  ArrowDownRight, 
  ArrowUpRight, 
  Wallet,
  History,
  Plus,
  Minus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuthStore, useTransactionStore } from '@/store';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function Transactions() {
  const { user } = useAuthStore();
  const { transactions, fetchTransactions, deposit, withdraw } = useTransactionStore();
  const [activeTab, setActiveTab] = useState('history');
  const [showDepositDialog, setShowDepositDialog] = useState(false);
  const [showWithdrawDialog, setShowWithdrawDialog] = useState(false);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('');
  const [withdrawAddress, setWithdrawAddress] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleDeposit = async () => {
    const depositAmount = parseFloat(amount);
    if (!depositAmount || depositAmount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (!method) {
      toast.error('Please select a payment method');
      return;
    }
    
    const success = await deposit(depositAmount, method);
    if (success) {
      toast.success(`Deposit request of $${depositAmount.toLocaleString()} submitted`);
      setShowDepositDialog(false);
      setAmount('');
      setMethod('');
    }
  };

  const handleWithdraw = async () => {
    const withdrawAmount = parseFloat(amount);
    if (!withdrawAmount || withdrawAmount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (!method) {
      toast.error('Please select a withdrawal method');
      return;
    }
    if (!withdrawAddress) {
      toast.error('Please enter withdrawal address');
      return;
    }
    if (withdrawAmount > (user?.balance || 0)) {
      toast.error('Insufficient balance');
      return;
    }
    
    const success = await withdraw(withdrawAmount, method, withdrawAddress);
    if (success) {
      toast.success(`Withdrawal request of $${withdrawAmount.toLocaleString()} submitted`);
      setShowWithdrawDialog(false);
      setAmount('');
      setMethod('');
      setWithdrawAddress('');
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownRight className="w-5 h-5 text-[#22C55E]" />;
      case 'withdrawal':
        return <ArrowUpRight className="w-5 h-5 text-[#EF4444]" />;
      case 'investment':
        return <TrendingUp className="w-5 h-5 text-[#FF9F0D]" />;
      case 'return':
        return <Plus className="w-5 h-5 text-[#3B82F6]" />;
      default:
        return <History className="w-5 h-5 text-[#959595]" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'deposit':
      case 'return':
        return 'text-[#22C55E]';
      case 'withdrawal':
      case 'investment':
        return 'text-white';
      default:
        return 'text-[#DCDCDC]';
    }
  };

  const getAmountPrefix = (type: string) => {
    return type === 'deposit' || type === 'return' ? '+' : '-';
  };

  return (
    <div className="min-h-screen bg-[#151515]">
      {/* Header */}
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
            <Link to="/dashboard">
              <Button variant="ghost" className="text-white">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="section-padding py-8">
        {/* Balance Card */}
        <Card className="bg-gradient-to-r from-[#FF9F0D]/20 to-[#FFCF83]/10 border-[#FF9F0D]/30 mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-[#959595] mb-2">Available Balance</p>
                <p className="text-4xl font-bold text-white">
                  ${user?.balance.toLocaleString() || '0'}
                </p>
              </div>
              <div className="flex gap-4">
                <Button 
                  onClick={() => setShowDepositDialog(true)}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Deposit
                </Button>
                <Button 
                  onClick={() => setShowWithdrawDialog(true)}
                  className="btn-secondary"
                >
                  <Minus className="w-4 h-4 mr-2" />
                  Withdraw
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-[#1a1a1a] border border-[#3D3D3D]">
            <TabsTrigger value="history" className="data-[state=active]:bg-[#FF9F0D] data-[state=active]:text-[#151515]">
              <History className="w-4 h-4 mr-2" />
              Transaction History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="history">
            <Card className="bg-[#1a1a1a] border-[#3D3D3D]">
              <CardHeader>
                <CardTitle className="text-white">All Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                {transactions.length > 0 ? (
                  <div className="space-y-4">
                    {transactions.map((transaction) => (
                      <div 
                        key={transaction.id}
                        className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-xl border border-[#3D3D3D]/50 hover:border-[#3D3D3D] transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            transaction.type === 'deposit' ? 'bg-[#22C55E]/20' :
                            transaction.type === 'withdrawal' ? 'bg-[#EF4444]/20' :
                            transaction.type === 'return' ? 'bg-[#3B82F6]/20' :
                            'bg-[#FF9F0D]/20'
                          }`}>
                            {getTransactionIcon(transaction.type)}
                          </div>
                          <div>
                            <p className="text-white font-medium capitalize">{transaction.type}</p>
                            <p className="text-[#959595] text-sm">{transaction.description}</p>
                            <p className="text-[#959595] text-xs">
                              {new Date(transaction.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${getTransactionColor(transaction.type)}`}>
                            {getAmountPrefix(transaction.type)}${transaction.amount.toLocaleString()}
                          </p>
                          <span className={`text-xs capitalize ${
                            transaction.status === 'completed' ? 'text-[#22C55E]' :
                            transaction.status === 'pending' ? 'text-[#FF9F0D]' :
                            'text-[#EF4444]'
                          }`}>
                            {transaction.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Wallet className="w-12 h-12 text-[#3D3D3D] mx-auto mb-4" />
                    <p className="text-[#959595]">No transactions yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Deposit Dialog */}
      <Dialog open={showDepositDialog} onOpenChange={setShowDepositDialog}>
        <DialogContent className="bg-[#1a1a1a] border-[#3D3D3D] text-white">
          <DialogHeader>
            <DialogTitle>Deposit Funds</DialogTitle>
            <DialogDescription className="text-[#959595]">
              Add funds to your account
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <Label className="text-[#DCDCDC]">Amount (USD)</Label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1"
              />
            </div>
            <div>
              <Label className="text-[#DCDCDC]">Payment Method</Label>
              <Select onValueChange={setMethod}>
                <SelectTrigger className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1">
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1a1a] border-[#3D3D3D]">
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency</SelectItem>
                  <SelectItem value="card">Credit/Debit Card</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleDeposit} className="w-full btn-primary">
              Submit Deposit Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Withdraw Dialog */}
      <Dialog open={showWithdrawDialog} onOpenChange={setShowWithdrawDialog}>
        <DialogContent className="bg-[#1a1a1a] border-[#3D3D3D] text-white">
          <DialogHeader>
            <DialogTitle>Withdraw Funds</DialogTitle>
            <DialogDescription className="text-[#959595]">
              Withdraw funds from your account
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <Label className="text-[#DCDCDC]">Amount (USD)</Label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1"
              />
              <p className="text-xs text-[#959595] mt-1">
                Available: ${user?.balance.toLocaleString() || '0'}
              </p>
            </div>
            <div>
              <Label className="text-[#DCDCDC]">Withdrawal Method</Label>
              <Select onValueChange={setMethod}>
                <SelectTrigger className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1">
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1a1a] border-[#3D3D3D]">
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[#DCDCDC]">Withdrawal Address</Label>
              <Input
                placeholder="Enter wallet address or account number"
                value={withdrawAddress}
                onChange={(e) => setWithdrawAddress(e.target.value)}
                className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1"
              />
            </div>
            <Button onClick={handleWithdraw} className="w-full btn-primary">
              Submit Withdrawal Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
