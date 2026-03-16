import { useState } from 'react';
import { ArrowRight, Check, Filter, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useInvestmentStore } from '@/store';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function InvestmentPlans() {
  const { plans } = useInvestmentStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [amountRange, setAmountRange] = useState<number[]>([0, 100000]);
  const [selectedPlan, setSelectedPlan] = useState<typeof plans[0] | null>(null);
  const [investAmount, setInvestAmount] = useState('');

  const categories = ['all', ...Array.from(new Set(plans.map(p => p.categoryName)))];

  const filteredPlans = plans.filter(plan => {
    const categoryMatch = selectedCategory === 'all' || plan.categoryName === selectedCategory;
    const amountMatch = plan.minAmount >= amountRange[0] && plan.minAmount <= amountRange[1];
    return categoryMatch && amountMatch;
  });

  const handleInvest = () => {
    const amount = parseFloat(investAmount);
    if (!amount || amount < (selectedPlan?.minAmount || 0)) {
      toast.error(`Minimum investment is $${selectedPlan?.minAmount.toLocaleString()}`);
      return;
    }
    toast.success(`Investment of $${amount.toLocaleString()} in ${selectedPlan?.name} successful!`);
    setSelectedPlan(null);
    setInvestAmount('');
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-[#22C55E]';
      case 'medium': return 'text-[#FF9F0D]';
      case 'high': return 'text-[#EF4444]';
      default: return 'text-[#959595]';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Crypto Mining': '#F7931A',
      'Real Estate': '#3B82F6',
      'NFT': '#8B5CF6',
      'Oil & Gas': '#EF4444',
      'Agriculture': '#22C55E'
    };
    return colors[category] || '#FF9F0D';
  };

  return (
    <div className="min-h-screen bg-[#151515]">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="section-padding mb-12">
          <div className="max-w-3xl">
            <span className="text-[#FF9F0D] text-sm font-medium tracking-wide uppercase mb-4 block">
              All Plans
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white mb-6">
              Investment <span className="gold-text">Plans</span>
            </h1>
            <p className="text-lg text-[#DCDCDC]">
              Browse all our investment opportunities and choose the plan that 
              best fits your financial goals and risk appetite.
            </p>
          </div>
        </section>

        {/* Filters & Content */}
        <section className="section-padding">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <Card className="bg-[#1a1a1a] border-[#3D3D3D] sticky top-24">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Filter className="w-5 h-5 text-[#FF9F0D]" />
                    <h3 className="text-white font-semibold">Filters</h3>
                  </div>

                  {/* Category Filter */}
                  <div className="mb-8">
                    <label className="text-[#DCDCDC] text-sm mb-3 block">Category</label>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                            selectedCategory === category
                              ? 'bg-[#FF9F0D] text-[#151515]'
                              : 'text-[#959595] hover:bg-[#3D3D3D]/50'
                          }`}
                        >
                          {category === 'all' ? 'All Categories' : category}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Amount Range */}
                  <div>
                    <label className="text-[#DCDCDC] text-sm mb-3 block">
                      Min Amount: ${amountRange[0].toLocaleString()}
                    </label>
                    <Slider
                      value={amountRange}
                      onValueChange={setAmountRange}
                      max={100000}
                      step={1000}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-[#959595]">
                      <span>$0</span>
                      <span>$100K</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Plans Grid */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-2 gap-6">
                {filteredPlans.map((plan) => (
                  <Card 
                    key={plan.id} 
                    className="bg-[#1a1a1a] border-[#3D3D3D] hover:border-[#FF9F0D]/50 transition-all duration-300 group"
                  >
                    <CardContent className="p-6">
                      {/* Category Tag */}
                      <div 
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4"
                        style={{ 
                          backgroundColor: `${getCategoryColor(plan.categoryName)}15`,
                          color: getCategoryColor(plan.categoryName)
                        }}
                      >
                        {plan.categoryName}
                      </div>

                      {/* Plan Name */}
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#FF9F0D] transition-colors">
                        {plan.name}
                      </h3>

                      {/* Description */}
                      <p className="text-[#959595] text-sm mb-4 line-clamp-2">
                        {plan.description}
                      </p>

                      {/* Return Rate */}
                      <div className="flex items-baseline gap-1 mb-4">
                        <span 
                          className="text-3xl font-bold"
                          style={{ color: getCategoryColor(plan.categoryName) }}
                        >
                          {plan.returnRate}%
                        </span>
                        <span className="text-[#959595] text-sm">returns</span>
                      </div>

                      {/* Details */}
                      <div className="space-y-2 mb-6 pb-6 border-b border-[#3D3D3D]">
                        <div className="flex justify-between text-sm">
                          <span className="text-[#959595]">Min. Investment</span>
                          <span className="text-white font-medium">
                            ${plan.minAmount.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-[#959595]">Duration</span>
                          <span className="text-white font-medium">
                            {plan.duration} {plan.durationUnit}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-[#959595]">Risk Level</span>
                          <span className={`font-medium capitalize ${getRiskColor(plan.riskLevel)}`}>
                            {plan.riskLevel}
                          </span>
                        </div>
                      </div>

                      {/* Features */}
                      <ul className="space-y-2 mb-6">
                        {plan.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-[#22C55E]" />
                            <span className="text-[#DCDCDC]">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA */}
                      <Button 
                        onClick={() => setSelectedPlan(plan)}
                        className="w-full btn-primary group/btn"
                      >
                        Invest Now
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredPlans.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-[#959595] text-lg">No plans match your filters</p>
                  <Button 
                    onClick={() => {
                      setSelectedCategory('all');
                      setAmountRange([0, 100000]);
                    }}
                    className="btn-secondary mt-4"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Invest Dialog */}
      <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
        <DialogContent className="bg-[#1a1a1a] border-[#3D3D3D] text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FF9F0D]" />
              Invest in {selectedPlan?.name}
            </DialogTitle>
            <DialogDescription className="text-[#959595]">
              Enter the amount you want to invest
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <Label className="text-[#DCDCDC]">Investment Amount (USD)</Label>
              <Input
                type="number"
                placeholder={`Min: $${selectedPlan?.minAmount.toLocaleString()}`}
                value={investAmount}
                onChange={(e) => setInvestAmount(e.target.value)}
                className="bg-[#0f0f0f] border-[#3D3D3D] text-white mt-1"
              />
            </div>
            <div className="p-4 bg-[#0f0f0f] rounded-lg">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#959595]">Expected Return</span>
                <span className="text-[#22C55E]">{selectedPlan?.returnRate}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#959595]">Duration</span>
                <span className="text-white">{selectedPlan?.duration} {selectedPlan?.durationUnit}</span>
              </div>
            </div>
            <Button onClick={handleInvest} className="w-full btn-primary">
              Confirm Investment
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
